// 自用二改：钱包（韩元）。原作 SullyOS（qegj567-cloud/SullyOS），非商用。
// 聊天里转账给角色、外卖下单都从这里扣；可以在聊天首页「更多 → 钱包」储值、看明细。
import { DB } from './db';

const ASSET_KEY = 'mod_wallet_v1';
export const WALLET_CURRENCY = '₩';
const START_BALANCE = 500_000;

export interface WalletEntry { id: string; at: number; amount: number; label: string; ref?: string }
export interface Wallet { balance: number; entries: WalletEntry[] }

let cache: Wallet | null = null;
const listeners = new Set<() => void>();
export const subscribeWallet = (l: () => void) => { listeners.add(l); return () => { listeners.delete(l); }; };
const emit = () => listeners.forEach(l => l());

export async function loadWallet(force = false): Promise<Wallet> {
    if (cache && !force) return cache;
    try { const raw = await DB.getAsset(ASSET_KEY); cache = raw ? JSON.parse(raw) : null; } catch { cache = null; }
    if (!cache || typeof cache.balance !== 'number') cache = { balance: START_BALANCE, entries: [{ id: 'w-start', at: Date.now(), amount: START_BALANCE, label: '开户' }] };
    emit();
    return cache;
}
export const getWalletSync = (): Wallet | null => cache;

/** 粗略汇率：外币换成韩元（外卖在别的城市下单时用）。认不出的币别按 1:1。 */
const RATES: Record<string, number> = { '₩': 1, 'KRW': 1, '$': 1400, 'US$': 1400, 'USD': 1400, 'NT$': 43, 'TWD': 43, '¥': 9.5, 'JPY': 9.5, '￥': 9.5, 'CN¥': 190, 'RMB': 190, '€': 1500, 'EUR': 1500, '£': 1750, 'HK$': 180, 'S$': 1040, 'A$': 900, 'C$': 1000, '฿': 40 };
export const toWon = (amount: number, currency = WALLET_CURRENCY) => Math.round(amount * (RATES[currency.trim()] ?? 1));
export const formatWon = (n: number) => `${WALLET_CURRENCY}${Math.round(n).toLocaleString('ko-KR')}`;

/** 记一笔（正数收入、负数支出）。同一个 ref 只记一次，重试不会扣两次。 */
export async function walletRecord(amount: number, label: string, ref?: string): Promise<Wallet> {
    const w = await loadWallet();
    if (ref && w.entries.some(e => e.ref === ref)) return w;
    const entry: WalletEntry = { id: `w-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`, at: Date.now(), amount: Math.round(amount), label: label.slice(0, 60), ref };
    cache = { balance: w.balance + entry.amount, entries: [...w.entries, entry].slice(-300) };
    await DB.saveAsset(ASSET_KEY, JSON.stringify(cache));
    emit();
    return cache;
}
export const walletHas = (ref: string) => !!cache?.entries.some(e => e.ref === ref);
