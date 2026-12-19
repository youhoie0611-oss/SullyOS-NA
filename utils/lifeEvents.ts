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
import { upsertModWorldbook } from './modWorldbookWriter';
import { AFFINITY_SECTION_FORMAT, applyAffinityChanges, parseAffinityChanges, type AffinityChange } from './affinity';
import { applyStateChanges, parseStateChanges, STATE_SECTION_FORMAT, type StateChanges } from './charState';

export { LIFE_EVENTS_ASSET_KEY, loadLifeEvents, getLifeEventsSync, recentLifeEvents, lifeEventsFeedPrompt, type LifeEvent } from './lifeEventsStore';
import { loadLifeEvents, recentLifeEvents, saveLifeEvents, WORLDBOOK_EVENTS, type LifeEvent } from './lifeEventsStore';

// ── 一次请求的输出格式 ──

export const LIFE_EVENT_OUTPUT_FORMAT = (charName: string, friendNames: string[]) => `
### 输出格式（严格按下面各段输出，段名一字不差，每段之间空一行）
=== 剧情 ===
12 到 18 行「一行一拍」：每行以 [一个 emoji] 开头，接一个画面、动作或台词，台词用「」包起来并写清是谁说的。

=== 约好的聊天 ===
这件事发生之前，${charName}和${friendNames.join('、')}在手机上约这件事（或事后聊这件事）的聊天，6 到 12 条，每行「名字: 内容」，名字只能是 ${[charName, ...friendNames].join(' / ')}。

=== ${charName}的发文 ===
${charName}事后在社交平台发的一则动态（1 到 3 句，口语，可带 emoji 和 #标签），只写正文。

=== 朋友的发文 ===
${friendNames[0]}事后发的一则动态，格式「${friendNames[0]}: 正文」。说法可以跟${charName}的不太一样，像真的两个人各发各的。

=== 一句话纪录 ===
用一句话写清楚：什么时候、在哪、跟谁、做了什么、有什么值得记住的小事（给${charName}自己记得用，第三人称）。
${STATE_SECTION_FORMAT}
${AFFINITY_SECTION_FORMAT([charName, ...friendNames])}`;

export interface LifeEventSections {
    lines: TheaterLine[];
    chat: { speaker: string; text: string }[];
    ownerPost: string;
    friendPost?: { speaker: string; text: string };
    summary: string;
    state?: StateChanges;
    affinity?: AffinityChange[];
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
        state: parseStateChanges(find('近况')),
        affinity: parseAffinityChanges(find('关系变化'), [charName, ...friendNames]),
    };
}

/** 角色当地的「日期 + 时刻」换成时间戳（角色设了时区就按角色的，不然按本机）。 */
export function zonedTimeToEpoch(date: string, time: string, timeZone?: string): number {
    const naive = Date.parse(`${date}T${time}:00Z`);
    if (!Number.isFinite(naive)) return NaN;
    if (!timeZone) return Date.parse(`${date}T${time}:00`);
    try {
        const parts = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone, hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' })
            .formatToParts(new Date(naive)).map(x => [x.type, x.value]));
        const asIfUtc = Date.UTC(+parts.year, +parts.month - 1, +parts.day, +parts.hour, +parts.minute);
        return naive - (asIfUtc - naive);
    } catch { return Date.parse(`${date}T${time}:00`); }
}

// ── 分发 ──

export interface LifeEventDeps {
    worldbooks: Worldbook[];
    updateWorldbook: (id: string, updates: Partial<Worldbook>) => Promise<void>;
    addWorldbookMounted: (book: Worldbook, charId: string) => Promise<void>;
    updateCharacter: (id: string, updater: (cur: CharacterProfile) => Partial<CharacterProfile>) => void;
}

const lifelogWorldbookId = (charId: string) => `lifelog-${charId}`;
const friendLifelogWorldbookId = (friendCharId: string, ownerCharId: string) => `lifelog-friend-${friendCharId}-${ownerCharId}`;

