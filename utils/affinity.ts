// 自用二改：好感度 —— 主角和交际圈的人、交际圈的人彼此之间的感情。原作 SullyOS（qegj567-cloud/SullyOS），非商用。
//
// 数值 -100 ~ 100。每对人有个「本来的样子」（基准）：亲近的人 55，普通熟人 20，两个 NPC 之间 10。
//   - 日常里发生的事会改变它（吵架 → 降，和好 / 在一起 → 升），由那段戏顺手写出「关系变化」
//   - 越接近上下限越难再动（越刷越难涨，也不会一次掉到谷底）
//   - 每天自己往基准慢慢回 8%（吵完架过几天会缓和，热恋期也会回落一点）
// 数值不显示给用户，只在背后起作用。
// 去处：主角身上一本常驻世界书「人际关系」，聊天、主动消息、日常都照着这个演；日常碰到谁也会受影响（闹翻的人比较少碰到）。
import type { CharacterProfile, Worldbook } from '../types';
import { DB } from './db';
import { upsertModWorldbook } from './modWorldbookWriter';
import { circleOf, type CirclePerson } from './socialCircle';

const ASSET_KEY = 'affinity_v1';
export const AFFINITY_MIN = -100;
export const AFFINITY_MAX = 100;
const DAILY_DRIFT = 0.08;
const DAY = 86400_000;

export interface AffinityPair {
    /** 两个人的名字，按字典序 */
    a: string;
    b: string;
    value: number;
    baseline: number;
    updatedAt: number;
    /** 最近一次变化的原因 */
    lastReason?: string;
    /** 最近几次变化的历史（最多 6 条） */
    history?: { delta: number; reason: string; at: number }[];
}
type Store = Record<string, Record<string, AffinityPair>>; // ownerCharId -> pairKey -> pair

let cache: Store | null = null;
const listeners = new Set<() => void>();
export const subscribeAffinity = (l: () => void) => { listeners.add(l); return () => { listeners.delete(l); }; };
const emit = () => listeners.forEach(l => l());

export async function loadAffinity(force = false): Promise<Store> {
    if (cache && !force) return cache;
    try { const raw = await DB.getAsset(ASSET_KEY); cache = raw ? JSON.parse(raw) : {}; } catch { cache = {}; }
    if (!cache || typeof cache !== 'object') cache = {};
    emit();
    return cache!;
}
export const getAffinitySync = (ownerCharId: string): Record<string, AffinityPair> => (cache && cache[ownerCharId]) || {};

export const pairKey = (x: string, y: string) => [x.trim(), y.trim()].sort().join('|');
export const clampAffinity = (v: number) => Math.max(AFFINITY_MIN, Math.min(AFFINITY_MAX, Math.round(v)));

export function baselineFor(owner: Pick<CharacterProfile, 'name'>, x: string, y: string, people: CirclePerson[]): number {
    const other = x === owner.name ? y : y === owner.name ? x : null;
    if (other) return people.find(p => p.name === other)?.closeness === 'close' ? 55 : 20;
    return 10;
}

/** 往基准回落：每过一天回 8%。 */
export function driftPair(p: AffinityPair, now = Date.now()): AffinityPair {
    const days = Math.floor((now - p.updatedAt) / DAY);
    if (days <= 0) return p;
    const keep = Math.pow(1 - DAILY_DRIFT, days);
    return { ...p, value: clampAffinity(p.baseline + (p.value - p.baseline) * keep), updatedAt: p.updatedAt + days * DAY };
}

/** 越接近上下限越难再往那个方向动；单次最多 ±30。 */
export function applyDelta(value: number, delta: number): number {
    const d = Math.max(-30, Math.min(30, delta));
    const room = d > 0 ? (AFFINITY_MAX - value) / (AFFINITY_MAX - AFFINITY_MIN) * 2 : (value - AFFINITY_MIN) / (AFFINITY_MAX - AFFINITY_MIN) * 2;
    return clampAffinity(value + d * Math.max(0.1, Math.min(1, room)));
}

export function affinityLabel(v: number): string {
    if (v >= 80) return '非常亲密';
    if (v >= 55) return '很要好';
    if (v >= 25) return '关系不错';
    if (v >= 0) return '普通';
    if (v >= -30) return '有点僵';
    if (v >= -60) return '关系很差';
    return '闹翻了';
}

/** 读一对人的现状（没有纪录就是基准值）。 */
export function getPair(owner: Pick<CharacterProfile, 'id' | 'name'>, x: string, y: string, people = circleOf(owner.id)): AffinityPair {
    const key = pairKey(x, y);
    const hit = getAffinitySync(owner.id)[key];
    if (hit) return driftPair(hit);
    const [a, b] = key.split('|');
    const baseline = baselineFor(owner, x, y, people);
    return { a, b, value: baseline, baseline, updatedAt: Date.now() };
}

// ── 从「日常」那段戏里来的关系变化 ──

export const AFFINITY_SECTION_FORMAT = (names: string[]) => `
=== 关系变化 ===
这件事有没有让在场的人之间感情变好或变差（吵架、冷战、和好、帮了大忙、表白、在一起、分手……）。每行一条，没有就写「无」：
甲 ~ 乙 | 变化（-30 到 +30 的整数）| 原因
名字只能是：${names.join(' / ')}。小事 ±1~5，明显的事 ±6~15，很大的事（大吵、在一起、分手）±16~30。`;

