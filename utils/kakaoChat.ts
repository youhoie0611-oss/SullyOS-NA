/**
 * 自用二改：聊天界面固定成 KakaoTalk 那种通讯软件的样子（内建，不用去外观里调）。
 *
 * 做法是在聊天页把主题里的布局字段压成一套固定值，气泡换成固定配色，再补一份
 * 只在 .kakao-chat 根节点下生效的 CSS。图标、配色都是自己画的通用元素，
 * 不用 Kakao 的商标和 Kakao Friends 角色。
 *
 * 关掉：把 KAKAO_CHAT_ENABLED 改成 false，聊天就回到原版外观设置。
 */
import type { ChatTheme, OSTheme } from '../types';

export const KAKAO_CHAT_ENABLED = true;

export const KAKAO_COLORS = {
    light: { bg: '#b2c7da', header: '#b2c7da', aiBubble: '#ffffff', aiText: '#1a1a1a', time: '#556677', name: '#4a5560', input: '#ffffff', divider: 'rgba(0,0,0,0.14)', dividerText: '#ffffff' },
    dark: { bg: '#0f0f10', header: '#0f0f10', aiBubble: '#2c2c2e', aiText: '#f2f2f2', time: '#8e8e93', name: '#c7c7cc', input: '#1c1c1e', divider: 'rgba(255,255,255,0.10)', dividerText: '#d1d1d6' },
    yellow: '#fee500',
    yellowText: '#191919',
} as const;

/** 布局字段固定成通讯软件的排法：对方头像在左上、自己不显示头像、时间贴在气泡旁边。 */
export function applyKakaoChatTheme(theme: OSTheme): OSTheme {
    if (!KAKAO_CHAT_ENABLED) return theme;
    return {
        ...theme,
        chatAvatarShape: 'rounded',
        chatAvatarSize: 'medium',
        chatAvatarMode: 'grouped',
        chatAvatarVisibility: 'hide_user',
        chatAvatarAlign: 'top',
        chatAvatarPlacement: 'beside',
        chatAvatarLayoutManual: true,
        chatAvatarOffsetY: 0,
        chatBubbleStyle: 'flat',
        chatMessageSpacing: 'compact',
        chatShowTimestamp: 'always',
        chatTimestampPosition: 'below',
        chatHeaderStyle: 'minimal',
        chatHeaderAlign: 'left',
        chatHeaderDensity: 'compact',
        chatInputStyle: 'rounded',
        chatSendButtonStyle: 'circle',
        chatChromeStyle: 'flat',
        chatBackgroundStyle: 'plain',
        chatBackground: undefined,
        chatChromeCustomCss: '',
        chatBubbleIndent: 0,
        chatSnapToEdge: true,
    } as OSTheme;
}

export function kakaoBubbleTheme(dark: boolean): ChatTheme {
    const c = dark ? KAKAO_COLORS.dark : KAKAO_COLORS.light;
    return {
        id: dark ? 'kakao-dark' : 'kakao-light',
        name: dark ? '通讯软件（深色）' : '通讯软件',
        type: 'preset',
        user: { textColor: KAKAO_COLORS.yellowText, backgroundColor: KAKAO_COLORS.yellow, borderRadius: 14, tailMode: 'none', opacity: 1 },
        ai: { textColor: c.aiText, backgroundColor: c.aiBubble, borderRadius: 14, tailMode: 'none', opacity: 1 },
    };
}

/** 「下午 2:00」这种时间。 */
export function formatKakaoTime(ts: number | undefined): string {
    if (!ts) return '';
    const d = new Date(ts);
    const h = d.getHours();
    const m = String(d.getMinutes()).padStart(2, '0');
    const h12 = h % 12 === 0 ? 12 : h % 12;
    return `${h < 12 ? '上午' : '下午'} ${h12}:${m}`;
}

