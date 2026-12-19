// 自用二改：回到小手机时，把主角不在你眼前过的生活补上。原作 SullyOS（qegj567-cloud/SullyOS），非商用。
// 只补「日程里写明跟谁在一起」、已经过去、还没生成过的时段；每个角色每天最多自动补 2 段（省钱）。
// 补出来的事一样会进查手机、动态、聊天记忆、好感度（跟你手动偷看完全一样）。
import type { APIConfig, CharacterProfile, UserProfile } from '../types';
import { getCurrentScheduleSlotIndex } from './scheduleTime';
import { getSocialCircle } from './socialCircle';
import type { LifeEventDeps } from './lifeEvents';
import type { DailySchedule } from '../types';

const KEY = 'sully_mod_life_catchup_v1';
export const CATCHUP_PER_DAY = 2;
const read = (): Record<string, { date: string; n: number }> => { try { return JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch { return {}; } };

/** 今天还能自动补哪几段（纯函数）。 */
export function catchUpCandidates(char: Pick<CharacterProfile, 'id' | 'customTimezoneEnabled' | 'customTimezone'>, schedule: DailySchedule, names: string[], now = new Date()): number[] {
    const cur = getCurrentScheduleSlotIndex(schedule.slots, char, now);
    const out: number[] = [];
    for (let i = 0; i < cur; i++) {
        const s = schedule.slots[i];
        if (s.theater?.lines.length || s.contractSourceId) continue;
        const text = `${s.activity}${s.description || ''}`;
        if (names.some(n => n && text.includes(n))) out.push(i);
    }
    return out;
}

export async function catchUpLife(char: CharacterProfile, user: UserProfile, api: APIConfig, schedule: DailySchedule, deps: LifeEventDeps): Promise<number> {
    const store = read();
    const used = store[char.id]?.date === schedule.date ? store[char.id].n : 0;
    if (used >= CATCHUP_PER_DAY || !api.apiKey) return 0;
    const names = getSocialCircle().filter(p => p.ownerCharId === char.id).flatMap(p => [p.name, p.handle || '']);
    const idx = catchUpCandidates(char, schedule, names).slice(-(CATCHUP_PER_DAY - used));
    if (!idx.length) return 0;
    const { generateDailyLifeScene } = await import('./dailyLife');
    let cur = schedule, n = 0;
    for (const i of idx) {
        // 先记账再生成：中途关掉也不会重复花钱
        store[char.id] = { date: schedule.date, n: used + n + 1 };
        try { localStorage.setItem(KEY, JSON.stringify(store)); } catch { /* ignore */ }
        const next = await generateDailyLifeScene(char, user, cur, i, api, false, deps).catch(() => null);
        if (next) { cur = next; n++; }
    }
    return n;
}
