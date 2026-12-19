// 自用二改：每个人自己的作息 + 已读不回。原作 SullyOS（qegj567-cloud/SullyOS），非商用。
//
// - 每个人（主角、加好友的朋友、交际圈的 NPC）都按自己的时区过日子（默认首尔），
//   睡觉、起床时间各不相同：今天日程里有「睡觉」就照日程，没有就按这个人固定的习惯（由 id 算出来，每人不同）。
// - 睡着了：你传的讯息不会立刻回，「1」一直在；醒来后才看到、才回。
// - 在忙（上课、打工、开会、聚餐……）：会先已读（「1」消失），晚一点才回。
// - 在聊天里连按两次生成，可以把 TA 吵醒 / 叫过来立刻回。
// - 设置 → API 里可以整个关掉。
import type { CharacterProfile, DailySchedule } from '../types';
import { nowInTimeZone, resolveCharTimeZone } from './timezone';

const SETTINGS_KEY = 'sully_mod_reply_later_v1';
const PENDING_KEY = 'sully_mod_reply_pending_v1';

export const readReplyLaterEnabled = (): boolean => { try { return localStorage.getItem(SETTINGS_KEY) !== 'off'; } catch { return true; } };
export const writeReplyLaterEnabled = (on: boolean) => { try { localStorage.setItem(SETTINGS_KEY, on ? 'on' : 'off'); } catch { /* ignore */ } };

const hash = (s: string) => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
const toMin = (t?: string) => { const m = t?.match(/^(\d{1,2}):(\d{2})/); return m ? (+m[1] % 24) * 60 + +m[2] : NaN; };
const fmt = (min: number) => `${String(Math.floor(((min % 1440) + 1440) % 1440 / 60)).padStart(2, '0')}:${String(((min % 60) + 60) % 60).padStart(2, '0')}`;

const SLEEP_RE = /睡|就寝|入眠|躺床/;
const BUSY_RE = /上课|考试|期末|期中|打工|上班|值班|开会|会议|练习|训练|排练|比赛|聚餐|聚会|约会|吃饭|喝酒|开车|通勤|洗澡|健身|运动|面试|补习|自习|图书馆|工作|加班|直播|录音|拍摄/;

export interface SleepWindow { sleepAt: number; wakeAt: number } // 分钟（当地）

/** 这个人固定的习惯：23:00~02:30 之间睡，06:30~10:00 之间起（每人不同、每天一样）。 */
export function habitSleepWindow(seed: string): SleepWindow {
    const h = hash(seed);
    const sleepAt = (23 * 60 + (h % 8) * 30) % 1440;
    const wakeAt = 6 * 60 + 30 + ((h >>> 3) % 8) * 30;
    return { sleepAt, wakeAt };
}

/** 照今天的日程：最后一个「睡觉」时段的开始当作睡觉时间，第一个非睡觉时段当作起床时间。 */
export function scheduleSleepWindow(schedule: DailySchedule | null | undefined, seed: string): SleepWindow {
    const habit = habitSleepWindow(seed);
    if (!schedule?.slots?.length) return habit;
    const slots = schedule.slots;
    const sleepSlot = [...slots].reverse().find(s => SLEEP_RE.test(`${s.activity}${s.description || ''}`) && toMin(s.startTime) >= 18 * 60);
    const firstAwake = slots.find(s => !SLEEP_RE.test(`${s.activity}${s.description || ''}`));
    const sleepAt = sleepSlot ? toMin(sleepSlot.startTime) : habit.sleepAt;
    const wakeAt = firstAwake && toMin(firstAwake.startTime) < 13 * 60 ? toMin(firstAwake.startTime) : habit.wakeAt;
    return { sleepAt: Number.isFinite(sleepAt) ? sleepAt : habit.sleepAt, wakeAt: Number.isFinite(wakeAt) ? wakeAt : habit.wakeAt };
}

const inWindow = (now: number, w: SleepWindow) => w.sleepAt > w.wakeAt ? (now >= w.sleepAt || now < w.wakeAt) : (now >= w.sleepAt && now < w.wakeAt);
const minutesUntil = (now: number, target: number) => ((target - now) % 1440 + 1440) % 1440;

