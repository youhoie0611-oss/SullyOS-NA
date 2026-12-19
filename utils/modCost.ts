// 自用二改：省钱设定。原作 SullyOS（qegj567-cloud/SullyOS），非商用。
// - 后台用的 API：朋友的生活、日常补纪录、转达、朋友群这些「不是你跟主角直接聊天」的工作，可以改用另一组比较便宜的预设。
// - 省钱模式：只留主角的基本功能（聊天、主动消息），朋友那边的自动生活、生活片刻都少做或不做。
import type { APIConfig, ApiPreset } from '../types';

const KEY = 'sully_mod_cost_v1';
export interface ModCostSettings { backgroundPresetId?: string; saver: boolean }
export const readModCost = (): ModCostSettings => { try { const r = JSON.parse(localStorage.getItem(KEY) || 'null'); return { backgroundPresetId: r?.backgroundPresetId || undefined, saver: r?.saver === true }; } catch { return { saver: false }; } };
export const writeModCost = (s: ModCostSettings) => { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch { /* ignore */ } };

/** 后台工作用哪组 API：选了预设就用预设，没选就跟聊天一样。 */
export function backgroundApi(main: APIConfig, presets: ApiPreset[] | undefined, s = readModCost()): APIConfig {
    const p = s.backgroundPresetId ? presets?.find(x => x.id === s.backgroundPresetId) : undefined;
    return p?.config?.baseUrl && p.config.model ? { ...main, ...p.config } : main;
}

/** 大概的每日用量（次数），给设置页显示。 */
export function estimateDailyCalls(opts: { leads: number; friends: number; saver: boolean }): { min: number; max: number } {
    const perLead = opts.saver ? [1, 2] : [2, 5]; // 生活片刻 + 补纪录
    const perFriend = opts.saver ? [0, 0] : [0, 1];
    return { min: opts.leads * perLead[0] + opts.friends * perFriend[0], max: opts.leads * perLead[1] + opts.friends * perFriend[1] };
}
