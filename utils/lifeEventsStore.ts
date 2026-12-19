// 自用二改：生活纪录的存取（轻量，只依赖 DB），给哔哔 / Spark 提示词和开机载入用。
// 分发逻辑在 lifeEvents.ts（会拉进 ContextBuilder 等重模块，别从这里反向引用）。
import { DB } from './db';

export const LIFE_EVENTS_ASSET_KEY = 'life_events_v1';
const KEEP_EVENTS = 80;
export const WORLDBOOK_EVENTS = 8;

export interface LifeEvent {
    id: string;
    ownerCharId: string;
    /** 角色当地日期 YYYY-MM-DD */
    date: string;
    time: string;
    activity: string;
    place?: string;
    participants: string[];
    /** 交际圈档案 id（改名后还认得是同一个人） */
    participantIds?: string[];
    /** 一句话纪录，给聊天记忆、哔哔、Spark 用 */
    summary: string;
    createdAt: number;
}

// ── 存取 ──
let cache: LifeEvent[] | null = null;
export const loadLifeEvents = async (force = false): Promise<LifeEvent[]> => {
    if (cache && !force) return cache;
    try {
        const raw = await DB.getAsset(LIFE_EVENTS_ASSET_KEY);
        const data = raw ? JSON.parse(raw) : null;
        cache = Array.isArray(data?.events) ? data.events : [];
    } catch { cache = []; }
    return cache!;
};
export const getLifeEventsSync = (): LifeEvent[] => cache || [];
export const saveLifeEvents = async (events: LifeEvent[]) => {
    // 每个主角各留最近 KEEP_EVENTS 件，不会因为别的角色事多被挤掉
    const perOwner = new Map<string, number>();
    const kept: LifeEvent[] = [];
    for (let i = events.length - 1; i >= 0; i--) {
        const n = perOwner.get(events[i].ownerCharId) || 0;
        if (n >= KEEP_EVENTS) continue;
        perOwner.set(events[i].ownerCharId, n + 1);
        kept.unshift(events[i]);
    }
    cache = kept;
    await DB.saveAsset(LIFE_EVENTS_ASSET_KEY, JSON.stringify({ version: 1, events: cache }));
};
export const recentLifeEvents = (ownerCharId: string, n = WORLDBOOK_EVENTS): LifeEvent[] =>
    getLifeEventsSync().filter(e => e.ownerCharId === ownerCharId).slice(-n);


/** 给哔哔、Spark 的提示词：主角最近发生的事。 */
export function lifeEventsFeedPrompt(ownerCharId: string): string {
    const recent = recentLifeEvents(ownerCharId, 5);
    if (!recent.length) return '';
    return '\n最近真实发生过的事（你和熟人可以在动态里聊到、晒照片、互相留言，细节要和这里一致，不要编出矛盾的版本）：'
        + JSON.stringify(recent.map(e => ({ when: `${e.date} ${e.time}`, who: e.participants, what: e.summary || e.activity })));
}
