// 自用二改：主角住在韩国 —— 时区、天气城市、热点的默认值。原作 SullyOS（qegj567-cloud/SullyOS），非商用。
// 只补「没设过」的：角色时区开关从没动过（undefined）才设成首尔；用户自己关掉（false）就不再碰。
import type { CharacterProfile } from '../types';

export const KOREA_TIMEZONE = 'Asia/Seoul';
const REALTIME_FLAG = 'sully_mod_korea_realtime_v1';

export function koreaCharTimezonePatch(char: Pick<CharacterProfile, 'customTimezoneEnabled' | 'customTimezone'>): Partial<CharacterProfile> | null {
    if (char.customTimezoneEnabled !== undefined || char.customTimezone) return null;
    return { customTimezoneEnabled: true, customTimezone: KOREA_TIMEZONE };
}

/** 旧设置迁一次：天气城市还是默认的北京就换成首尔，天气和热点打开（都是免钥匙的来源）。 */
export function koreaRealtimeMigrate<T extends { weatherCity?: string; weatherEnabled?: boolean; newsEnabled?: boolean }>(cfg: T, storage: Pick<Storage, 'getItem' | 'setItem'> | null = typeof localStorage !== 'undefined' ? localStorage : null): T {
    if (!storage || storage.getItem(REALTIME_FLAG)) return cfg;
    try { storage.setItem(REALTIME_FLAG, '1'); } catch { /* ignore */ }
    return {
        ...cfg,
        weatherCity: !cfg.weatherCity || cfg.weatherCity === 'Beijing' ? 'Seoul' : cfg.weatherCity,
        weatherEnabled: true,
        newsEnabled: true,
    };
}
