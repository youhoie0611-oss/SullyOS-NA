// 自用二改：交际圈档案库。原作 SullyOS（qegj567-cloud/SullyOS），非商用。
//
// 主角（神经链接里的角色）身边的朋友、同学、家人……不是正式角色，不占神经链接的位置。
// 每个人一份档案，存在 assets 表的 `social_circle_v1`（随整份备份走）。
// 另外每个人同步成一条世界书，挂在主角身上：私聊、哔哔、Spark、群聊、查手机等所有走世界书的地方都自动认得这些人。
//   - 亲近的人：常驻（每次都带上），可以填更多细节
//   - 普通的人：关键词触发（聊到名字或网名时才带上），省 token
// 想跟某个人直接聊天（例如后来跟主角的好兄弟在一起了），可以「升级成正式角色」。

import type { CharacterProfile, Worldbook } from '../types';
import { DB } from './db';

export const SOCIAL_CIRCLE_ASSET_KEY = 'social_circle_v1';
export const SOCIAL_CIRCLE_WORLDBOOK_GROUP = '交际圈';

export type CircleCloseness = 'close' | 'normal';

export interface CirclePerson {
    id: string;
    /** 属于哪位主角的交际圈 */
    ownerCharId: string;
    name: string;
    avatar?: string;
    /** 跟主角的关系，例如「好兄弟」「大学同学」「妹妹」 */
    relation: string;
    closeness: CircleCloseness;
    /** 一句话介绍 */
    brief: string;
    /** 哔哔 / Spark 上的网名 */
    handle?: string;
    // ── 亲近的人才显示、才写进世界书的细节 ──
    personality?: string;
    speakingStyle?: string;
    appearance?: string;
    background?: string;
    /** 跟用户的关系，例如「暗恋你」「后来成了你的男朋友」 */
    relationToUser?: string;
    notes?: string;
    /** 自用二改：秘密。只有很信任的人才知道，不会出现在动态、公开场合 */
    secret?: string;
    /** 升级成正式角色后，那个角色的 id */
    promotedCharId?: string;
    /** 自用二改：加好友（升级）的时间，好友页「我发出的申请」用 */
    promotedAt?: number;
    /** 自用二改：在好友页按了「不加」，不再出现在可添加列表 */
    dismissed?: boolean;
    createdAt: number;
    updatedAt: number;
}

interface CircleStore {
    version: 1;
    people: CirclePerson[];
}

// ── 内存缓存：哔哔、Spark 拼提示词时同步读取 ──
let cache: CirclePerson[] = [];
let loaded = false;
let loading: Promise<CirclePerson[]> | null = null;
const listeners = new Set<() => void>();

export const getSocialCircle = (): CirclePerson[] => cache;
export const subscribeSocialCircle = (fn: () => void) => { listeners.add(fn); return () => { listeners.delete(fn); }; };
const emit = () => listeners.forEach(fn => fn());

export const parseSocialCircle = (raw: string | null): CirclePerson[] => {
    if (!raw) return [];
    try {
        const data = JSON.parse(raw) as Partial<CircleStore>;
        return Array.isArray(data?.people)
            ? data.people.filter(p => p && typeof p.id === 'string' && typeof p.name === 'string' && typeof p.ownerCharId === 'string')
            : [];
    } catch {
        return [];
    }
};

export const loadSocialCircle = async (force = false): Promise<CirclePerson[]> => {
    if (loaded && !force) return cache;
    if (loading && !force) return loading;
    loading = (async () => {
        try {
            cache = parseSocialCircle(await DB.getAsset(SOCIAL_CIRCLE_ASSET_KEY));
        } catch {
            cache = [];
        }
        loaded = true;
        loading = null;
        emit();
        return cache;
    })();
    return loading;
};

export const saveSocialCircle = async (people: CirclePerson[]): Promise<void> => {
    cache = people;
    loaded = true;
    emit();
    await DB.saveAsset(SOCIAL_CIRCLE_ASSET_KEY, JSON.stringify({ version: 1, people } satisfies CircleStore));
};

export const circleOf = (ownerCharId: string, people: CirclePerson[] = cache): CirclePerson[] =>
    people.filter(p => p.ownerCharId === ownerCharId);

// ── 世界书 ──

export const circleWorldbookId = (personId: string) => `circle-${personId}`;

const line = (label: string, value?: string) => value && value.trim() ? `${label}：${value.trim()}\n` : '';

