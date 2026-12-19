// 自用二改：「让TA转达」。原作 SullyOS（qegj567-cloud/SullyOS），非商用。
//
// 用户和主角的朋友（升级成正式角色的交际圈成员）私聊后，可以按右上角让这位朋友考虑要不要把这段聊天告诉主角。
// 朋友会按聊天内容和自己跟主角的关系自己决定：有的会说、有的觉得不该说、有的只挑一部分讲。
// 决定说的话，写进主角身上一条常驻世界书「朋友转达的话」，主角之后聊天、主动消息时都会知道。

import type { CharacterProfile, Message, PhoneContact, PhoneEvidence, UserProfile, Worldbook } from '../types';
import { parseTranscript, serializeTurns, upsertContact } from './relationshipChat';
import { DB } from './db';
import { safeResponseJson } from './safeApi';
import { getSocialCircle, type CirclePerson } from './socialCircle';
import { upsertModWorldbook } from './modWorldbookWriter';
import { affinityLabel, getPair, loadAffinity } from './affinity';

const ASSET_KEY = 'friend_relay_v1';
const KEEP = 8;

export interface RelayRecord {
    id: string;
    ownerCharId: string;
    friendCharId: string;
    friendName: string;
    /** 朋友转告主角的话（朋友自己的口吻） */
    message: string;
    at: number;
}

export interface RelayDecision {
    relay: boolean;
    message: string;
    reason: string;
}

/** 这个角色是不是某位主角交际圈里升级来的朋友，是的话找出档案。 */
export function relayCirclePerson(charId: string): CirclePerson | undefined {
    return getSocialCircle().find(p => p.promotedCharId === charId);
}

