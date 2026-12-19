// 自用二改：内建的自定义 App（外卖：原作者 Luyu，接上小手机钱包与云端送达通知）。原作 SullyOS，非商用。
// 没装或版本比较旧就自动装上；装过的资料（订单、地址）都保留。
import { DELIVERY_APP_ID } from './deliveryBridge';

const BUILTIN = [{ id: DELIVERY_APP_ID, url: 'mod-apps/delivery.zip', version: '1.16.2-kr1' }];

export async function ensureBuiltinApps(): Promise<void> {
    const { loadInstalledCustomApps, installCustomApp } = await import('./customApps/installed');
    const { readCustomAppPackage } = await import('./customApps/package');
    const installed = await loadInstalledCustomApps();
    for (const b of BUILTIN) {
        const cur = installed.find(a => a.id === b.id);
        if (cur && cur.version === b.version) continue;
        // 装过一次之后你自己删掉的，就不再硬装回来（只帮还装着的升级）
        const flag = `sully_mod_builtin_${b.id}`;
        if (!cur && localStorage.getItem(flag)) continue;
        try { localStorage.setItem(flag, '1'); } catch { /* ignore */ }
        try {
            const res = await fetch(new URL(b.url, document.baseURI).href);
            if (!res.ok) continue;
            const pkg = await readCustomAppPackage(await res.blob());
            await installCustomApp(pkg);
        } catch (e) { console.warn('[内建 App] 安装失败', b.id, e); }
    }
}
