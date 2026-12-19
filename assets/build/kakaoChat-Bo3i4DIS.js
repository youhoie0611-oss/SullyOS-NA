const i=!0,t={light:{bg:"#b2c7da",header:"#b2c7da",aiBubble:"#ffffff",aiText:"#1a1a1a",time:"#556677",name:"#4a5560",divider:"rgba(0,0,0,0.14)",dividerText:"#ffffff"},dark:{bg:"#0f0f10",header:"#0f0f10",aiBubble:"#2c2c2e",aiText:"#f2f2f2",time:"#8e8e93",name:"#c7c7cc",divider:"rgba(255,255,255,0.10)",dividerText:"#d1d1d6"},yellow:"#fee500",yellowText:"#191919"};function c(a){return{...a,chatAvatarShape:"rounded",chatAvatarSize:"medium",chatAvatarMode:"grouped",chatAvatarVisibility:"hide_user",chatAvatarAlign:"top",chatAvatarPlacement:"beside",chatAvatarLayoutManual:!0,chatAvatarOffsetY:0,chatBubbleStyle:"flat",chatMessageSpacing:"compact",chatShowTimestamp:"always",chatTimestampPosition:"below",chatHeaderStyle:"minimal",chatHeaderAlign:"left",chatHeaderDensity:"compact",chatInputStyle:"rounded",chatSendButtonStyle:"circle",chatChromeStyle:"flat",chatBackgroundStyle:"plain",chatBackground:void 0,chatChromeCustomCss:"",chatBubbleIndent:0,chatSnapToEdge:!0}}function l(a){const o=a?t.dark:t.light;return{id:a?"kakao-dark":"kakao-light",name:a?"通讯软件（深色）":"通讯软件",type:"preset",user:{textColor:t.yellowText,backgroundColor:t.yellow,borderRadius:14,tailMode:"none",opacity:1},ai:{textColor:o.aiText,backgroundColor:o.aiBubble,borderRadius:14,tailMode:"none",opacity:1}}}function s(a){if(!a)return"";const o=new Date(a),r=o.getHours(),e=String(o.getMinutes()).padStart(2,"0"),n=r%12===0?12:r%12;return`${r<12?"上午":"下午"} ${n}:${e}`}function p(a){var o;if(a!=null&&a.darkMode)return!0;try{return typeof window<"u"&&!!((o=window.matchMedia)!=null&&o.call(window,"(prefers-color-scheme: dark)").matches)}catch{return!1}}function h(a){const o=a?t.dark:t.light;return`
.kakao-chat{background-color:${o.bg}!important;}
.kakao-chat .sully-chat-header{background:${o.header}!important;border-bottom:none!important;box-shadow:none!important;backdrop-filter:none!important;}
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
.kakao-chat .sully-chat-message-sender{font-size:12px!important;color:${o.name}!important;margin:0 0 4px 1px!important;}
.kakao-chat .kakao-time{font-size:10.5px;color:${o.time};white-space:nowrap;line-height:1.1;}
.kakao-chat .kakao-unread{font-size:10.5px;font-weight:700;color:#e6b800;line-height:1.1;}
.kakao-chat .sully-chat-time-divider span,.kakao-chat .sully-chat-day-divider span,.kakao-chat .sully-chat-day-divider>*{background:${o.divider}!important;color:${o.dividerText}!important;border:none!important;box-shadow:none!important;}
.kakao-chat .sully-chat-system-notice{background:${o.divider}!important;color:${o.dividerText}!important;border:none!important;box-shadow:none!important;}
.kakao-chat .sully-chat-inputbar{background:${a?"#1c1c1e":"#ffffff"}!important;border-top:none!important;box-shadow:none!important;backdrop-filter:none!important;}
.kakao-chat .sully-chat-composer{padding:6px 8px!important;gap:6px!important;align-items:center!important;}
.kakao-chat .sully-chat-actions-button{width:34px!important;height:34px!important;background:transparent!important;color:${a?"#d1d1d6":"#6b6b6b"}!important;border:1.6px solid ${a?"#636366":"#9a9a9a"}!important;border-radius:9999px!important;box-shadow:none!important;}
.kakao-chat .sully-chat-actions-button svg{width:18px!important;height:18px!important;}
.kakao-chat .sully-chat-input-wrap{background:${a?"#2c2c2e":"#f3f3f3"}!important;border:none!important;border-radius:20px!important;}
.kakao-chat .sully-chat-textarea{padding-top:8px!important;padding-bottom:8px!important;font-size:15px!important;color:${a?"#f2f2f2":"#1a1a1a"}!important;}
.kakao-chat .sully-chat-send-button{width:36px!important;height:36px!important;border-radius:9999px!important;background:${t.yellow}!important;color:${t.yellowText}!important;box-shadow:none!important;}
.kakao-chat .sully-chat-panel{background:${a?"#1c1c1e":"#ffffff"}!important;border-top:1px solid ${a?"#2c2c2e":"#ececec"}!important;}
.kakao-chat .sully-chat-time-divider span,.kakao-chat .sully-chat-day-divider>*{border-radius:9999px!important;padding:3px 12px!important;font-size:11.5px!important;}
.kakao-chat .sully-chat-transfer-card{background:${t.yellow}!important;background-image:none!important;color:${t.yellowText}!important;border-radius:4px 14px 14px 14px!important;box-shadow:none!important;width:15rem!important;}
.kakao-chat .sully-chat-message-user .sully-chat-transfer-card{border-radius:14px 4px 14px 14px!important;}
.kakao-chat .sully-chat-transfer-card[data-status="accepted"],.kakao-chat .sully-chat-transfer-card[data-status="returned"]{opacity:.72;}
.kakao-chat .sully-chat-transfer-card *{color:${t.yellowText}!important;}
.kakao-chat .sully-chat-transfer-watermark{display:none!important;}
.kakao-chat .sully-chat-transfer-card .sully-chat-transfer-icon{background:${t.yellowText}!important;}
.kakao-chat .sully-chat-transfer-card .sully-chat-transfer-icon svg,.kakao-chat .sully-chat-transfer-card .sully-chat-transfer-icon *{color:${t.yellow}!important;}
.kakao-chat .sully-chat-transfer-brand{font-size:0!important;}
.kakao-chat .sully-chat-transfer-brand::after{content:'Pay · 送金';font-size:14px;font-weight:700;}
.kakao-chat .sully-chat-transfer-status{background:rgba(0,0,0,.1)!important;}
.kakao-chat .sully-chat-transfer-receipt{background:${a?"#2c2c2e":"#ffffff"}!important;border:none!important;box-shadow:none!important;}
.kakao-chat .sully-chat-transfer-receipt .sully-chat-transfer-icon{background:${t.yellow}!important;color:${t.yellowText}!important;}
.kakao-chat .sully-chat-transfer-receipt .sully-chat-transfer-status{background:none!important;color:${a?"#f2f2f2":"#1a1a1a"}!important;}
.kakao-chat .sully-chat-transfer-detail-header{background:${t.yellow}!important;background-image:none!important;color:${t.yellowText}!important;}
.kakao-chat .sully-chat-transfer-detail-header *{color:${t.yellowText}!important;}
.sully-chat-transfer-compose .bg-primary{background:${t.yellow}!important;color:${t.yellowText}!important;}
.kakao-chat .sully-chat-transfer-accept{background:${t.yellow}!important;background-image:none!important;color:${t.yellowText}!important;box-shadow:none!important;}
`}export{i as K,t as a,c as b,h as c,s as f,l as k,p};
