// 自用二改：生活纪录圆环。原作 SullyOS（qegj567-cloud/SullyOS），非商用。
//
// 主角在「日常」里碰到交际圈的人时，一次请求写出这件事的几个面，然后同一笔纪录分发到各个 App：
//   日程     slot.theater（偷看的那段戏）
//   日常     同上，直接看
//   查手机   主角跟朋友约这件事的聊天（一个朋友进联系人对话，多个朋友进朋友群）
//   Spark    主角和朋友各发一则
//   哔哔     最近的事写进提示词，刷新时会聊到
//   聊天     世界书「最近的生活」常驻挂在主角身上，主角记得
// 所有面都来自同一次输出，人名、地点、时间一致；纪录本身存在 assets 的 life_events_v1。

import type { CharacterProfile, FriendGroup, PhoneContact, PhoneEvidence, SocialPost, TheaterLine, Worldbook } from '../types';
import { DB } from './db';
import { parseTheaterLines } from './theaterGenerator';
import { upsertContact, parseTranscript, serializeTurns } from './relationshipChat';
import { appendFriendGroupLines } from './friendGroupChat';
import type { UserProfile } from '../types';
import { SOCIAL_CIRCLE_WORLDBOOK_GROUP, type CirclePerson } from './socialCircle';

export const LIFE_EVENTS_ASSET_KEY = 'life_events_v1';
const KEEP_EVENTS = 80;
const WORLDBOOK_EVENTS = 8;