export function circlePersonContent(p: CirclePerson, ownerName: string, userName: string): string {
    const head = `【${ownerName}的交际圈 · ${p.name}】${p.name}是${ownerName}的${p.relation.trim() || '朋友'}${p.closeness === 'close' ? '，两人很亲近' : ''}。\n`;
    const body = [
        p.brief.trim() ? `${p.brief.trim()}\n` : '',
        line('网名（哔哔 / Spark）', p.handle),
        ...(p.closeness === 'close' ? [
            line('性格', p.personality),
            line('说话方式', p.speakingStyle),
            line('外貌', p.appearance),
            line('背景', p.background),
            line(`和${userName}的关系`, p.relationToUser),
            line('补充', p.notes),
        ] : [line(`和${userName}的关系`, p.relationToUser)]),
        p.secret?.trim() ? `【${p.name}的秘密】${p.secret.trim()}（这是秘密：${p.name}只会告诉很信任、关系非常好的人；不会在动态、群聊、公开场合提起，别人问起会搪塞。${ownerName}${p.closeness === 'close' ? '知道这件事' : '不一定知道这件事，除非两人关系变得非常好'}。）\n` : '',
    ].join('');
    const tail = `${p.name}有自己的生活和社交帐号，会出现在${ownerName}的日常、朋友群和社交动态里；${p.name}不是用户本人。`;
    return (head + body + tail).trim();
}

export function circleWorldbook(p: CirclePerson, ownerName: string, userName: string, prev?: Worldbook): Worldbook {
    const now = Date.now();
    const keys = [p.name, p.handle].map(s => (s || '').trim()).filter(Boolean);
    return {
        ...(prev || {}),
        id: circleWorldbookId(p.id),
        title: p.name,
        content: circlePersonContent(p, ownerName, userName),
        category: `交际圈 · ${ownerName}`,
        group: SOCIAL_CIRCLE_WORLDBOOK_GROUP,
        constant: p.closeness === 'close',
        key: keys,
        createdAt: prev?.createdAt ?? now,
        updatedAt: now,
    };
}

// ── 给哔哔、Spark 的提示词片段 ──

const publicLine = (p: CirclePerson) => ({ name: p.name, handle: p.handle || undefined, relation: p.relation || undefined, brief: p.brief.slice(0, 80) || undefined });

/** 哔哔：某位角色的交际圈名单。没有就返回空字符串。 */
export function circleFeedPrompt(ownerCharId: string): string {
    const people = circleOf(ownerCharId).filter(p => !p.promotedCharId).slice(0, 20);
    if (!people.length) return '';
    return '\n你的交际圈（真实存在的熟人，不是随机路人。相关路人优先由这些人本人以自己的网名发帖或评论，名字、网名、关系照用，不改设定；他们和你的私事不在公开场合乱说）：'
        + JSON.stringify(people.map(publicLine));
}

/** Spark：几位被选中角色的交际圈合起来。 */
export function circleSparkPrompt(ownerCharIds: string[], characters: CharacterProfile[]): string {
    const groups = ownerCharIds.map(id => {
        const owner = characters.find(c => c.id === id);
        const people = circleOf(id).filter(p => !p.promotedCharId).slice(0, 12);
        return owner && people.length ? { owner: owner.name, people: people.map(publicLine) } : null;
    }).filter(Boolean);
    if (!groups.length) return '';
    return `\n\n### 👥 角色的交际圈（熟人）
下面这些人是角色身边真实存在的朋友、同学、家人。路人帖里约有一半改由他们本人发：authorName 用他们的网名（没有网名就用名字），isCharacter=false，charId=null。内容符合各自身份和与角色的关系，可以提到角色，但不泄露私事。
${JSON.stringify(groups)}`;
}

/** 日程：主角今天的生活里会碰到交际圈的人（自用二改：主角有自己的生活）。 */
export function circleSchedulePrompt(ownerCharId: string): string {
    const people = circleOf(ownerCharId).slice(0, 15);
    if (!people.length) return '';
    return `\n**${'ta'} 身边的交际圈**（真实存在的熟人，按关系和亲近程度自然出现在今天的安排里，例如一起上课、约饭、打工时碰到、在群里约出去；不是每个时段都要有人，1～3 个时段跟他们有交集就好，description 里写清楚跟谁）：\n`
        + people.map(p => `- ${p.name}（${p.relation || '朋友'}${p.closeness === 'close' ? '，很亲近' : ''}）${p.brief ? `：${p.brief.slice(0, 60)}` : ''}`).join('\n') + '\n';
}

/** 从交际圈里挑这个时段可能遇到的人：日程描述里点名的优先，其余按亲近程度随机。 */
export function pickCircleEncounter(ownerCharId: string, slotText: string, random = Math.random, weight: (p: CirclePerson) => number = () => 1): CirclePerson[] {
    const people = circleOf(ownerCharId);
    if (!people.length) return [];
    const named = people.filter(p => slotText.includes(p.name) || (p.handle && slotText.includes(p.handle)));
    if (named.length) return named.slice(0, 3);
    // 睡觉、洗澡、独处休息的时段不会凭空碰到人
    if (/睡|入眠|就寝|午休|洗澡|沐浴|发呆|独处|一个人/.test(slotText)) return [];
    if (random() > 0.6) return [];
    const weighted = people.map(p => ({ p, w: (p.closeness === 'close' ? 3 : 1) * Math.max(0, weight(p)) })).filter(x => x.w > 0);
    const total = weighted.reduce((n, x) => n + x.w, 0);
    let r = random() * total;
    for (const x of weighted) { r -= x.w; if (r <= 0) return [x.p]; }
    return weighted.length ? [weighted[weighted.length - 1].p] : [];
}
