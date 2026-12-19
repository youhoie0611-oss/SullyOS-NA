// 自用二改：内建的外卖 App 包能通过安装检查
import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { readCustomAppPackage } from './customApps/package';
import { thankHint } from './deliveryBridge';
import { toWon } from './modWallet';

describe('外卖 App', () => {
    it('内建包能读', async () => {
        const buf = readFileSync('public/mod-apps/delivery.zip');
        const pkg = await readCustomAppPackage(new Blob([buf]));
        expect(pkg.manifest.id).toBe('luyu.tabletrip');
        expect(pkg.code).toContain('host-cloud-orders');
    });
    it('感谢讯息提示包含餐点', () => {
        expect(thankHint({ id: 'x', start: 0, end: 1, name: '炸鸡', rows: [{ n: '原味', q: 1 }] })).toContain('炸鸡');
        expect(toWon(10, '$')).toBe(14000);
    });
});
