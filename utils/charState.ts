// 自用二改：角色近况 —— 还悬着的约定、最近在忙的事、身体状态。原作 SullyOS（qegj567-cloud/SullyOS），非商用。
//
// 来源：
//   - 「日常」里碰到朋友那段戏，会顺手写出近况变化（约好下次做什么、在忙什么、哪件事办完了）
//   - 日程：凌晨还没睡的安排算熬夜，连着几天熬夜状态就会变累
// 去处：
//   - 世界书「近况」常驻挂在角色身上 → 私聊、主动消息、哔哔都看得到，也会照状态说话（累的时候回得短、回得慢）
//   - 日程生成时参考（约好的事会排进去，在忙的事会占时间）
//   - 「日常」页上可以看、可以划掉
import type { CharacterProfile, DailySchedule, Worldbook } from '../types';
import { DB } from './db';
import { upsertModWorldbook } from './modWorldbookWriter';

const ASSET_KEY = 'char_state_v1';

export interface CharPromise { id: string; text: string; with?: string; createdAt: number; done?: boolean }
export interface CharBusy { id: string; text: string; createdAt: number; done?: boolean }
export interface CharCondition {
    /** 最近连续熬夜的天数 */
    lateNights: number;
    /** 最近一次看过的日程日期，避免同一天重复算 */
    lastScheduleDate?: string;
    note?: string;
    updatedAt: number;
}
export interface CharState { charId: string; promises: CharPromise[]; busy: CharBusy[]; condition: CharCondition }

type Store = Record<string, CharState>;
let cache: Store | null = null;
const listeners = new Set<() => void>();
const emit = () => listeners.forEach(l => l());
export const subscribeCharState = (l: () => void) => { listeners.add(l); return () => { listeners.delete(l); }; };

export async function loadCharStates(force = false): Promise<Store> {
    if (cache && !force) return cache;
    try { const raw = await DB.getAsset(ASSET_KEY); cache = raw ? JSON.parse(raw) : {}; } catch { cache = {}; }
    if (!cache || typeof cache !== 'object') cache = {};
    emit();
    return cache!;
}
export const getCharStateSync = (charId: string): CharState => (cache && cache[charId]) || emptyState(charId);
const emptyState = (charId: string): CharState => ({ charId, promises: [], busy: [], condition: { lateNights: 0, updatedAt: 0 } });

async function save(state: CharState, char?: Pick<CharacterProfile, 'id' | 'name'>): Promise<void> {
    const store = await loadCharStates();
    // 只留最近的，免得越积越多
    // 约定放两周、在忙放一周还没划掉就当自然过去了（不然很久以前的约定会一直「悬着」）
    const age = (t: number) => Date.now() - t;
    state.promises = state.promises.filter(p => p.done ? age(p.createdAt) < 3 * 86400_000 : age(p.createdAt) < 14 * 86400_000).slice(-12);
    state.busy = state.busy.filter(b => b.done ? age(b.createdAt) < 2 * 86400_000 : age(b.createdAt) < 7 * 86400_000).slice(-8);
    cache = { ...store, [state.charId]: state };
    await DB.saveAsset(ASSET_KEY, JSON.stringify(cache));
    emit();
    if (char) await syncWorldbook(char, state);
}

// ── 状态 ──

export type Energy = 'fine' | 'tired' | 'exhausted';
export const energyOf = (s: CharState): Energy => s.condition.lateNights >= 3 ? 'exhausted' : s.condition.lateNights >= 1 ? 'tired' : 'fine';
export const ENERGY_LABEL: Record<Energy, string> = { fine: '状态正常', tired: '有点累（最近熬夜）', exhausted: '很累（连着几天熬夜）' };

/** 看今天的日程：凌晨 0~5 点还在做事（不是睡觉）就算熬夜一天，连续累加；正常睡觉就慢慢恢复。 */
export function stayedUpLate(schedule: DailySchedule): boolean {
    return schedule.slots.some(slot => {
        const h = Number(slot.startTime?.split(':')[0]);
        if (!Number.isFinite(h) || h > 4) return false;
        const text = `${slot.activity || ''}${slot.description || ''}`;
        return !/睡|入眠|梦|休息|躺下|就寝/.test(text) || /熬夜|通宵|赶|没睡|失眠/.test(text);
    });
}

export async function noteScheduleForState(char: Pick<CharacterProfile, 'id' | 'name'>, schedule: DailySchedule): Promise<void> {
    await loadCharStates();
    const state = structuredClone(getCharStateSync(char.id));
    if (state.condition.lastScheduleDate === schedule.date) return;
    const late = stayedUpLate(schedule);
    // 中间隔了几天没排日程，也当那几天正常睡了，慢慢恢复
    const prev = state.condition.lastScheduleDate ? Date.parse(state.condition.lastScheduleDate) : NaN;
    const gap = Number.isFinite(prev) ? Math.max(0, Math.round((Date.parse(schedule.date) - prev) / 86400_000) - 1) : 0;
    const base = Math.max(0, state.condition.lateNights - gap);
    state.condition = {
        lateNights: late ? Math.min(5, base + 1) : Math.max(0, base - 1),
        lastScheduleDate: schedule.date,
        note: late ? '昨晚又熬夜了' : state.condition.note,
        updatedAt: Date.now(),
    };
    await save(state, char);
}

// ── 从「日常」那段戏里来的近况变化 ──