/** 跟着系统深色 / 外观里的深色模式。 */
export function prefersKakaoDark(theme: Pick<OSTheme, 'darkMode'> | undefined): boolean {
    if (theme?.darkMode) return true;
    try { return typeof window !== 'undefined' && !!window.matchMedia?.('(prefers-color-scheme: dark)').matches; } catch { return false; }
}

/** 只在 .kakao-chat 根节点下生效。!important 是为了压过 Tailwind 工具类和旧美化。 */
export function kakaoChatCss(dark: boolean): string {
    const c = dark ? KAKAO_COLORS.dark : KAKAO_COLORS.light;
    return `
.kakao-chat{background-color:${c.bg}!important;}
.kakao-chat .sully-chat-header{background:${c.header}!important;border-bottom:none!important;box-shadow:none!important;backdrop-filter:none!important;}
.kakao-chat .sully-bubble-user,.kakao-chat .sully-bubble-ai{box-shadow:none!important;border:none!important;padding:7px 11px!important;font-size:14.5px!important;line-height:1.42!important;}
.kakao-chat .sully-bubble-user{border-radius:14px 4px 14px 14px!important;}
.kakao-chat .sully-bubble-ai{border-radius:4px 14px 14px 14px!important;}
.kakao-chat .sully-chat-message-group-first .sully-bubble-ai{border-top-left-radius:4px!important;}
.kakao-chat .sully-chat-message:not(.sully-chat-message-group-first) .sully-bubble-ai{border-top-left-radius:14px!important;}
.kakao-chat .sully-chat-message:not(.sully-chat-message-group-first) .sully-bubble-user{border-top-right-radius:14px!important;}
.kakao-chat .sully-chat-message{margin-bottom:5px!important;}
.kakao-chat .sully-chat-message-group-last{margin-bottom:12px!important;}
.kakao-chat .sully-chat-root .group.justify-start .sully-chat-message-avatar-slot,.kakao-chat .sully-chat-message-ai .sully-chat-message-avatar-slot{top:0!important;bottom:auto!important;transform:none!important;}
.kakao-chat .sully-chat-message-ai .sully-chat-message-avatar-slot img,.kakao-chat .sully-chat-message-ai .sully-chat-message-avatar-slot>div{border-radius:15px!important;}
.kakao-chat .sully-chat-message-user .sully-chat-message-avatar-slot{display:none!important;}
.kakao-chat .sully-chat-message-user .sully-chat-message-content{margin-right:0!important;max-width:74%!important;}
.kakao-chat .sully-chat-message-ai .sully-chat-message-content{max-width:70%!important;}
.kakao-chat .sully-chat-message-sender{font-size:12px!important;color:${c.name}!important;margin:0 0 4px 1px!important;}
.kakao-chat .kakao-time{font-size:10.5px;color:${c.time};white-space:nowrap;line-height:1.1;}
.kakao-chat .kakao-unread{font-size:10.5px;font-weight:700;color:#e6b800;line-height:1.1;}
.kakao-chat .sully-chat-time-divider span,.kakao-chat .sully-chat-day-divider span,.kakao-chat .sully-chat-day-divider>*{background:${c.divider}!important;color:${c.dividerText}!important;border:none!important;box-shadow:none!important;}
.kakao-chat .sully-chat-system-notice{background:${c.divider}!important;color:${c.dividerText}!important;border:none!important;box-shadow:none!important;}
.kakao-chat .sully-chat-inputbar{background:${dark ? '#1c1c1e' : '#ffffff'}!important;border-top:none!important;box-shadow:none!important;backdrop-filter:none!important;}
.kakao-chat .sully-chat-composer{padding:6px 8px!important;gap:6px!important;align-items:center!important;}
.kakao-chat .sully-chat-actions-button{width:34px!important;height:34px!important;background:transparent!important;color:${dark ? '#d1d1d6' : '#6b6b6b'}!important;border:1.6px solid ${dark ? '#636366' : '#9a9a9a'}!important;border-radius:9999px!important;box-shadow:none!important;}
.kakao-chat .sully-chat-actions-button svg{width:18px!important;height:18px!important;}
.kakao-chat .sully-chat-input-wrap{background:${dark ? '#2c2c2e' : '#f3f3f3'}!important;border:none!important;border-radius:20px!important;}
.kakao-chat .sully-chat-textarea{padding-top:8px!important;padding-bottom:8px!important;font-size:15px!important;color:${dark ? '#f2f2f2' : '#1a1a1a'}!important;}
.kakao-chat .sully-chat-send-button{width:36px!important;height:36px!important;border-radius:9999px!important;background:${KAKAO_COLORS.yellow}!important;color:${KAKAO_COLORS.yellowText}!important;box-shadow:none!important;}
.kakao-chat .sully-chat-panel{background:${dark ? '#1c1c1e' : '#ffffff'}!important;border-top:1px solid ${dark ? '#2c2c2e' : '#ececec'}!important;}
.kakao-chat .sully-chat-time-divider span,.kakao-chat .sully-chat-day-divider>*{border-radius:9999px!important;padding:3px 12px!important;font-size:11.5px!important;}
.kakao-chat .sully-chat-transfer-card{background:${KAKAO_COLORS.yellow}!important;background-image:none!important;color:${KAKAO_COLORS.yellowText}!important;border-radius:4px 14px 14px 14px!important;box-shadow:none!important;width:15rem!important;}
.kakao-chat .sully-chat-message-user .sully-chat-transfer-card{border-radius:14px 4px 14px 14px!important;}
.kakao-chat .sully-chat-transfer-card[data-status="accepted"],.kakao-chat .sully-chat-transfer-card[data-status="returned"]{opacity:.72;}
.kakao-chat .sully-chat-transfer-card *{color:${KAKAO_COLORS.yellowText}!important;}
.kakao-chat .sully-chat-transfer-watermark{display:none!important;}
.kakao-chat .sully-chat-transfer-card .sully-chat-transfer-icon{background:${KAKAO_COLORS.yellowText}!important;}
.kakao-chat .sully-chat-transfer-card .sully-chat-transfer-icon svg,.kakao-chat .sully-chat-transfer-card .sully-chat-transfer-icon *{color:${KAKAO_COLORS.yellow}!important;}
.kakao-chat .sully-chat-transfer-brand{font-size:0!important;}
.kakao-chat .sully-chat-transfer-brand::after{content:'Pay · 送金';font-size:14px;font-weight:700;}
.kakao-chat .sully-chat-transfer-status{background:rgba(0,0,0,.1)!important;}
.kakao-chat .sully-chat-transfer-receipt{background:${dark ? '#2c2c2e' : '#ffffff'}!important;border:none!important;box-shadow:none!important;}
.kakao-chat .sully-chat-transfer-receipt .sully-chat-transfer-icon{background:${KAKAO_COLORS.yellow}!important;color:${KAKAO_COLORS.yellowText}!important;}
.kakao-chat .sully-chat-transfer-receipt .sully-chat-transfer-status{background:none!important;color:${dark ? '#f2f2f2' : '#1a1a1a'}!important;}
.kakao-chat .sully-chat-transfer-detail-header{background:${KAKAO_COLORS.yellow}!important;background-image:none!important;color:${KAKAO_COLORS.yellowText}!important;}
.kakao-chat .sully-chat-transfer-detail-header *{color:${KAKAO_COLORS.yellowText}!important;}
.sully-chat-transfer-compose .bg-primary{background:${KAKAO_COLORS.yellow}!important;color:${KAKAO_COLORS.yellowText}!important;}
.kakao-chat .sully-chat-transfer-accept{background:${KAKAO_COLORS.yellow}!important;background-image:none!important;color:${KAKAO_COLORS.yellowText}!important;box-shadow:none!important;}
`;
}
