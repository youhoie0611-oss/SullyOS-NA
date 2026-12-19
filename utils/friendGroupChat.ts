// 自用二改：查手机 ·「朋友们的群」。原作 SullyOS（qegj567-cloud/SullyOS），非商用。
//
// 机主（被查手机的角色）和朋友们的群聊，用户不在群里，只能偷看。
// 成员可以是神经链接里的真实角色（带上 TA 的人设），也可以是只有名字的虚构朋友。
// 一次请求由机主视角写出接下来的一段群聊，按「名字: 内容」逐行输出，本机校验说话人。
// 群存在机主的 phoneState.friendGroups 里，随角色一起备份。不镜像到成员的手机、不写成员记忆。

import type { CharacterProfile, FriendGroup, FriendGroupLine, UserProfile } from '../types';
import { ContextBuilder } from './context';
import { safeResponseJson } from './safeApi';
import { circleOf } from './socialCircle';

export interface FriendGroupApi {
    baseUrl: string;
    apiKey: string;
    model: string;
}

/** 一个群最多记多少行，再多就只留最近的（太长会把页面和请求都撑爆）。 */
export const FRIEND_GROUP_MAX_LINES = 400;
/** 每次请求带给模型的最近群聊行数。 */
const CONTEXT_LINES = 60;

export interface FriendGroupMember {
    name: string;
    /** 真实角色的人设摘要；虚构朋友为空 */
    persona?: string;
    isHost: boolean;
}

/** 群成员名单：机主 + 真实角色 + 虚构朋友，名字去重。 */
export function friendGroupMembers(
    group: FriendGroup,
    host: CharacterProfile,
    characters: CharacterProfile[],
): FriendGroupMember[] {
    const out: FriendGroupMember[] = [{ name: host.name, isHost: true }];
    const seen = new Set([host.name.trim()]);
    for (const id of group.memberCharIds) {
        const c = characters.find(ch => ch.id === id);
        if (!c || c.id === host.id || seen.has(c.name.trim())) continue;
        seen.add(c.name.trim());
        const persona = [c.description, c.systemPrompt].filter(Boolean).join('\n').replace(/\s+/g, ' ').trim().slice(0, 400);
        out.push({ name: c.name, persona: persona || undefined, isHost: false });
    }
    // 只写了名字的朋友：交际圈里有这个人就带上档案
    const circle = circleOf(host.id);
    for (const raw of group.extraMembers) {
        const n = raw.trim();
        if (!n || seen.has(n)) continue;
        seen.add(n);
        const p = circle.find(x => x.name.trim() === n);
        const persona = p ? [p.relation && `${host.name}的${p.relation}`, p.brief, p.personality && `性格：${p.personality}`, p.speakingStyle && `说话方式：${p.speakingStyle}`]
            .filter(Boolean).join('；').slice(0, 400) : '';
        out.push({ name: n, persona: persona || undefined, isHost: false });
    }
    return out;
}

/** 把模型输出解析成群聊行，只认成员名字开头的行；无前缀的行接在上一位说话人后面。 */
export function parseFriendGroupReply(raw: string, memberNames: string[]): FriendGroupLine[] {
    const names = [...memberNames].sort((a, b) => b.length - a.length);
    const lines: FriendGroupLine[] = [];
    let last: string | undefined;
    for (const rawLine of raw.replace(/```/g, '').split('\n')) {
        const line = rawLine.trim();
        if (!line) continue;
        const hit = names.find(n => {
            const rest = line.slice(n.length);
            return line.startsWith(n) && /^\s*[:：]/.test(rest);
        });
        if (hit) {
            const text = line.slice(hit.length).replace(/^\s*[:：]\s*/, '').trim();
            last = hit;
            if (text) lines.push({ speaker: hit, text });
        } else if (last && !/^[^:：\s]{1,12}\s*[:：]/.test(line)) {
            // 续行（连发的第二句）；像「某某:」但不是成员的行丢掉，免得模型编出群外的人
            lines.push({ speaker: last, text: line });
        }
    }
    return lines;
}

export function transcriptText(lines: FriendGroupLine[]): string {
    return lines.map(l => `${l.speaker}: ${l.text}`).join('\n');
}

export async function runFriendGroupChat(p: {
    host: CharacterProfile;
    user: UserProfile;
    characters: CharacterProfile[];
    group: FriendGroup;
    api: FriendGroupApi;
    /** 这次大约写多少条 */
    targetLines?: number;
}): Promise<FriendGroupLine[]> {
    const members = friendGroupMembers(p.group, p.host, p.characters);
    if (members.length < 2) throw new Error('群里至少要有一位朋友');
    const target = Math.max(6, Math.min(30, p.targetLines ?? 14));
    const recent = p.group.lines.slice(-CONTEXT_LINES);

    const roster = members.map(m => m.isHost
        ? `- ${m.name}（就是你自己）`
        : m.persona ? `- ${m.name}：${m.persona}` : `- ${m.name}（你的朋友，性格和说话方式按你对 TA 的了解自然脑补，前后保持一致）`,
    ).join('\n');

    const prompt = `

### [查手机 · 你和朋友们的群聊]
你是「${p.host.name}」。这是你和朋友们的群「${p.group.name}」，用户「${p.user.name}」**不在这个群里**，看不到这里的聊天。
群成员：
${roster}
${p.group.note ? `\n群的背景（必须遵守）：${p.group.note}\n` : ''}
要求：
- 写出这个群里接下来自然发生的一段聊天，大约 ${target} 条消息。每个人都保持自己的性格和说话习惯，像真实的朋友群一样：有人刷屏、有人潜水、有人接梗、话题会跳。
- 聊的内容贴合你们最近的生活和当前的时间、季节；可以聊到「${p.user.name}」，但要符合你们的关系，不要每句都绕着 TA。
- 「${p.user.name}」不在群里，不会回话，不要替 TA 说话。
- 只能用上面名单里的名字发言，不要出现名单外的人发言。
${recent.length ? `\n群里最近的聊天：\n"""\n${transcriptText(recent)}\n"""\n请紧接着往下写，不要重复已有内容。` : '\n这是这次偷看的开头，直接从一段正在进行的聊天写起。'}

格式（严格遵守）：每一行都是「名字: 内容」，名字必须和名单里的一字不差。一条消息一行，只输出聊天行，不要旁白、不要解释。`;

    const messages = await ContextBuilder.buildCharacterRequest(
        { char: { ...p.host, memoryPalaceInjection: '' }, user: p.user, scene: 'group.charPrivate' },
        [{ role: 'system', content: prompt }, { role: 'user', content: '请按上述要求继续。' }],
    );
    const res = await fetch(`${p.api.baseUrl.replace(/\/+$/, '')}/chat/completions`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${p.api.apiKey}` },
        body: JSON.stringify({ model: p.api.model, messages, temperature: 0.9 }),
        __sullyMeta: { appId: 'checkphone', appName: '查手机', charId: p.host.id, charName: p.host.name, purpose: '朋友群聊' },
    } as RequestInit);
    if (!res.ok) throw new Error(`LLM ${res.status}`);
    const data = await safeResponseJson(res);
    const raw = String(data?.choices?.[0]?.message?.content || '');
    return parseFriendGroupReply(raw, members.map(m => m.name));
}

/** 把新生成的行接到群里，超出上限只留最近的。 */
export function appendFriendGroupLines(group: FriendGroup, lines: FriendGroupLine[], now = Date.now()): FriendGroup {
    const all = [...group.lines, ...lines];
    return { ...group, lines: all.slice(-FRIEND_GROUP_MAX_LINES), updatedAt: now };
}
