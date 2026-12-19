// 自用二改：日程进行中的随机消息（「生活片刻」）。原作 SullyOS（qegj567-cloud/SullyOS），非商用。
//
// 例：主角今晚 7 点跟同事吃饭。就算你没开小手机，饭局中间也可能（随机）传讯息给你：
//   「部长又在劝酒了」「刚刚敏俊把汤打翻了 ㅋㅋ」……
// 做法：每天日程排好后，挑几个「会发生事情」的时段掷骰子，中了就在那个时段中间排一条
//      主动消息 2.0 的云端任务（到点由你自己的 Cloudflare Worker 发，手机关着也会来）。
//   - 每个角色每天最多 3 条，全部角色合计每天最多 6 条（主角优先），不会把免费额度用光
//   - 睡觉时段不排；很累（连续熬夜）的时候机率减半
//   - 同一天的日程只排一次；日程重排就把旧的撤掉重排
//   - 没开主动消息 2.0 的角色：只有手机开着时才会发（本地）
import type { APIConfig, ActiveMsg2TaskRecord, CharacterProfile, DailySchedule, GroupProfile, RealtimeConfig, UserProfile } from '../types';
import { ActiveMsgClient } from './activeMsgClient';
import { applyScheduledTask } from './amsg2Tasks';
import { isAwayCloudRoute, runLocalProactiveTurn } from './awayMessage';
import { availabilityOf } from './charAvailability';
import { energyOf, getCharStateSync } from './charState';
import { zonedTimeToEpoch } from './lifeEvents';
import { resolveCharTimeZone } from './timezone';

const STORE_KEY = 'sully_mod_life_moments_v1';
export const PER_CHAR_DAILY = 3;
export const GLOBAL_DAILY = 6;

const SOCIAL_RE = /聚餐|聚会|吃饭|喝酒|烤肉|约|朋友|同学|同事|社团|比赛|练习|排练|打工|上班|逛|看电影|唱歌|KTV|网吧|派对|生日|活动|旅行|出门|咖啡|课/;
const SKIP_RE = /睡|就寝|入眠|洗澡/;

export interface PlannedMoment { at: number; slotIndex: number; activity: string; hint: string; taskUuid?: string; fired?: boolean }
interface DayPlan { charId: string; date: string; scheduleStamp: number; moments: PlannedMoment[] }
type Store = Record<string, DayPlan>;

const read = (): Store => { try { return JSON.parse(localStorage.getItem(STORE_KEY) || '{}') || {}; } catch { return {}; } };
const write = (s: Store) => { try { localStorage.setItem(STORE_KEY, JSON.stringify(s)); } catch { /* ignore */ } };
export const getMomentPlan = (charId: string): DayPlan | undefined => read()[charId];

const toMin = (t?: string) => { const m = t?.match(/^(\d{1,2}):(\d{2})/); return m ? +m[1] * 60 + +m[2] : NaN; };

export function momentHint(activity: string, place?: string, desc?: string): string {
    return `【生活片刻】你现在正在「${activity}」${place ? `（在${place}）` : ''}${desc ? `：${desc.slice(0, 80)}` : ''}。`
        + `这期间发生了一点具体的小事（例如有人说了好笑的话、出了个小状况、看到什么想分享、或者突然想到对方），你顺手拿手机给对方发了几句讯息。`
        + `只写讯息本身，口语、简短，像正在现场偷空打字；可以提到在场的人。不要说「我在排程」「生活片刻」这种话。`;
}

/** 从今天的日程里挑时段、掷骰子。纯函数，方便测试。 */
export function pickMoments(
    char: Pick<CharacterProfile, 'id' | 'customTimezoneEnabled' | 'customTimezone'>,
    schedule: DailySchedule,
    opts: { now?: number; random?: () => number; tired?: boolean; max?: number } = {},
): PlannedMoment[] {
    const now = opts.now ?? Date.now();
    const random = opts.random ?? Math.random;
    const max = opts.max ?? PER_CHAR_DAILY;
    const tz = resolveCharTimeZone(char);
    const out: PlannedMoment[] = [];
    schedule.slots.forEach((slot, i) => {
        if (out.length >= max) return;
        const text = `${slot.activity}${slot.description || ''}`;
        if (SKIP_RE.test(text) || slot.contractSourceId) return;
        const start = toMin(slot.startTime);
        if (!Number.isFinite(start)) return;
        const nextStart = toMin(schedule.slots[i + 1]?.startTime);
        const length = Number.isFinite(nextStart) && nextStart > start ? nextStart - start : 60;
        if (length < 20) return;
        const chance = (SOCIAL_RE.test(text) ? 0.4 : 0.12) * (opts.tired ? 0.5 : 1);
        if (random() >= chance) return;
        const offset = 10 + Math.floor(random() * Math.max(1, Math.min(length - 15, 90)));
        const minute = start + offset;
        const hhmm = `${String(Math.floor(minute / 60) % 24).padStart(2, '0')}:${String(minute % 60).padStart(2, '0')}`;
        const at = zonedTimeToEpoch(schedule.date, hhmm, tz);
        if (!Number.isFinite(at) || at < now + 5 * 60_000) return;
        if (availabilityOf(char, schedule, at).state === 'asleep') return;
        out.push({ at, slotIndex: i, activity: slot.activity, hint: momentHint(slot.activity, slot.location, slot.description) });
    });
    return out;
}

