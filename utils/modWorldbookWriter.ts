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
/** 常常变动的书（近况、最近的生活、人际关系、转达）放到聊天记录里靠后的位置，
 *  前面的人设和系统提示词就能保持不变，API 的「提示词缓存」才吃得到，省 token 费。 */
const VOLATILE_PREFIXES = ['charstate-', 'lifelog-', 'affinity-', 'relay-'];
export const withCacheFriendlyPosition = (book: Worldbook): Worldbook =>
    book.position === undefined && VOLATILE_PREFIXES.some(p => book.id.startsWith(p))
        ? { ...book, position: 4, depth: 4, role: 0 }
        : book;

export const upsertModWorldbook = async (rawBook: Worldbook, charId: string): Promise<void> => {
    const book = withCacheFriendlyPosition(rawBook);
    if (!writer) { pending.push([book, charId]); return; }
    await writer(book, charId);
};