export interface AffinityChange { x: string; y: string; delta: number; reason: string }

export function parseAffinityChanges(section: string, names: string[]): AffinityChange[] {
    const out: AffinityChange[] = [];
    const known = new Set(names.map(n => n.trim()));
    for (const raw of section.split('\n')) {
        const line = raw.trim().replace(/^[-*•]\s*/, '');
        const m = line.match(/^(.+?)\s*[~～—-]{1,2}\s*(.+?)\s*[|｜]\s*([+＋\-−]?\s*\d+)\s*(?:[|｜]\s*(.*))?$/);
        if (!m) continue;
        const x = m[1].trim(), y = m[2].trim();
        if (!known.has(x) || !known.has(y) || x === y) continue;
        const delta = Number(m[3].replace(/[＋\s]/g, '').replace('−', '-'));
        if (!Number.isFinite(delta) || delta === 0) continue;
        out.push({ x, y, delta, reason: (m[4] || '').trim().slice(0, 60) });
    }
    return out;
}

export async function applyAffinityChanges(owner: Pick<CharacterProfile, 'id' | 'name'>, changes: AffinityChange[], now = Date.now()): Promise<void> {
    if (!changes.length) return;
    const store = await loadAffinity();
    const mine = { ...(store[owner.id] || {}) };
    const people = circleOf(owner.id);
    for (const c of changes) {
        const cur = getPair(owner, c.x, c.y, people);
        // 冷却：同一对人 6 小时内再变化，只算一半（一天里不会因为连看几段戏就大起大落）
        const recent = (cur.history || []).some(h => now - h.at < 6 * 3600_000);
        const value = applyDelta(cur.value, recent ? Math.trunc(c.delta / 2) : c.delta);
        mine[pairKey(c.x, c.y)] = { ...cur, value, updatedAt: now, lastReason: c.reason || cur.lastReason,
            history: [...(cur.history || []), { delta: value - cur.value, reason: c.reason, at: now }].slice(-6) };
    }
    cache = { ...store, [owner.id]: mine };
    await DB.saveAsset(ASSET_KEY, JSON.stringify(cache));
    emit();
    await syncAffinityWorldbook(owner);
}

/** 手动调整（交际圈页上拖动）。 */
export async function setAffinityValue(owner: Pick<CharacterProfile, 'id' | 'name'>, x: string, y: string, value: number): Promise<void> {
    const store = await loadAffinity();
    const cur = getPair(owner, x, y);
    cache = { ...store, [owner.id]: { ...(store[owner.id] || {}), [pairKey(x, y)]: { ...cur, value: clampAffinity(value), updatedAt: Date.now(), lastReason: '手动调整' } } };
    await DB.saveAsset(ASSET_KEY, JSON.stringify(cache));
    emit();
    await syncAffinityWorldbook(owner);
}

/** 所有有纪录、而且跟基准差得够多的关系（给模型看）。 */
export function notableAffinities(owner: Pick<CharacterProfile, 'id' | 'name'>): AffinityPair[] {
    return Object.values(getAffinitySync(owner.id)).map(p => driftPair(p)).filter(p => Math.abs(p.value - p.baseline) >= 5 || p.value < 0);
}

export function affinityText(owner: Pick<CharacterProfile, 'id' | 'name'>, onlyNames?: string[]): string {
    let pairs = notableAffinities(owner);
    if (onlyNames) { const s = new Set(onlyNames); pairs = pairs.filter(p => s.has(p.a) && s.has(p.b)); }
    if (!pairs.length) return '';
    return `【${owner.name}身边的人际关系现况】（会照这个相处：关系好就亲昵、会帮忙；关系僵就尴尬、少联络、提到对方会有情绪；闹翻了可能不想见面。关系会随着时间和事情慢慢变化）\n`
        + pairs.map(p => `- ${p.a} 和 ${p.b}：${affinityLabel(p.value)}（${p.value}）${p.lastReason ? `，最近因为：${p.lastReason}` : ''}`).join('\n');
}

async function syncAffinityWorldbook(owner: Pick<CharacterProfile, 'id' | 'name'>): Promise<void> {
    const now = Date.now();
    const book: Worldbook = { id: `affinity-${owner.id}`, title: `${owner.name}的人际关系`, content: affinityText(owner) || `【${owner.name}身边的人际关系现况】大家关系都和平常一样。`,
        category: `交际圈 · ${owner.name}`, group: '交际圈', constant: true, createdAt: now, updatedAt: now };
    try { await upsertModWorldbook(book, owner.id); } catch (e) { console.warn('[好感度] 世界书同步失败', e); }
}

/** 碰面的机率权重：闹翻的人很少碰到，很要好的常碰到。 */
export function encounterWeight(owner: Pick<CharacterProfile, 'id' | 'name'>, person: CirclePerson): number {
    const v = getPair(owner, owner.name, person.name).value;
    return v < -60 ? 0.15 : v < -30 ? 0.4 : v < 0 ? 0.7 : v >= 55 ? 1.4 : 1;
}