export interface MomentDeps {
    apiConfig: APIConfig;
    userProfile: UserProfile;
    groups: GroupProfile[];
    realtimeConfig: RealtimeConfig;
    updateCharacter: (id: string, updates: Partial<CharacterProfile> | ((prev: CharacterProfile) => Partial<CharacterProfile>)) => void;
}

const todayCount = (store: Store, date: string) => Object.values(store).filter(p => p.date === date).reduce((n, p) => n + p.moments.length, 0);

/** 给一个角色排今天的生活片刻。已经排过同一份日程就什么都不做。 */
export async function planLifeMoments(char: CharacterProfile, schedule: DailySchedule, deps: MomentDeps): Promise<number> {
    const store = read();
    const stamp = schedule.generatedAt || 0;
    const prev = store[char.id];
    if (prev && prev.date === schedule.date && prev.scheduleStamp === stamp) return 0;
    // 日程重排了：撤掉旧的云端任务
    if (prev?.date === schedule.date) {
        for (const m of prev.moments) if (m.taskUuid && m.at > Date.now()) { try { await ActiveMsgClient.cancelTask(m.taskUuid); } catch { /* 到点 worker 会照常发，也无妨 */ } }
        delete store[char.id];
    }
    const room = Math.max(0, GLOBAL_DAILY - todayCount(store, schedule.date));
    const tired = energyOf(getCharStateSync(char.id)) !== 'fine';
    const moments = pickMoments(char, schedule, { tired, max: Math.min(PER_CHAR_DAILY, room) });
    const cloud = moments.length > 0 && !!char.activeMsg2Config && await isAwayCloudRoute(char);
    const created: ActiveMsg2TaskRecord[] = [];
    if (cloud) {
        for (const m of moments) {
            try {
                const r = await ActiveMsgClient.scheduleCharacterTask({
                    char, config: char.activeMsg2Config!,
                    task: { mode: 'auto', firstSendTime: new Date(m.at).toISOString(), recurrenceType: 'none', promptHint: m.hint, expirePolicy: 'expire' },
                    userProfile: deps.userProfile, groups: deps.groups, realtimeConfig: deps.realtimeConfig, apiConfig: deps.apiConfig,
                });
                m.taskUuid = r.uuid;
                created.push({ taskUuid: r.uuid, clientTaskId: r.clientTaskId, mode: 'auto', firstSendTime: r.firstSendAt, recurrenceType: 'none', expirePolicy: 'expire', promptHint: m.hint, source: 'user', status: 'scheduled', createdAt: Date.now() });
            } catch (e) { console.warn('[生活片刻] 云端排程失败，改成手机开着时才发', e); }
        }
        if (created.length) deps.updateCharacter(char.id, p => p.activeMsg2Config ? {
            activeMsg2Config: { ...p.activeMsg2Config, tasks: created.reduce((list, t) => applyScheduledTask(list, t, {}, Date.now()), p.activeMsg2Config.tasks ?? []) },
        } : {});
    }
    store[char.id] = { charId: char.id, date: schedule.date, scheduleStamp: stamp, moments };
    write(store);
    return moments.length;
}

/** 你正在跟这个角色聊天（10 分钟内说过话）时，快到点的生活片刻就撤掉：人都在聊了，不用再「偷空传讯息」。 */
export async function suppressMomentsWhileChatting(char: CharacterProfile, lastUserAt: number, now = Date.now()): Promise<void> {
    if (now - lastUserAt > 10 * 60_000) return;
    const store = read();
    const plan = store[char.id];
    if (!plan) return;
    let changed = false;
    for (const m of plan.moments) {
        if (m.fired || m.at < now || m.at - now > 8 * 60_000) continue;
        m.fired = true; changed = true;
        if (m.taskUuid) { try { await ActiveMsgClient.cancelTask(m.taskUuid); } catch { /* ignore */ } }
    }
    if (changed) write(store);
}

/** 手机开着时：没上云的片刻到点了就在本地发。 */
export async function fireDueLocalMoments(char: CharacterProfile, deps: MomentDeps, now = Date.now()): Promise<void> {
    const store = read();
    const plan = store[char.id];
    if (!plan) return;
    const due = plan.moments.find(m => !m.taskUuid && !m.fired && m.at <= now && now - m.at < 30 * 60_000);
    if (!due) return;
    due.fired = true;
    write(store);
    if (typeof document !== 'undefined' && document.visibilityState !== 'visible') return;
    await runLocalProactiveTurn(char, {
        apiConfig: deps.apiConfig, userProfile: deps.userProfile, groups: deps.groups, realtimeConfig: deps.realtimeConfig,
        hint: due.hint, purpose: '生活片刻', meta: {},
        place: (text: string) => [{ text: text.trim(), at: Date.now() }],
        stillWanted: async () => true,
    }).catch(e => console.warn('[生活片刻] 本地发送失败', e));
}
