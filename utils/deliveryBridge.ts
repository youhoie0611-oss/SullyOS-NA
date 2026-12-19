// 自用二改：外卖 App（Luyu 的 Uber Eats 自定义 App）和小手机的连接。原作 SullyOS（qegj567-cloud/SullyOS），非商用。
//
// 外卖 App 本身在 App 里跑，关掉就停。这里由小手机在背后接手：
//   1. 新订单：从钱包扣钱（取消就退回）；钱包余额同步给外卖 App，结帐前它会先检查够不够
//   2. 送达时间一到，主角在私聊传讯息谢你（开了主动消息 2.0 就上云，手机关着也会来）；
//      之后可能再传一次（正在吃 / 吃完的感想）
//   3. 中途改地址、送达时间往后延，云端那条也跟着延
//   4. 已经由云端谢过的订单，外卖 App 之后打开时只补送达卡片，不会再谢第二次
import type { ActiveMsg2TaskRecord, CharacterProfile, GroupProfile, RealtimeConfig, UserProfile, APIConfig } from '../types';
import { DB } from './db';
import { ActiveMsgClient } from './activeMsgClient';
import { applyScheduledTask } from './amsg2Tasks';
import { isAwayCloudRoute } from './awayMessage';
import { getWalletSync, loadWallet, toWon, walletHas, walletRecord } from './modWallet';

export const DELIVERY_APP_ID = 'luyu.tabletrip';
const STATE_KEY = 'sully_mod_delivery_bridge_v1';

interface Order { id: string; start: number; end: number; cancel?: boolean; arrived?: string; reply?: string; who?: { id: string; name: string }; name?: string; rows?: { n: string; q: number }[]; note?: string; spot?: string; total?: number; c?: string }
interface Tracked { end: number; thankUuid?: string; laterUuid?: string; cloud: boolean }
type State = Record<string, Tracked>;
const readState = (): State => { try { return JSON.parse(localStorage.getItem(STATE_KEY) || '{}') || {}; } catch { return {}; } };
const writeState = (s: State) => { try { localStorage.setItem(STATE_KEY, JSON.stringify(s)); } catch { /* ignore */ } };

async function readAppKey<T>(key: string): Promise<T | null> {
    const r = await DB.getCustomAppData(DELIVERY_APP_ID, key).catch(() => null);
    try { return r ? JSON.parse(r.value) : null; } catch { return null; }
}
async function writeAppKey(key: string, value: unknown): Promise<void> {
    const text = JSON.stringify(value);
    await DB.putCustomAppData({ appId: DELIVERY_APP_ID, key, value: text, size: new TextEncoder().encode(key + text).length, updatedAt: Date.now() });
}

export function thankHint(o: Order): string {
    const items = (o.rows || []).map(r => `${r.n}×${r.q}`).join('、');
    return `【外卖送到了】对方（远距离的恋人）偷偷帮你点的外卖刚刚送到${o.spot && o.spot !== '住處' ? `你的${o.spot}` : '你这里'}：${o.name || ''}${items ? `（${items}）` : ''}${o.note ? `，附言：「${o.note}」` : ''}。你事先不知道，现在才拿到。`
        + `用你自己的口吻传讯息给对方：惊喜、道谢、或者照你的个性别扭地表达。餐点才刚到，还没吃完，不要念清单。只写讯息本身。`;
}
export function laterHint(o: Order): string {
    return `【外卖之后】你正在吃（或刚吃完）对方帮你点的外卖「${o.name || ''}」。想到就再传几句给对方：好不好吃、吃到哪、旁边的人说了什么、或者只是想对方。可以很短。只写讯息本身。`;
}

export interface DeliveryDeps { characters: CharacterProfile[]; apiConfig: APIConfig; userProfile: UserProfile; groups: GroupProfile[]; realtimeConfig: RealtimeConfig; updateCharacter: (id: string, u: Partial<CharacterProfile> | ((p: CharacterProfile) => Partial<CharacterProfile>)) => void }

/** 把钱包余额给外卖 App 看（结帐前检查）。 */
export async function mirrorWallet(): Promise<void> {
    const w = getWalletSync() || await loadWallet();
    await writeAppKey('host-wallet', { balance: w.balance, currency: '₩', rates: { '₩': 1 } }).catch(() => {});
}