export interface LifeEvent {
    id: string;
    ownerCharId: string;
    /** 角色当地日期 YYYY-MM-DD */
    date: string;
    time: string;
    activity: string;
    place?: string;
    participants: string[];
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
const saveLifeEvents = async (events: LifeEvent[]) => {
    cache = events.slice(-KEEP_EVENTS);
    await DB.saveAsset(LIFE_EVENTS_ASSET_KEY, JSON.stringify({ version: 1, events: cache }));
};
export const recentLifeEvents = (ownerCharId: string, n = WORLDBOOK_EVENTS): LifeEvent[] =>
    getLifeEventsSync().filter(e => e.ownerCharId === ownerCharId).slice(-n);

// ── 一次请求的输出格式 ──

export const LIFE_EVENT_OUTPUT_FORMAT = (charName: string, friendNames: string[]) => `
### 输出格式（严格按下面五段输出，段名一字不差，每段之间空一行）
=== 剧情 ===
12 到 18 行「一行一拍」：每行以 [一个 emoji] 开头，接一个画面、动作或台词，台词用「」包起来并写清是谁说的。

=== 约好的聊天 ===
这件事发生之前，${charName}和${friendNames.join('、')}在手机上约这件事（或事后聊这件事）的聊天，6 到 12 条，每行「名字: 内容」，名字只能是 ${[charName, ...friendNames].join(' / ')}。

=== ${charName}的发文 ===
${charName}事后在社交平台发的一则动态（1 到 3 句，口语，可带 emoji 和 #标签），只写正文。

=== 朋友的发文 ===
${friendNames[0]}事后发的一则动态，格式「${friendNames[0]}: 正文」。说法可以跟${charName}的不太一样，像真的两个人各发各的。

=== 一句话纪录 ===
用一句话写清楚：什么时候、在哪、跟谁、做了什么、有什么值得记住的小事（给${charName}自己记得用，第三人称）。`;

export interface LifeEventSections {
    lines: TheaterLine[];
    chat: { speaker: string; text: string }[];
    ownerPost: string;
    friendPost?: { speaker: string; text: string };
    summary: string;
}

export function parseLifeEventSections(raw: string, charName: string, friendNames: string[]): LifeEventSections {
    const text = raw.replace(/```[a-z]*\s*/gi, '');
    const parts = new Map<string, string>();
    const re = /^===\s*(.+?)\s*===\s*$/gm;
    const heads: { name: string; start: number; end: number }[] = [];
    let m: RegExpExecArray | null;
    while ((m = re.exec(text))) heads.push({ name: m[1], start: m.index, end: re.lastIndex });
    heads.forEach((h, i) => parts.set(h.name, text.slice(h.end, i + 1 < heads.length ? heads[i + 1].start : undefined).trim()));
    const find = (key: string) => [...parts.entries()].find(([k]) => k.includes(key))?.[1] || '';

    // 没按格式分段：整段当剧情，其余留空，至少不丢偷看的内容
    if (!heads.length) return { lines: parseTheaterLines(text), chat: [], ownerPost: '', summary: '' };

    const names = [charName, ...friendNames].sort((a, b) => b.length - a.length);
    const speakerLine = (line: string) => {
        const n = names.find(x => line.startsWith(x) && /^\s*[:：]/.test(line.slice(x.length)));
        return n ? { speaker: n, text: line.slice(n.length).replace(/^\s*[:：]\s*/, '').trim() } : null;
    };
    const chat = find('聊天').split('\n').map(l => speakerLine(l.trim())).filter((x): x is { speaker: string; text: string } => !!x && !!x.text);
    const friendRaw = find('朋友的发文').split('\n').map(l => l.trim()).filter(Boolean).join(' ');
    const friendPost = friendRaw ? (speakerLine(friendRaw) || { speaker: friendNames[0], text: friendRaw }) : undefined;
    return {
        lines: parseTheaterLines(find('剧情')),
        chat,
        ownerPost: find('的发文').split('\n').map(l => l.trim()).filter(Boolean).join('\n'),
        friendPost: friendPost && friendPost.text ? friendPost : undefined,
        summary: find('纪录').replace(/\s+/g, ' ').trim(),
    };
}

// ── 分发 ──

export interface LifeEventDeps {
    worldbooks: Worldbook[];
    updateWorldbook: (id: string, updates: Partial<Worldbook>) => Promise<void>;
    addWorldbookMounted: (book: Worldbook, charId: string) => Promise<void>;
    updateCharacter: (id: string, updater: (cur: CharacterProfile) => Partial<CharacterProfile>) => void;
}

const lifelogWorldbookId = (charId: string) => `lifelog-${charId}`;

export function lifelogContent(owner: CharacterProfile, events: LifeEvent[]): string {
    return `【${owner.name}最近的生活】这些是${owner.name}最近亲身经历的事（自己当然记得，被问起或聊到时能对上，不必主动一件件报告）：\n`
        + events.map(e => `- ${e.date.slice(5)} ${e.time} ${e.summary || `${e.activity}（和${e.participants.join('、')}）`}`).join('\n');
}

/** 把一件事分发到查手机、Spark、世界书。剧情和日程由调用方写回 slot.theater。 */
export async function applyLifeEvent(p: {
    owner: CharacterProfile;
    user: UserProfile;
    people: CirclePerson[];
    sections: LifeEventSections;
    date: string;
    time: string;
    activity: string;
    place?: string;
    deps: LifeEventDeps;
}): Promise<LifeEvent> {
    const { owner, people, sections, deps } = p;
    const now = Date.now();
    const event: LifeEvent = {
        id: `le-${now}-${Math.random().toString(36).slice(2, 7)}`,
        ownerCharId: owner.id, date: p.date, time: p.time, activity: p.activity, place: p.place,
        participants: people.map(x => x.name), summary: sections.summary, createdAt: now,
    };
    const events = await loadLifeEvents();
    await saveLifeEvents([...events, event]);

    // 聊天记忆：世界书「最近的生活」，常驻挂在主角身上
    const wbId = lifelogWorldbookId(owner.id);
    const content = lifelogContent(owner, recentLifeEvents(owner.id));
    const prev = deps.worldbooks.find(b => b.id === wbId);
    if (prev) await deps.updateWorldbook(wbId, { content });
    else await deps.addWorldbookMounted({
        id: wbId, title: `${owner.name}最近的生活`, content, category: `交际圈 · ${owner.name}`,
        group: SOCIAL_CIRCLE_WORLDBOOK_GROUP, constant: true, createdAt: now, updatedAt: now,
    }, owner.id);

    // 查手机：一个朋友 → 联系人对话；多个朋友 → 朋友群
    if (sections.chat.length) {
        if (people.length === 1) {
            const friend = people[0];
            deps.updateCharacter(owner.id, cur => {
                const ps = cur.phoneState || { records: [] };
                const contacts: PhoneContact[] = upsertContact(ps.contacts || [], { name: friend.name, identity: friend.relation || undefined, avatar: friend.avatar, kind: 'npc', lastInteraction: now });
                const contact = contacts.find(c => c.name === friend.name)!;
                const turns = sections.chat.map(t => ({ isMe: t.speaker === owner.name, text: t.text }));
                const records = ps.records || [];
                const existing = records.find(r => r.type === 'chat' && r.contactId === contact.id);
                const nextRecords: PhoneEvidence[] = existing
                    ? records.map(r => r === existing ? { ...r, detail: serializeTurns([...parseTranscript(r.detail), ...turns]), timestamp: now } : r)
                    : [...records, { id: `rec-${now}-${Math.random().toString(36).slice(2, 7)}`, type: 'chat', title: friend.name, detail: serializeTurns(turns), timestamp: now, contactId: contact.id }];
                return { phoneState: { ...ps, contacts, records: nextRecords } };
            });
        } else {
            const names = people.map(x => x.name).sort();
            deps.updateCharacter(owner.id, cur => {
                const ps = cur.phoneState || { records: [] };
                const groups = ps.friendGroups || [];
                const match = groups.find(g => g.memberCharIds.length === 0 && [...g.extraMembers].sort().join('|') === names.join('|'));
                const group: FriendGroup = match || {
                    id: `fg-${now}-${Math.random().toString(36).slice(2, 7)}`, name: `${people.map(x => x.name).join('、')}`,
                    memberCharIds: [], extraMembers: people.map(x => x.name), lines: [], createdAt: now, updatedAt: now,
                };
                const nextGroup = appendFriendGroupLines(group, sections.chat, now);
                return { phoneState: { ...ps, friendGroups: match ? groups.map(g => g.id === match.id ? nextGroup : g) : [...groups, nextGroup] } };
            });
        }
    }

    // Spark：主角和朋友各一则
    try {
        const { loadSparkIdentity } = await import('./sparkRefresh');
        const identity = await loadSparkIdentity(p.user);
        const ownerHandle = identity.characterHandles[owner.id]?.[0]?.handle || owner.name;
        const base = { images: [], isCollected: false, isLiked: false, comments: [], tags: [] as string[] };
        if (sections.ownerPost) {
            const post: SocialPost = { ...base, id: `spark-life-${now}-a`, authorName: ownerHandle, authorAvatar: owner.avatar, title: p.activity,
                content: sections.ownerPost, likes: 20 + Math.floor(Math.random() * 300), timestamp: now, authorType: 'character', authorCharId: owner.id };
            await DB.saveSocialPost(post);
        }
        if (sections.friendPost) {
            const friend = people.find(x => x.name === sections.friendPost!.speaker) || people[0];
            const post: SocialPost = { ...base, id: `spark-life-${now}-b`, authorName: friend.handle || friend.name, authorAvatar: friend.avatar || '', title: p.activity,
                content: sections.friendPost.text, likes: 5 + Math.floor(Math.random() * 200), timestamp: now + 60_000, authorType: 'stranger' };
            await DB.saveSocialPost(post);
        }
    } catch (e) { console.warn('[life] Spark 发文失败', e); }

    return event;
}

/** 给哔哔、Spark 的提示词：主角最近发生的事。 */
export function lifeEventsFeedPrompt(ownerCharId: string): string {
    const recent = recentLifeEvents(ownerCharId, 5);
    if (!recent.length) return '';
    return '\n最近真实发生过的事（你和熟人可以在动态里聊到、晒照片、互相留言，细节要和这里一致，不要编出矛盾的版本）：'
        + JSON.stringify(recent.map(e => ({ when: `${e.date} ${e.time}`, who: e.participants, what: e.summary || e.activity })));
}