export const STATE_SECTION_FORMAT = `
=== 近况变化 ===
这件事之后，角色身上有没有新的「还悬着的约定」或「最近在忙的事」，或者之前的约定 / 忙的事完成了。每行一条，没有就写「无」：
约定: 和谁 | 约了什么（例如：敏俊 | 周六一起去看球）
在忙: 在忙什么（例如：期末报告，这周都要赶）
完成: 哪个约定或忙的事做完了（写原来的说法）`;

export interface StateChanges { promises: { with?: string; text: string }[]; busy: string[]; done: string[] }

export function parseStateChanges(section: string): StateChanges {
    const out: StateChanges = { promises: [], busy: [], done: [] };
    for (const raw of section.split('\n')) {
        const line = raw.trim().replace(/^[-*•]\s*/, '');
        const m = line.match(/^(约定|在忙|完成)\s*[:：]\s*(.+)$/);
        if (!m || /^无$/.test(m[2].trim())) continue;
        const value = m[2].trim();
        if (m[1] === '约定') {
            const [a, b] = value.split(/\s*[|｜]\s*/);
            out.promises.push(b ? { with: a, text: b } : { text: a });
        } else if (m[1] === '在忙') out.busy.push(value);
        else out.done.push(value);
    }
    return out;
}

const similar = (a: string, b: string) => {
    const x = a.replace(/\s/g, ''), y = b.replace(/\s/g, '');
    return !!x && !!y && (x.includes(y) || y.includes(x));
};

export async function applyStateChanges(char: Pick<CharacterProfile, 'id' | 'name'>, changes: StateChanges): Promise<void> {
    if (!changes.promises.length && !changes.busy.length && !changes.done.length) return;
    await loadCharStates();
    const state = structuredClone(getCharStateSync(char.id));
    const now = Date.now();
    for (const d of changes.done) {
        state.promises.forEach(p => { if (!p.done && similar(p.text, d)) p.done = true; });
        state.busy.forEach(b => { if (!b.done && similar(b.text, d)) b.done = true; });
    }
    for (const p of changes.promises) if (!state.promises.some(x => !x.done && similar(x.text, p.text)))
        state.promises.push({ id: `pr-${now}-${Math.random().toString(36).slice(2, 6)}`, text: p.text, with: p.with, createdAt: now });
    for (const b of changes.busy) if (!state.busy.some(x => !x.done && similar(x.text, b)))
        state.busy.push({ id: `bz-${now}-${Math.random().toString(36).slice(2, 6)}`, text: b, createdAt: now });
    await save(state, char);
}

/** 在「日常」页手动划掉 / 删掉。 */
export async function markStateItemDone(char: Pick<CharacterProfile, 'id' | 'name'>, kind: 'promise' | 'busy', id: string): Promise<void> {
    await loadCharStates();
    const state = structuredClone(getCharStateSync(char.id));
    if (kind === 'promise') state.promises = state.promises.map(p => p.id === id ? { ...p, done: true } : p);
    else state.busy = state.busy.map(b => b.id === id ? { ...b, done: true } : b);
    await save(state, char);
}

// ── 给模型看的文字 ──

export function charStateText(char: Pick<CharacterProfile, 'name'>, s: CharState): string {
    const open = s.promises.filter(p => !p.done);
    const busy = s.busy.filter(b => !b.done);
    const energy = energyOf(s);
    if (!open.length && !busy.length && energy === 'fine') return '';
    const lines = [`【${char.name}的近况】`];
    if (open.length) lines.push(`还悬着的约定（${char.name}心里一直记着，时间到了或聊到时会提起、会期待，也可能因为忙而担心没空）：`, ...open.map(p => `- ${p.with ? `和${p.with}：` : ''}${p.text}`));
    if (busy.length) lines.push('最近在忙：', ...busy.map(b => `- ${b.text}`));
    if (energy !== 'fine') lines.push(`身体状态：${ENERGY_LABEL[energy]}。${energy === 'exhausted'
        ? '回消息会变少、变慢、句子更短，容易犯困、说话没力气，可能聊着聊着就说先睡了；但对在乎的人还是会撑着回。'
        : '回消息稍微没那么有精神，偶尔会打哈欠、说有点困。'}`);
    return lines.join('\n');
}

const stateWorldbookId = (charId: string) => `charstate-${charId}`;

async function syncWorldbook(char: Pick<CharacterProfile, 'id' | 'name'>, s: CharState): Promise<void> {
    const text = charStateText(char, s) || `【${char.name}的近况】最近没什么悬着的事，状态正常。`;
    const now = Date.now();
    const book: Worldbook = { id: stateWorldbookId(char.id), title: `${char.name}的近况`, content: text, category: `近况 · ${char.name}`, group: '交际圈', constant: true, createdAt: now, updatedAt: now };
    try { await upsertModWorldbook(book, char.id); } catch (e) { console.warn('[近况] 世界书同步失败', e); }
}

/** 给日程生成用：约好的事排进去、在忙的事占时间、累了就早点睡或赖床。 */
export function charStateSchedulePrompt(char: Pick<CharacterProfile, 'id' | 'name'>): string {
    const t = charStateText(char, getCharStateSync(char.id));
    return t ? `\n${t}\n（排日程时要照顾到上面这些：约好的事如果是今天或快到了就排进去，在忙的事要占掉时间，状态差就早点睡或者赖床。）\n` : '';
}