export type AvailabilityState = 'free' | 'busy' | 'asleep';
export interface Availability { state: AvailabilityState; /** 什么时候能回（时间戳） */ until: number; /** 当地时间 HH:MM */ localTime: string; reason?: string }

export function availabilityOf(
    char: Pick<CharacterProfile, 'id' | 'customTimezoneEnabled' | 'customTimezone'>,
    schedule: DailySchedule | null | undefined,
    nowTs = Date.now(),
): Availability {
    const local = nowInTimeZone(resolveCharTimeZone(char), new Date(nowTs));
    const now = local.getHours() * 60 + local.getMinutes();
    const localTime = fmt(now);
    const w = scheduleSleepWindow(schedule, char.id);
    if (inWindow(now, w)) return { state: 'asleep', until: nowTs + minutesUntil(now, w.wakeAt) * 60_000, localTime, reason: '在睡觉' };
    const slots = schedule?.slots || [];
    let idx = -1;
    for (let i = slots.length - 1; i >= 0; i--) { if (toMin(slots[i].startTime) <= now) { idx = i; break; } }
    const slot = idx >= 0 ? slots[idx] : null;
    if (slot && BUSY_RE.test(`${slot.activity}${slot.description || ''}`)) {
        const next = slots[idx + 1] ? toMin(slots[idx + 1].startTime) : NaN;
        // 忙的时候也会偷看手机：最多晚 40 分钟，不一定等到忙完
        const untilEnd = Number.isFinite(next) && next > now ? (next - now) * 60_000 : 40 * 60_000;
        const delay = Math.min(untilEnd, (3 + (hash(`${char.id}${nowTs / 600_000 | 0}`) % 37)) * 60_000);
        return { state: 'busy', until: nowTs + delay, localTime, reason: `在${slot.activity}` };
    }
    return { state: 'free', until: nowTs, localTime };
}

/** 交际圈 NPC：现在醒着没（朋友群、动态回复用）。 */
export function npcAwake(seed: string, timeZone = 'Asia/Seoul', nowTs = Date.now()): boolean {
    const local = nowInTimeZone(timeZone, new Date(nowTs));
    return !inWindow(local.getHours() * 60 + local.getMinutes(), habitSleepWindow(seed));
}

// ── 欠着的回复 ──

export interface PendingReply { charId: string; dueAt: number; state: AvailabilityState; /** 已读时间：忙的时候马上已读，睡着的醒来才读 */ readAt: number; createdAt: number }

const readPending = (): Record<string, PendingReply> => { try { return JSON.parse(localStorage.getItem(PENDING_KEY) || '{}') || {}; } catch { return {}; } };
const writePending = (m: Record<string, PendingReply>) => { try { localStorage.setItem(PENDING_KEY, JSON.stringify(m)); } catch { /* ignore */ } };

export const getPendingReply = (charId: string): PendingReply | null => readPending()[charId] || null;
export function setPendingReply(av: Availability, charId: string, nowTs = Date.now()): PendingReply {
    const m = readPending();
    // 睡醒后不会一睁眼就回：再过 5~30 分钟
    const dueAt = av.state === 'asleep' ? av.until + (5 + hash(`${charId}${av.until}`) % 26) * 60_000 : av.until;
    const p: PendingReply = { charId, dueAt, state: av.state, readAt: av.state === 'busy' ? nowTs : dueAt - 2 * 60_000, createdAt: m[charId]?.createdAt || nowTs };
    m[charId] = p; writePending(m);
    return p;
}
export const clearPendingReply = (charId: string) => { const m = readPending(); if (m[charId]) { delete m[charId]; writePending(m); } };
export const listPendingReplies = (): PendingReply[] => Object.values(readPending());

/** 聊天里「1」从哪个时间点之前算已读（没有欠回复就是 0 → 照原来的规则：角色回了才消失）。 */
export const readMarkFor = (charId: string, nowTs = Date.now()): number => {
    const p = getPendingReply(charId);
    return p && p.readAt <= nowTs ? p.readAt : 0;
};

export const availabilityToast = (name: string, av: Availability): string => av.state === 'asleep'
    ? `${name}现在在睡觉（当地 ${av.localTime}），醒来才会看到。再按一次可以把 TA 吵醒`
    : `${name}${av.reason || '在忙'}，已读，晚点回你。再按一次让 TA 现在就回`;