export function parseRelayDecision(raw: string): RelayDecision | null {
    const m = raw.replace(/```(?:json)?/g, '').match(/\{[\s\S]*\}/);
    if (!m) return null;
    try {
        const j = JSON.parse(m[0]);
        const relay = j.relay === true || j.relay === 'true';
        return { relay, message: String(j.message || '').trim(), reason: String(j.reason || '').trim() };
    } catch { return null; }
}

async function loadAll(): Promise<RelayRecord[]> {
    try { const raw = await DB.getAsset(ASSET_KEY); return raw ? JSON.parse(String(raw)) : []; } catch { return []; }
}

export function relayWorldbookText(ownerName: string, records: RelayRecord[]): string {
    return `【朋友转达给${ownerName}的话】下面是${ownerName}的朋友在跟用户私聊后，转告给${ownerName}的内容（${ownerName}已经知道了，可以在合适的时候自然提起，或者因此有情绪，但不用每次都提）：\n`
        + records.map(r => `- ${new Date(r.at).toLocaleDateString('zh-CN')} ${r.friendName}说：${r.message}`).join('\n');
}

/** 这位朋友上一次转达的时间；之后只看新的聊天，不会把同一段话转两次。 */
export async function lastRelayAt(friendCharId: string): Promise<number> {
    return Math.max(0, ...(await loadAll()).filter(r => r.friendCharId === friendCharId).map(r => r.at));
}

/** 主角的手机里也留下这条：朋友传来的消息（查手机看得到）。 */
export function relayPhonePatch(cur: CharacterProfile, person: CirclePerson, message: string, now = Date.now()): Partial<CharacterProfile> {
    const ps = cur.phoneState || { records: [] };
    const contacts: PhoneContact[] = upsertContact(ps.contacts || [], { name: person.name, identity: person.relation || undefined, avatar: person.avatar, kind: 'npc', lastInteraction: now });
    const contact = contacts.find(c => c.name === person.name)!;
    const turns = [{ isMe: false, text: message }];
    const records = ps.records || [];
    const existing = records.find(r => r.type === 'chat' && r.contactId === contact.id);
    const next: PhoneEvidence[] = existing
        ? records.map(r => r === existing ? { ...r, detail: serializeTurns([...parseTranscript(r.detail), ...turns]), timestamp: now } : r)
        : [...records, { id: `rec-${now}-${Math.random().toString(36).slice(2, 7)}`, type: 'chat', title: person.name, detail: serializeTurns(turns), timestamp: now, contactId: contact.id }];
    return { phoneState: { ...ps, contacts, records: next } };
}

export async function saveRelay(owner: Pick<CharacterProfile, 'id' | 'name'>, rec: RelayRecord): Promise<void> {
    const all = [...await loadAll(), rec];
    const mine = all.filter(r => r.ownerCharId === owner.id).slice(-KEEP);
    const rest = all.filter(r => r.ownerCharId !== owner.id);
    await DB.saveAsset(ASSET_KEY, JSON.stringify([...rest, ...mine]));
    const now = Date.now();
    const book: Worldbook = { id: `relay-${owner.id}`, title: `朋友转达给${owner.name}的话`, content: relayWorldbookText(owner.name, mine), category: `转达 · ${owner.name}`, group: '交际圈', constant: true, createdAt: now, updatedAt: now };
    await upsertModWorldbook(book, owner.id);
}

export interface RelayParams {
    friend: CharacterProfile;
    owner: CharacterProfile;
    person: CirclePerson;
    user: UserProfile;
    history: Message[];
    /** 只看这个时间之后的聊天（上次转达之后） */
    since?: number;
    api: { baseUrl: string; apiKey: string; model: string };
}

export async function decideRelay(p: RelayParams): Promise<RelayDecision> {
    const transcript = p.history
        .filter(m => m.type === 'text' && (m.role === 'user' || m.role === 'assistant') && (!p.since || (m.timestamp || 0) > p.since))
        .slice(-20)
        .map(m => `${m.role === 'user' ? p.user.name : p.friend.name}: ${String(m.content).slice(0, 300)}`)
        .join('\n');
    await loadAffinity();
    const bond = getPair(p.owner, p.owner.name, p.person.name);
    const persona = [p.friend.description, p.person.personality && `性格：${p.person.personality}`, p.person.relationToUser && `跟${p.user.name}的关系：${p.person.relationToUser}`]
        .filter(Boolean).join('\n').slice(0, 800);
    const prompt = `你是「${p.friend.name}」，是「${p.owner.name}」的${p.person.relation || '朋友'}${p.person.closeness === 'close' ? '（很亲近）' : ''}。
${persona}

你和${p.owner.name}现在的关系：${affinityLabel(bond.value)}（${bond.value}，-100~100）${bond.lastReason ? `，最近因为：${bond.lastReason}` : ''}。关系越好越愿意分享，关系僵的话可能懒得说、或者说的时候带点情绪。
${p.person.secret ? `你自己的秘密：${p.person.secret}（不会随便转告，除非你很信任${p.owner.name}）。
` : ''}
你刚刚和「${p.user.name}」私聊（${p.user.name}是${p.owner.name}在网上谈恋爱的对象）。下面是你们最近的聊天：
"""
${transcript || '（还没聊什么）'}
"""

现在想一想：以你的性格、你和${p.owner.name}的关系、这段聊天的内容，你会不会把这段聊天（或其中一部分）告诉${p.owner.name}？
- 真实的人会自己判断：好事、重要的事、${p.owner.name}应该知道的事可能会说；${p.user.name}明确叫你别说、说了会伤人、或者只是闲聊没什么好说的，可能就不说；也可能只挑一部分讲、或者用自己的理解转述。
- 如果要说，写出你会发给${p.owner.name}的那句话，用你自己平时跟${p.owner.name}说话的口吻，口语、简短，1~3 句。

只输出 JSON：{"relay": true 或 false, "message": "要说的话（不说就留空）", "reason": "一句话说明你为什么这么决定"}`;
    const res = await fetch(`${p.api.baseUrl.replace(/\/+$/, '')}/chat/completions`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${p.api.apiKey}` },
        body: JSON.stringify({ model: p.api.model, messages: [{ role: 'system', content: prompt }, { role: 'user', content: '请决定。' }], temperature: 0.8 }),
        __sullyMeta: { appId: 'chat', appName: '聊天', charId: p.friend.id, charName: p.friend.name, purpose: '让TA转达' },
    } as RequestInit);
    if (!res.ok) throw new Error(`LLM ${res.status}`);
    const data = await safeResponseJson(res);
    const d = parseRelayDecision(String(data?.choices?.[0]?.message?.content || ''));
    if (!d) throw new Error('没看懂模型的回答');
    if (d.relay && !d.message) d.relay = false;
    return d;
}
