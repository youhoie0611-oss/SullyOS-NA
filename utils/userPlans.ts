// 自用二改：记得你说过的事。原作 SullyOS（qegj567-cloud/SullyOS），非商用。点子参考 AionsHome（MIT）的「待办记忆优先浮现」，这里自己重写。
// 你在聊天里提到「明天考试」「下周三面试」「这周末要搬家」，不用多花一次 API，直接从你打的字里认出来记下：
//   - 还没到：主角心里知道，不会一直提
//   - 到了那天或过了：主角会自然问你结果（问过一次、或聊到了，就不再提醒）
// 存在 assets 的 user_plans_v1，放进主角身上一本靠近对话的世界书。
import type { CharacterProfile, Worldbook } from '../types';
import { DB } from './db';
import { upsertModWorldbook } from './modWorldbookWriter';

const ASSET_KEY = 'user_plans_v1';
export interface UserPlan { id: string; text: string; due: string; createdAt: number; done?: boolean }
type Store = Record<string, UserPlan[]>;
let cache: Store | null = null;

const EVENT_RE = /(考试|期末|期中|面试|报告|发表|答辩|比赛|演出|表演|搬家|出差|旅行|旅游|出国|回国|看医生|看牙|体检|手术|开刀|打针|约会|聚餐|聚会|生日|上班第一天|入职|离职|开学|毕业|签约|截止|deadline|ddl|考驾照|发薪|面谈|相亲|演唱会|见面会)/i;
const DAY_RE = /(今天|今晚|明天|明晚|后天|大后天|这周[一二三四五六日天末]?|下周[一二三四五六日天末]?|下下周|周[一二三四五六日天末]|礼拜[一二三四五六日天]|星期[一二三四五六日天]|\d{1,2}月\d{1,2}[日号]|\d{1,2}[日号]|下个月|月底|下礼拜[一二三四五六日天]?)/;
const WEEKDAY: Record<string, number> = { 一: 1, 二: 2, 三: 3, 四: 4, 五: 5, 六: 6, 日: 0, 天: 0, 末: 6 };

const ymd = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const addDays = (d: Date, n: number) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };

/** 把「明天」「下周三」「5月20号」换成日期（以你手机的今天为准）。认不出就 null。 */
export function resolveDay(word: string, now = new Date()): string | null {
    if (/^今/.test(word)) return ymd(now);
    if (/^明/.test(word)) return ymd(addDays(now, 1));
    if (word === '后天') return ymd(addDays(now, 2));
    if (word === '大后天') return ymd(addDays(now, 3));
    let m = word.match(/(\d{1,2})月(\d{1,2})/);
    if (m) { const d = new Date(now.getFullYear(), +m[1] - 1, +m[2]); if (d < addDays(now, -1)) d.setFullYear(d.getFullYear() + 1); return ymd(d); }
    m = word.match(/^(\d{1,2})[日号]$/);
    if (m) { const d = new Date(now.getFullYear(), now.getMonth(), +m[1]); if (d < addDays(now, -1)) d.setMonth(d.getMonth() + 1); return ymd(d); }
    if (/下个月|月底/.test(word)) return ymd(new Date(now.getFullYear(), now.getMonth() + (word === '月底' ? 1 : 2), 0));
    const wk = word.match(/(下下周|下礼拜|下周|这周|周|礼拜|星期)([一二三四五六日天末])?/);
    if (wk) {
        const target = wk[2] ? WEEKDAY[wk[2]] : 1;
        const today = now.getDay();
        let diff = (target - today + 7) % 7;
        if (wk[1].startsWith('下下')) diff += 14;
        else if (wk[1].startsWith('下')) diff += diff === 0 ? 7 : (target <= today || target === 0 ? 0 : 7);
        return ymd(addDays(now, diff));
    }
    return null;
}

/** 从一句话里认出「什么时候要做什么」。 */
export function extractPlan(text: string, now = new Date()): { text: string; due: string } | null {
    if (text.length > 200 || /[?？]$/.test(text.trim())) return null;
    const ev = text.match(EVENT_RE);
    const day = text.match(DAY_RE);
    if (!ev || !day) return null;
    const due = resolveDay(day[1], now);
    if (!due) return null;
    return { text: text.trim().slice(0, 60), due };
}

async function load(): Promise<Store> {
    if (cache) return cache;
    try { const raw = await DB.getAsset(ASSET_KEY); cache = raw ? JSON.parse(raw) : {}; } catch { cache = {}; }
    return cache!;
}

export function userPlansText(userName: string, plans: UserPlan[], today = ymd(new Date())): string {
    const open = plans.filter(p => !p.done);
    if (!open.length) return '';
    const due = open.filter(p => p.due <= today);
    const later = open.filter(p => p.due > today);
    return `【${userName}提过的事】`
        + (due.length ? `\n已经到了或过了的（如果还没聊过结果，找个自然的时机关心一下、问问怎么样了；问过一次就好）：\n${due.map(p => `- ${p.due}：${p.text}`).join('\n')}` : '')
        + (later.length ? `\n还没到的（心里记着就好，不用一直提；快到了可以打气）：\n${later.map(p => `- ${p.due}：${p.text}`).join('\n')}` : '');
}

async function sync(char: Pick<CharacterProfile, 'id' | 'name'>, userName: string, plans: UserPlan[]) {
    const now = Date.now();
    const book: Worldbook = { id: `userplans-${char.id}`, title: `${userName}提过的事 · ${char.name}`, content: userPlansText(userName, plans) || `【${userName}提过的事】目前没有。`,
        category: `记得的事 · ${char.name}`, constant: true, position: 4, depth: 3, role: 0, createdAt: now, updatedAt: now };
    await upsertModWorldbook(book, char.id);
}

/** 你传讯息时调用：认出计划就记下。 */
export async function noteUserMessage(char: Pick<CharacterProfile, 'id' | 'name'>, userName: string, text: string, now = new Date()): Promise<void> {
    const plan = extractPlan(text, now);
    const store = await load();
    let list = store[char.id] || [];
    // 过了三天的自动收掉
    const cutoff = ymd(addDays(now, -3));
    const before = list.length;
    list = list.filter(p => p.due >= cutoff);
    if (!plan && list.length === before) return;
    if (plan && !list.some(p => p.due === plan.due && p.text === plan.text)) list = [...list, { id: `up-${now.getTime()}`, ...plan, createdAt: now.getTime() }].slice(-12);
    cache = { ...store, [char.id]: list };
    await DB.saveAsset(ASSET_KEY, JSON.stringify(cache));
    await sync(char, userName, list);
}
