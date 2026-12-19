// 自用二改：「比起这样说」—— 告诉角色你更喜欢怎样的说法和做法。原作 SullyOS（qegj567-cloud/SullyOS），非商用。
// 存成一本世界书，但放在「聊天记录里、离最新消息最近」的位置（position 4 / depth 1），比普通世界书更容易被照做。
import type { Worldbook } from '../types';
import { DB } from './db';
import { upsertModWorldbook } from './modWorldbookWriter';

const ASSET_KEY = 'prefer_instead_v1';
export interface PreferItem { id: string; original?: string; prefer: string; createdAt: number }
type Store = Record<string, PreferItem[]>;
let cache: Store | null = null;

export async function loadPreferences(force = false): Promise<Store> {
    if (cache && !force) return cache;
    try { const raw = await DB.getAsset(ASSET_KEY); cache = raw ? JSON.parse(raw) : {}; } catch { cache = {}; }
    return cache!;
}
export async function getPreferences(charId: string): Promise<PreferItem[]> { return (await loadPreferences())[charId] || []; }

export function preferContent(charName: string, items: PreferItem[]): string {
    if (!items.length) return '';
    return `【${charName}要记住：对方更喜欢的说法和做法】这是对方亲口说过的偏好，比其他设定更优先，之后的回复要照着调整（自然地改，不要提到这条提醒）：\n`
        + items.slice(-20).map(i => i.original ? `- 比起「${i.original.slice(0, 60)}」这样，对方更喜欢：${i.prefer}` : `- 对方更喜欢：${i.prefer}`).join('\n');
}

async function persist(charId: string, charName: string, items: PreferItem[]) {
    const store = await loadPreferences();
    cache = { ...store, [charId]: items };
    await DB.saveAsset(ASSET_KEY, JSON.stringify(cache));
    const now = Date.now();
    const book: Worldbook = {
        id: `prefer-${charId}`, title: `比起这样说 · ${charName}`, category: `比起这样说 · ${charName}`,
        content: preferContent(charName, items) || `（${charName}暂时没有被提醒过的偏好）`,
        constant: true, position: 4, depth: 1, role: 0, createdAt: now, updatedAt: now,
    };
    await upsertModWorldbook(book, charId);
}

export async function addPreference(charId: string, charName: string, prefer: string, original?: string) {
    const items = [...await getPreferences(charId), { id: `pf-${Date.now()}`, prefer: prefer.trim(), original: original?.trim() || undefined, createdAt: Date.now() }];
    await persist(charId, charName, items);
    return items;
}
export async function removePreference(charId: string, charName: string, id: string) {
    const items = (await getPreferences(charId)).filter(i => i.id !== id);
    await persist(charId, charName, items);
    return items;
}