/** 升级成正式角色的朋友：他亲身参与过的事，做成他自己的世界书。没有一起做过的事就返回 null。 */
export async function buildFriendLifelogBook(friend: CirclePerson, owner: CharacterProfile, friendCharId: string): Promise<Worldbook | null> {
    const events = (await loadLifeEvents()).filter(e => e.ownerCharId === owner.id && (e.participantIds?.includes(friend.id) || e.participants.includes(friend.name))).slice(-WORLDBOOK_EVENTS);
    if (!events.length) return null;
    const now = Date.now();
    return {
        id: friendLifelogWorldbookId(friendCharId, owner.id),
        title: `和${owner.name}最近一起做过的事`,
        content: `【${friend.name}和${owner.name}最近一起做过的事】这些是${friend.name}亲身经历的（自己当然记得，被问起能对上）：\n`
            + events.map(e => `- ${e.date.slice(5)} ${e.time} ${e.summary || `${e.activity}（和${e.participants.join('、')}）`}`).join('\n'),
        category: `交际圈 · ${friend.name}`, group: SOCIAL_CIRCLE_WORLDBOOK_GROUP, constant: true, createdAt: now, updatedAt: now,
    };
}

async function syncFriendLifelog(friend: CirclePerson, owner: CharacterProfile, deps: LifeEventDeps): Promise<void> {
    if (!friend.promotedCharId) return;
    const book = await buildFriendLifelogBook(friend, owner, friend.promotedCharId);
    if (!book) return;
    void deps;
    await upsertModWorldbook(book, friend.promotedCharId);
}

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
        participants: people.map(x => x.name), participantIds: people.map(x => x.id), summary: sections.summary, createdAt: now,
    };
    const events = await loadLifeEvents();
    await saveLifeEvents([...events, event]);

    // 聊天记忆：世界书「最近的生活」，常驻挂在主角身上
    const wbId = lifelogWorldbookId(owner.id);
    const content = lifelogContent(owner, recentLifeEvents(owner.id));
    await upsertModWorldbook({
        id: wbId, title: `${owner.name}最近的生活`, content, category: `交际圈 · ${owner.name}`,
        group: SOCIAL_CIRCLE_WORLDBOOK_GROUP, constant: true, createdAt: now, updatedAt: now,
    }, owner.id);

    // 近况：新的约定、在忙的事、完成了的
    if (sections.state) { try { await applyStateChanges(owner, sections.state); } catch (e) { console.warn('[life] 近况更新失败', e); } }

    // 好感度：吵架、和好、在一起……
    if (sections.affinity?.length) { try { await applyAffinityChanges(owner, sections.affinity); } catch (e) { console.warn('[life] 好感度更新失败', e); } }

    // 升级成正式角色的朋友也记得这件事
    for (const friend of people) {
        try { await syncFriendLifelog(friend, owner, deps); } catch (e) { console.warn('[life] 朋友记忆同步失败', e); }
    }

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

    // Spark：主角和朋友各一则。发文时间跟着事情发生的时间走（事后一阵子），不是偷看的这一刻。
    const happenedAt = zonedTimeToEpoch(p.date, /^\d{1,2}:\d{2}$/.test(p.time) ? p.time.padStart(5, '0') : '12:00', owner.customTimezoneEnabled ? owner.customTimezone : undefined);
    const postAt = Number.isFinite(happenedAt) ? Math.min(now, happenedAt + 75 * 60_000) : now;
    try {
        const { loadSparkIdentity } = await import('./sparkRefresh');
        const identity = await loadSparkIdentity(p.user);
        const ownerHandle = identity.characterHandles[owner.id]?.[0]?.handle || owner.name;
        const base = { images: [], isCollected: false, isLiked: false, comments: [], tags: [] as string[] };
        if (sections.ownerPost) {
            const post: SocialPost = { ...base, id: `spark-life-${now}-a`, authorName: ownerHandle, authorAvatar: owner.avatar, title: p.activity,
                content: sections.ownerPost, likes: 20 + Math.floor(Math.random() * 300), timestamp: postAt, authorType: 'character', authorCharId: owner.id };
            await DB.saveSocialPost(post);
        }
        if (sections.friendPost) {
            const friend = people.find(x => x.name === sections.friendPost!.speaker) || people[0];
            const post: SocialPost = { ...base, id: `spark-life-${now}-b`, authorName: friend.handle || friend.name, authorAvatar: friend.avatar || '', title: p.activity,
                content: sections.friendPost.text, likes: 5 + Math.floor(Math.random() * 200), timestamp: Math.min(now, postAt + 9 * 60_000),
                ...(friend.promotedCharId ? { authorType: 'character' as const, authorCharId: friend.promotedCharId } : { authorType: 'stranger' as const }) };
            await DB.saveSocialPost(post);
        }
    } catch (e) { console.warn('[life] Spark 发文失败', e); }

    return event;
}

