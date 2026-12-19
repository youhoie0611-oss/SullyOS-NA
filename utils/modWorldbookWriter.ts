// 自用二改：让不在 React 里的模块也能写「常驻挂在某个角色身上」的世界书（近况、生活纪录之类）。
// OSContext 开机时注册真正的写法（新的就新增并挂载，旧的就更新内容），这里只是转一道。
import type { Worldbook } from '../types';

type Writer = (book: Worldbook, charId: string) => Promise<void>;
let writer: Writer | null = null;
const pending: [Worldbook, string][] = [];

export const registerModWorldbookWriter = (w: Writer) => {
    writer = w;
    for (const [book, charId] of pending.splice(0)) void w(book, charId).catch(e => console.warn('[mod-wb]', e));
};
export const upsertModWorldbook = async (book: Worldbook, charId: string): Promise<void> => {
    if (!writer) { pending.push([book, charId]); return; }
    await writer(book, charId);
};