export async function syncDeliveries(deps: DeliveryDeps, now = Date.now()): Promise<void> {
    const db = await readAppKey<{ orders?: Order[] }>('orders-v1');
    const orders = Array.isArray(db?.orders) ? db!.orders! : [];
    const state = readState();
    await loadWallet();
    // 第一次接上之前的旧订单不补扣钱
    const since = Number(localStorage.getItem(`${STATE_KEY}_since`) || 0) || (() => { const t = now; try { localStorage.setItem(`${STATE_KEY}_since`, String(t)); } catch { /* ignore */ } return t; })();
    let changed = false;
    for (const o of orders.slice(0, 30)) {
        if (!o?.id || !o.who?.id) continue;
        // 钱包：下单扣、取消退
        const amount = toWon(Number(o.total) || 0, o.c);
        if (amount > 0 && o.start >= since - 60_000 && !walletHas(`order:${o.id}`)) await walletRecord(-amount, `外卖 · ${o.name || ''}`.slice(0, 40), `order:${o.id}`);
        if (o.cancel && walletHas(`order:${o.id}`) && !walletHas(`refund:${o.id}`)) await walletRecord(amount, `外卖退款 · ${o.name || ''}`.slice(0, 40), `refund:${o.id}`);

        const char = deps.characters.find(c => c.id === o.who!.id);
        const t = state[o.id];
        if (o.cancel) {
            if (t?.cloud) { for (const u of [t.thankUuid, t.laterUuid]) if (u) await ActiveMsgClient.cancelTask(u).catch(() => {}); delete state[o.id]; changed = true; }
            continue;
        }
        if (!char || o.arrived || o.end <= now + 60_000) continue;
        if (t && t.end === o.end) continue;
        // 改址延后：云端那两条跟着往后挪
        if (t?.cloud && t.end !== o.end) {
            const shift = o.end - t.end;
            if (t.thankUuid) await ActiveMsgClient.updatePendingTasksRemote([t.thankUuid], { nextSendAt: new Date(o.end).toISOString() }).catch(() => {});
            if (t.laterUuid) await ActiveMsgClient.updatePendingTasksRemote([t.laterUuid], { nextSendAt: new Date(o.end + 25 * 60_000).toISOString() }).catch(() => {});
            state[o.id] = { ...t, end: o.end }; changed = true; void shift;
            continue;
        }
        if (!char.activeMsg2Config || !await isAwayCloudRoute(char)) { state[o.id] = { end: o.end, cloud: false }; changed = true; continue; }
        const created: ActiveMsg2TaskRecord[] = [];
        const schedule = async (at: number, hint: string) => {
            const r = await ActiveMsgClient.scheduleCharacterTask({ char, config: char.activeMsg2Config!, task: { mode: 'auto', firstSendTime: new Date(at).toISOString(), recurrenceType: 'none', promptHint: hint, expirePolicy: 'force' }, userProfile: deps.userProfile, groups: deps.groups, realtimeConfig: deps.realtimeConfig, apiConfig: deps.apiConfig });
            created.push({ taskUuid: r.uuid, clientTaskId: r.clientTaskId, mode: 'auto', firstSendTime: r.firstSendAt, recurrenceType: 'none', expirePolicy: 'force', promptHint: hint, source: 'user', status: 'scheduled', createdAt: Date.now() });
            return r.uuid;
        };
        try {
            const thankUuid = await schedule(o.end + 60_000, thankHint(o));
            const laterUuid = Math.random() < 0.6 ? await schedule(o.end + (18 + Math.floor(Math.random() * 25)) * 60_000, laterHint(o)) : undefined;
            state[o.id] = { end: o.end, thankUuid, laterUuid, cloud: true };
            changed = true;
            deps.updateCharacter(char.id, p => p.activeMsg2Config ? { activeMsg2Config: { ...p.activeMsg2Config, tasks: created.reduce((l, x) => applyScheduledTask(l, x, {}, Date.now()), p.activeMsg2Config.tasks ?? []) } } : {});
        } catch (e) { console.warn('[外卖] 云端排程失败，App 打开时会照原本的方式通知', e); }
    }
    if (changed) {
        writeState(state);
        // 告诉外卖 App 哪些订单已经交给云端谢过（App 打开时就不再生成第二次感谢）
        await writeAppKey('host-cloud-orders', Object.fromEntries(Object.entries(state).filter(([, v]) => v.cloud).map(([k, v]) => [k, v.end]))).catch(() => {});
    }
    await mirrorWallet();
}
