// 自用二改：只有从桌面图标进聊天时才先显示首页；从查手机、通知等地方跳进来的照旧直接进聊天。
// 用时间戳而不是一次性开关：开发模式下 React 会把初始化函数跑两遍。
let markedAt = 0;
export const markChatListEntry = () => { markedAt = Date.now(); };
export const wantsChatListEntry = () => Date.now() - markedAt < 3000;
export const clearChatListEntry = () => { markedAt = 0; };
