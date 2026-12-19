import{cN as b,aG as e}from"./vendor-react-oNaM0cDA.js";import{j1 as Y,bh as W,gN as K,af as X,gO as Q}from"./useLocalBackHandler-B7_g9Uxu.js";import{C as Z,c as ee}from"./appearance-Bi_y1dgD.js";import{b as u}from"./chatPreview.generated-C392Qcop.js";import{B as s,C as y}from"./WhiteboxSoundEditor-BkZrBxZ9.js";import{C as ae,h as te,T as re,c as G,a as ie,b as oe,n as ne,j as H}from"./ChatInputArea-t2wvPP7M.js";import{wl as se,b_ as le,s9 as ce,d$ as pe,qn as de,d5 as he,fD as fe,fk as me}from"./main-CwIM5tut.js";import{J as xe}from"./JournalThemeArtwork-Dfs2ZYHe.js";import{S as ge,f as be}from"./amsgToolTrace-Wu3uy3Oq.js";import"./vendor-capacitor-tLa2qWn0.js";import"./vendor-blob-store-t5gmMSH4.js";import"./cssImageAssets-B3U8v5gy.js";import"./shareCardCanvas-CduCsR34.js";import"./bubbleAppearance-DpdCHaH6.js";import"./ChatLocationPin-DfUlByMg.js";import"./userLocation-7oKaPVgJ.js";import"./EmojiImage-Cx8iHdmm.js";import"./htmlCardDocument-CJruQkTX.js";import"./vendor-zJ12PYBO.js";import"./FriendFeedImages-CfEpyhqW.js";import"./kakaoChat-Bo3i4DIS.js";import"./characterRemark-BbrhSKcX.js";import"./credentialAutofill-D--Wcl4p.js";import"./BackButton-D-bj7yix.js";import"./emojiExport-CcamxkpS.js";import"./friendFeed-D1lUTv7L.js";import"./store-Bd5yiBd3.js";import"./speechToText-WTHcqDkZ.js";function ue(m,p=!1){const{uiTheme:n,dark:f,customCss:t}=Y(m),r=m.avatarMode==="theme"?W[n]:m.avatarMode,l=p?360:600;return{markup:b(e.jsxs("main",{className:`collab-ui-root collab-ui-${n} ${f?"collab-ui-dark":""} collab-avatar-${r} collab-avatar-style-${m.avatarStyle} flex flex-col overflow-hidden`,style:{height:l},children:[e.jsxs("header",{className:"collab-ui-header flex items-center gap-3 border-b px-4 py-3 bg-white",children:[e.jsx("span",{children:"‹"}),e.jsx("img",{src:s,alt:"示例角色",className:"collab-header-avatar w-8 h-8 object-cover"}),e.jsxs("div",{className:"flex-1",children:[e.jsx("strong",{children:"协同工作"}),e.jsx("small",{className:"block text-slate-400",children:"示例角色 · 沉浸式协同"})]}),e.jsx("span",{children:"☰　⚙"})]}),e.jsxs("div",{className:"collab-message-list flex-1 min-h-0 overflow-hidden p-4 space-y-5",children:[["user","assistant"].map(d=>e.jsxs("div",{className:`collab-message-row collab-message-row-${d} flex gap-2 ${d==="user"?"flex-row-reverse":""}`,children:[e.jsx("img",{src:s,alt:"示例头像",className:`collab-message-avatar collab-message-avatar-${d} w-8 h-8 object-cover shrink-0`}),e.jsx("div",{className:"collab-message-stack max-w-[85%]",children:e.jsx("div",{className:`collab-message-bubble collab-message-bubble-${d} rounded-2xl p-3 ${d==="user"?"bg-indigo-600 text-white":"bg-white text-slate-700"}`,children:d==="user"?"一起把这些想法整理成一份计划吧。":e.jsxs(e.Fragment,{children:[e.jsx("p",{children:"好，我们先列出目标，再把步骤慢慢补齐。"}),e.jsxs("p",{className:"mt-2",children:["一、整理灵感",e.jsx("br",{}),"二、完善细节"]})]})})})]},d)),!p&&e.jsxs("div",{className:"collab-file-card rounded-2xl border bg-white p-4 text-slate-700",children:[e.jsx("strong",{children:"▤　示例计划.md"}),e.jsx("small",{className:"block mt-2 text-slate-400",children:"示例文件 · 点击预览"})]})]}),e.jsx("footer",{className:"collab-ui-composer bg-white p-3 border-t",children:e.jsxs("div",{className:"collab-composer-field flex items-center gap-3 rounded-2xl border p-3",children:[e.jsx("span",{children:"＋"}),e.jsx("span",{className:"flex-1 text-slate-400 text-sm",children:"告诉角色想完成什么…"}),e.jsx("span",{children:"➤"})]})})]})),css:`${u}
${Z}
${ee}
.beauty-preview-body{width:360px;height:${l}px;font:14px/1.6 system-ui;--safe-top:0px;--safe-bottom:0px}
${t}`}}const ve=`.chat-profile-dialog {
    --paper: #f4f3f8;
    --wash: #d5d4e1;
    --tab-ink: #45495d;
    --ink: #3c394e;
    --muted: #665f74;
    --line: rgb(93 84 114 / 30%);
    --gold: #b99960;
    --serif: "Baskervville", "Songti SC", "Noto Serif CJK SC", "SimSun", Georgia, serif;
    --rail: 38px;
    width: min(352px, calc(100% - 32px));
    height: min(510px, 76dvh, var(--visual-viewport-height, 100dvh));
    max-width: 100%;
    max-height: 100%;
    margin: auto;
    padding: 0;
    border: 0;
    background: transparent;
    color: var(--ink);
}
.chat-profile-dialog[data-section="当前"] { height: fit-content; max-height: min(74dvh,var(--visual-viewport-height,100dvh)); }
.chat-profile-dialog[data-section="当前"] .chat-profile-sheet { height: auto; max-height: inherit; min-height: 193px; }
.chat-profile-dialog::backdrop { background: rgb(35 33 51 / 53%); }
.chat-profile-sheet {
    position: relative;
    isolation: isolate;
    display: grid;
    grid-template-columns: var(--rail) minmax(0, 1fr);
    grid-template-rows: minmax(0, 1fr) auto;
    height: 100%;
    border-radius: 13px;
    overflow: hidden;
    background: var(--paper);
    border: 1px solid #f5f2fa;
    box-shadow: 0 14px 60px #22203255;
    font-family: var(--serif);
}
.chat-profile-sky {
    pointer-events: none;
    position: absolute;
    inset: 0;
    z-index: -1;
    overflow: hidden;
    background:
        radial-gradient(ellipse at 84% 8%, #ffffffa6, transparent 53%),
        linear-gradient(135deg, var(--wash), var(--paper) 37%, var(--paper) 76%, var(--wash));
}
.chat-profile-sky::before, .chat-profile-sky::after, .chat-profile-sky i {
    content: ""; position: absolute; border-radius: 50%;
}
/* A pair of translucent paper folds at either end of the page. */
.chat-profile-sky::before {
    width: 162%; height: 59%; top: -41%; left: -20%; transform: rotate(-23deg);
    background: linear-gradient(170deg, transparent 54%, #cac8d67a);
    box-shadow: 0 1px 0 #fff9, 0 15px 24px #a6a1b024;
}
.chat-profile-sky::after {
    width: 157%; height: 32%; bottom: -21%; left: -32%; transform: rotate(14deg);
    background: linear-gradient(180deg, #b8b4c777 0%, #d7d3e266 34%, #e8e5ec99 67%);
    box-shadow: 0 -1px 0 #fff;
}
.chat-profile-sky i:nth-child(1) { width: 174%; height: 86%; left: -70%; top: 4%; transform: rotate(-39deg); border-top: 1px solid #fffffff5; }
.chat-profile-sky i:nth-child(2) { width: 155%; height: 99%; left: 2%; top: -15%; transform: rotate(-24deg); border-right: 1px solid #d6b77da6; border-top: 1px solid #fff; }
.chat-profile-sky i:nth-child(3) { width: 93%; height: 62%; top: 5%; left: 27%; transform: rotate(32deg); border-left: 1px solid #79758f75; }
.chat-profile-sky i:nth-child(4) { width: 118%; height: 28%; bottom: -19%; left: 19%; transform: rotate(-19deg); background: linear-gradient(170deg,#bdb7cc6b,#e6e3ed33 52%); border-top: 1px solid #faf6ee; }

.chat-profile-sheet::after {
    content: ""; position: absolute; inset: 2px; z-index: 2; pointer-events: none;
    border: 1px solid #fffaf0bd; border-radius: 10px;
    box-shadow: inset 0 0 0 1px color-mix(in srgb,var(--gold) 36%,transparent);
}
.chat-profile-tabs {
    position: relative; z-index: 1; grid-row: 1 / 3; display: flex; flex-direction: column; align-items: stretch;
    gap: 1px; padding: 12px 0 8px 4px;
}
.chat-profile-tabs::before {
    content: ""; position: absolute; z-index: -1; top: 0; bottom: 17px; left: 60%; width: 1px;
    background: linear-gradient(transparent, #8a829a 18%, #777387 90%, transparent);
}
.chat-profile-tabs::after {
    content: ""; position: absolute; z-index: -1; top: 0; bottom: 18px; left: calc(60% - 2px); width: 5px;
    background: radial-gradient(circle, #746d84 1.4px, transparent 1.8px) center top / 5px 90px repeat-y;
}
.chat-profile-tabs button {
    position: relative; height: 50px; min-height: 44px; padding: 0;
    display: grid; place-items: center; border: 1px solid #fff8; border-radius: 3px; background: linear-gradient(115deg,color-mix(in srgb,var(--wash) 90%,white),color-mix(in srgb,var(--paper) 87%,transparent));
    color: var(--muted); font: 500 13px/1.1 var(--serif);
}
.chat-profile-tabs button span { writing-mode: vertical-rl; text-orientation: upright; letter-spacing: .18em; }
.chat-profile-tabs button[aria-selected="true"] { background: linear-gradient(145deg,var(--tab-ink),var(--ink)); color: #fff1cf; box-shadow: 0 2px 5px #27212e28; }
.chat-profile-tabs button[aria-selected="true"]::before {
    content: ""; position: absolute; inset: 5px;
    background:
        linear-gradient(var(--gold),var(--gold)) left top / 9px 1px,
        linear-gradient(var(--gold),var(--gold)) left top / 1px 9px,
        linear-gradient(var(--gold),var(--gold)) right bottom / 9px 1px,
        linear-gradient(var(--gold),var(--gold)) right bottom / 1px 9px;
    background-repeat: no-repeat;
}
.chat-profile-tabs button[aria-selected="true"]::after {
    content: "✦"; position: absolute; right: -.38em; top: 47%; font: 14px/1 Georgia,serif; color: var(--gold);
}
.chat-profile-tabs button:last-child:not([aria-selected="true"]) { clip-path: polygon(0 0,100% 0,100% 84%,50% 100%,0 84%); }
.chat-profile-close {
    position: absolute; top: 4px; right: 4px; z-index: 2; width: 42px; height: 42px; display: grid;
    place-items: center; color: var(--muted); border-radius: 50%;
}
.chat-profile-close:hover { background: #ffffff80; }
.chat-profile-sheet :where(button,[tabindex]):focus-visible { outline: 2px solid #8a713d; outline-offset: -3px; }
.chat-profile-scroll {
    grid-column: 2; grid-row: 1; min-width: 0; min-height: 0; overflow: auto; overscroll-behavior: contain; scrollbar-width: none;
    padding: 0 clamp(16px,4.7vw,31px) 25px;
}
.chat-profile-scroll::-webkit-scrollbar { display: none; }
.chat-profile-current { display: flex; flex-direction: column; }
.chat-profile-dialog[data-section="当前"] .chat-profile-scroll { padding: 0 15px 42px; }
.chat-profile-identity { text-align: center; padding-top: 23px; }
.chat-profile-current:has(.chat-profile-thought,.chat-profile-emotions) { min-height: 282px; }
.chat-profile-dialog[data-section="当前"] .chat-profile-sheet:has(.chat-profile-emotions) { min-height: min(344px,60dvh); }
.chat-profile-identity .chat-profile-portrait { box-shadow: 0 0 0 3px #fff9ef, 0 0 0 4px var(--gold), 0 3px 9px #39323f33; }
.chat-profile-portrait { display: grid; place-items: center; margin: 0 auto 7px; width: 54px; aspect-ratio: 1; overflow: hidden; border-radius: 50%; border: 1px solid #c7c1cf; color: var(--ink); background: #e4e0e9; }
.chat-profile-portrait img { width: 100%; height: 100%; object-fit: cover; } .chat-profile-portrait span { font-size: 23px; }
.chat-profile-identity h2, .chat-profile-page-heading h2 { overflow-wrap: anywhere; color: var(--ink); font-weight: 500; }
.chat-profile-identity h2 { margin: 5px 0 0; padding-left: .13em; font: 500 clamp(20px,5.6vw,24px)/1.2 var(--serif); letter-spacing: .13em; }
.chat-profile-remark { margin: 4px 0 0; color: var(--muted); font-size: 13px; line-height: 1.6; white-space: pre-wrap; overflow-wrap: anywhere; }
.chat-profile-remark span { margin-right: .65em; font-size: 11px; }
.chat-profile-divider { display: flex; align-items: center; justify-content: center; gap: 9px; margin: 8px auto 0; color: #686077; font: 16px/1 Georgia,serif; }
.chat-profile-divider::before, .chat-profile-divider::after { content: ""; width: 42px; height: 1px; background: linear-gradient(90deg,transparent,#797387); }
.chat-profile-divider::after { transform: rotate(180deg); }
.chat-profile-caption { color: var(--muted); font-size: 11px; line-height: 1.5; letter-spacing: .15em; }
.chat-profile-thought { position: relative; margin: 6px 4px 0; padding: 8px 11px 9px; }
.chat-profile-thought::before, .chat-profile-thought::after { content: ""; position: absolute; width: 15px; height: 15px; border-color: #8d829b; border-style: solid; }
.chat-profile-thought::before { top: 0; left: 0; border-width: 1px 0 0 1px; }
.chat-profile-thought::after { bottom: 0; right: 0; border-width: 0 1px 1px 0; }
.chat-profile-thought p, .chat-profile-emotions p { white-space: pre-wrap; overflow-wrap: anywhere; }
.chat-profile-thought p { margin: 4px 0 0; font: 500 13px/1.6 var(--serif); letter-spacing: .035em; }
.chat-profile-emotions { margin: 15px 0 0; padding: 0; list-style: none; }
.chat-profile-emotions li { overflow: hidden; border: 1px solid #fff9ec; border-radius: 20px; background: linear-gradient(110deg,#fff8,#fff2); box-shadow: 0 0 0 1px #63594828, 0 2px 4px #47424b12; }
.chat-profile-emotions li + li { margin-top: 6px; }
.chat-profile-emotions :is(h3,summary) { display: flex; align-items: center; gap: 8px; margin: 0; min-height: 34px; padding: 3px 12px; overflow-wrap: anywhere; font: 600 13px/1.45 var(--serif); }
.chat-profile-emotions summary { list-style:none; cursor:pointer; }
.chat-profile-emotions summary::-webkit-details-marker { display:none; }
.chat-profile-emotions summary svg { flex:none; margin-left:auto; }
.chat-profile-emotions details[open] summary svg { transform:rotate(90deg); }
.chat-profile-seal { width: 22px; height: 22px; flex: none; display: grid; place-items: center; font: 13px/1 Georgia,serif; color: #8a744d; border: 1px solid transparent; border-left-color: #c7a872; border-bottom-color: #c7a872; border-radius: 50%; }
.chat-profile-emotions p { margin: 1px 13px 10px 42px; color: var(--muted); font-size: 14px; line-height: 1.65; }
.chat-profile-memory { grid-column: 2; grid-row: 2; display: flex; align-items: center; justify-self: end; gap: 7px; min-height: 42px; padding: 4px 0; margin-right: clamp(16px,4.7vw,31px); color: var(--ink); font-size: 13px; }
.chat-profile-page-heading { padding: 18px 0 8px; border-bottom: 1px solid var(--line); }
.chat-profile-page-heading p { max-width: calc(100% - 25px); margin: 0; font: 13px/1.6 var(--serif); letter-spacing: .12em; color: var(--muted); overflow-wrap: anywhere; }
.chat-profile-page-heading h2 { margin: 4px 0 0; font: 500 20px/1.4 var(--serif); letter-spacing: .08em; }
.chat-profile-editor { font-family: system-ui,sans-serif; }
.chat-profile-editor details { border-radius: 8px; box-shadow: none; background: #ffffffa8; }
.chat-profile-editor textarea { border-radius: 7px; border: 1px solid var(--line); box-shadow: none; padding: 12px; background: #ffffffba; }
.chat-profile-editor input, .chat-profile-editor select { max-width: 100%; min-width: 0; }
.chat-profile-editor .text-slate-400 { color: var(--muted); }
.chat-profile-editor :is(select,.bg-white.rounded-2xl) { border-radius: 7px; border: 1px solid var(--line); box-shadow: none; }
.chat-profile-editor :is(input,select,textarea):focus-visible { outline: 2px solid #91774b; outline-offset: 1px; box-shadow: none; }
.chat-profile-editor summary { padding: 13px 10px; }
.chat-profile-editor .w-24.h-24 { width: clamp(48px,13vw,70px); height: clamp(48px,13vw,70px); }
.chat-profile-editor .w-24.h-24 > div:first-child { border-radius: 50%; border: 1px solid var(--gold); }
.chat-profile-text-field { position: relative; }
.chat-profile-text-field > textarea { display: block; padding-bottom: 47px; }
.chat-profile-expand, .chat-profile-text-dialog header button { display: inline-flex; align-items: center; justify-content: center; gap: 5px; color: #484053; }
.chat-profile-expand { position: absolute; right: 5px; bottom: 4px; min-height: 36px; padding: 0 10px; background: #f4f1f6; border: 1px solid #dfdbe4; border-radius: 6px; font-size: 12px; }
.chat-profile-text-dialog[open] { position: fixed; inset: 0; margin: 0; box-sizing: border-box; width: 100%; max-width: none; height: 100%; height: 100dvh; max-height: none; border: 0; padding: 0; overflow: hidden; display: flex; flex-direction: column; background: #faf9fc; color: #342f40; }
.chat-profile-text-dialog header { flex: none; display: flex; justify-content: space-between; align-items: center; gap: 12px; padding: max(8px,env(safe-area-inset-top),var(--safe-top,0px)) max(16px,env(safe-area-inset-right)) 8px max(20px,env(safe-area-inset-left)); border-bottom: 1px solid #dfdbe4; background: #f4f1f6; }
.chat-profile-text-dialog h2 { font: 600 18px/1.4 var(--serif,serif); }
.chat-profile-text-dialog header button { min-height: 44px; padding-inline: 12px; border-radius: 6px; background: #494256; color: white; font-size: 14px; }
.chat-profile-editor .chat-profile-text-dialog textarea { flex: 1; width: 100%; min-height: 0; resize: none; margin: 0; padding: 20px max(20px,env(safe-area-inset-right)) max(24px,env(safe-area-inset-bottom)) max(20px,env(safe-area-inset-left)); border: 0; border-radius: 0; font-size: 16px; line-height: 1.8; background: #faf9fc; color: #342f40; outline-offset: -2px; }
.chat-profile-schedule-tools { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 4px; margin: 6px 0 15px; color: var(--muted); font-size: 13px; }
.chat-profile-schedule-tools button { display: inline-flex; align-items: center; gap: 5px; min-height: 40px; margin-left: auto; }
.chat-profile-schedule ol { list-style: none; padding: 0; margin: 0; }
.chat-profile-schedule { --schedule-text: var(--ink); --schedule-accent: #665d76; --schedule-base: white; }
.chat-profile-schedule li { position: relative; display: grid; grid-template-columns: 44px minmax(0,1fr) auto; gap: 8px; padding: 8px 0 9px; border-top: 1px solid var(--line); }
.chat-profile-schedule .sully-schedule-play button { width: 38px; height: 38px; }
.chat-profile-schedule time { margin-right: .8em; font-family: Georgia,var(--serif); font-variant-numeric: tabular-nums; color: #735d40; font-size: 15px; line-height: 1.6; }
.chat-profile-schedule h3 { margin: 0; font: 600 14px/1.5 var(--serif); overflow-wrap: anywhere; }
.chat-profile-schedule h3 small { margin-left: 7px; color: #715d3c; font: 11px/1.6 var(--serif); white-space: nowrap; }
.chat-profile-schedule li[aria-current="time"]::before { content: "✦"; position: absolute; top: -7px; left: 0; color: #9c7e48; font: 13px/1 Georgia,serif; }
.chat-profile-schedule li p, .chat-profile-empty { margin: 3px 0 0; white-space: pre-wrap; overflow-wrap: anywhere; color: var(--muted); font: 14px/1.65 var(--serif); }
@media (max-width: 360px) {
    .chat-profile-dialog { --rail: 36px; width: calc(100% - 24px); }
    .chat-profile-scroll { padding-inline: 12px; }
    .chat-profile-editor .gap-5 { gap: 10px; }
}
@media (prefers-reduced-motion: no-preference) {
    .chat-profile-dialog[open] { animation: chat-profile-appear 180ms ease-out; }
    .chat-profile-tabs button, .chat-profile-close { transition: color 140ms, background-color 140ms; }
    @keyframes chat-profile-appear { from { opacity: 0; } to { opacity: 1; } }
}
`,ye=".sully-chat-card{min-width:0;max-width:100%}.sully-chat-card-surface{background:var(--sully-card-background,transparent);color:var(--sully-card-color,inherit);border:var(--sully-card-border,0 solid transparent);border-radius:var(--sully-card-radius,0);box-shadow:var(--sully-card-shadow,none);max-width:100%}.sully-chat-card-content{min-width:0;max-width:100%;overflow-wrap:anywhere}.sully-chat-card-content>*{max-width:100%}",we='.tc-chat-ticket{--tc-card: #fdfaf3;--tc-card-alt: #f4efe6;--tc-ink: #4b3d37;--tc-ink-soft: #6a5a52;--tc-muted: #908077;--tc-line: #dfd7cb;--tc-line-strong: #c8bdb0;--tc-frame-inner: #c4d5e3;--tc-accent: #688da8;--tc-accent-soft: #eaf1f7;--tc-accent-border: #bfd2e1;--tc-shadow-sm: 0 2px 10px rgba(75, 61, 55, .08);--tc-serif: Georgia, "Songti SC", "STSong", "Noto Serif CJK SC", serif;--tc-sans: "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", system-ui, -apple-system, sans-serif;box-sizing:border-box;display:flex;flex-direction:column;gap:7px;width:clamp(224px,66vw,282px);max-width:100%;padding:12px 14px 11px;border-radius:15px;border:1px solid var(--tc-line-strong);background-color:var(--tc-card);color:var(--tc-ink);box-shadow:inset 0 0 0 3px var(--tc-card),inset 0 0 0 4px var(--tc-frame-inner),var(--tc-shadow-sm);text-align:start;font-family:var(--tc-sans);cursor:pointer;overflow-wrap:anywhere;transition:transform .14s ease,border-color .14s ease}.tc-chat-ticket[data-theme=soft]{--tc-card: #fffcf9;--tc-card-alt: #faf0f1;--tc-ink: #5a3c3e;--tc-ink-soft: #7a585b;--tc-muted: #9c7c80;--tc-line: #ebd6dc;--tc-line-strong: #d9bcc5;--tc-frame-inner: #e7c6d0;--tc-accent: #b36b7e;--tc-accent-soft: #faedf0;--tc-accent-border: #e3bfc8;--tc-shadow-sm: 0 2px 10px rgba(90, 60, 62, .08)}.tc-chat-ticket[data-theme=minimal]{--tc-card: #fdfcf9;--tc-card-alt: #f3f1eb;--tc-ink: #35312e;--tc-ink-soft: #59534e;--tc-muted: #847d76;--tc-line: #e2ded6;--tc-line-strong: #cbc5ba;--tc-frame-inner: #cad6df;--tc-accent: #68869c;--tc-accent-soft: #ecf1f5;--tc-accent-border: #c4d3de}.tc-chat-ticket[data-dark=true]{--tc-card: #1d2638;--tc-card-alt: #242f45;--tc-ink: #f1ebe0;--tc-ink-soft: #cbc5bc;--tc-muted: #939aa8;--tc-line: #2d384f;--tc-line-strong: #3e4d69;--tc-frame-inner: #394a66;--tc-accent: #91b6d6;--tc-accent-soft: rgba(145, 182, 214, .14);--tc-accent-border: rgba(145, 182, 214, .34);--tc-shadow-sm: 0 4px 14px rgba(0, 0, 0, .32)}.tc-chat-ticket[data-theme=cyber]{--tc-card: #162033;--tc-card-alt: #1d2a42;--tc-ink: #ebf2fa;--tc-ink-soft: #bfd0e2;--tc-muted: #869db5;--tc-line: #253652;--tc-line-strong: #344b70;--tc-frame-inner: #344f75;--tc-accent: #7ec2ee;--tc-accent-soft: rgba(126, 194, 238, .14);--tc-accent-border: rgba(126, 194, 238, .34);--tc-shadow-sm: 0 4px 14px rgba(0, 0, 0, .36)}.tc-chat-ticket:hover{border-color:var(--tc-accent-border)}.tc-chat-ticket:active{transform:scale(.985)}.tc-chat-ticket-head{display:flex;align-items:center;justify-content:space-between;gap:8px;padding-bottom:7px;border-bottom:1px dashed var(--tc-line)}.tc-chat-ticket-brand{display:inline-flex;align-items:center;gap:4px;font:600 11px/1.2 var(--tc-serif);letter-spacing:.12em;color:var(--tc-ink-soft)}.tc-chat-ticket-brand i{font-style:normal;font-size:9px;color:var(--tc-accent)}.tc-chat-ticket-badge{flex:none;padding:2px 8px;border-radius:999px;background:var(--tc-accent-soft);border:1px solid var(--tc-accent-border);color:var(--tc-accent);font-size:10.5px;font-weight:600;line-height:1.35}.tc-chat-ticket-title{margin:1px 0 0;font:600 15px/1.4 var(--tc-serif);letter-spacing:.03em;color:var(--tc-ink)}.tc-chat-ticket-meta{font-size:11.5px;line-height:1.45;color:var(--tc-muted);font-variant-numeric:tabular-nums}.tc-chat-ticket-seal{margin-top:2px;padding:7px 10px;border-radius:10px;background-color:var(--tc-accent-soft);background-image:radial-gradient(color-mix(in srgb,var(--tc-accent) 12%,transparent) 1px,transparent 1px);background-size:10px 10px;border:1px dashed var(--tc-accent-border);color:var(--tc-accent);font-size:11.5px;font-weight:600;line-height:1.45}.tc-chat-ticket-note{margin:2px 0 0;padding:8px 10px;border-radius:10px;background-color:var(--tc-card-alt);background-image:repeating-linear-gradient(to bottom,transparent 0 21px,color-mix(in srgb,var(--tc-line-strong) 42%,transparent) 21px 22px);border:1px solid var(--tc-line);color:var(--tc-ink-soft);font:400 13px/22px var(--tc-serif);white-space:pre-wrap}.tc-chat-ticket-foot{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:2px;padding-top:6px;border-top:1px dashed color-mix(in srgb,var(--tc-line) 72%,transparent);font-size:10.5px;color:var(--tc-muted)}.tc-chat-ticket-foot em{font-style:normal;font-weight:600;color:var(--tc-accent)}',ke='.qixi-chat-card{position:relative;width:18rem;overflow:hidden;border:1px solid rgba(196,210,255,.2);border-radius:24px;background:linear-gradient(155deg,#24143a,#16102d 58%,#0b0918);color:#fff4ee;box-shadow:0 18px 42px #13082347;font-family:Noto Sans SC,Microsoft YaHei,sans-serif}.qixi-chat-card__orbit{position:absolute;right:-2rem;top:-2.5rem;width:9rem;height:9rem;border:1px solid rgba(183,215,255,.22);border-radius:50%;box-shadow:0 0 45px #89abff14}.qixi-chat-card__moon{position:absolute;right:2rem;top:1.75rem;width:2.25rem;height:2.25rem;border-radius:50%;background:#fff6d8;box-shadow:0 0 24px #fff6d859}.qixi-chat-card__moon i{position:absolute;right:-.25rem;top:-.25rem;width:2.25rem;height:2.25rem;border-radius:50%;background:#24143a}.qixi-chat-card__body{position:relative;padding:1rem}.qixi-chat-card__eyebrow{color:#efca92;font-size:8px;font-weight:700;letter-spacing:.28em}.qixi-chat-card__title{margin-top:.5rem;font-family:"Noto Serif SC",Songti SC,serif;font-size:23px;line-height:1}.qixi-chat-card__en{margin-top:.32rem;color:#e0e4ff6e;font-size:8px;letter-spacing:.15em}.qixi-chat-card__summary{margin-top:1.25rem;padding:.8rem 0;border-top:1px solid rgba(224,228,255,.1);border-bottom:1px solid rgba(224,228,255,.1)}.qixi-chat-card__pair{display:flex;align-items:center;gap:.45rem;color:#ebeeffb8;font-size:10px}.qixi-chat-card__pair b{overflow:hidden;max-width:5.1rem;font-weight:500;text-overflow:ellipsis;white-space:nowrap}.qixi-chat-card__pair i{width:6px;height:6px;flex:none;border-radius:50%}.qixi-chat-card__pair i.is-user{background:#e8a7c3;box-shadow:0 0 8px #e8a7c3}.qixi-chat-card__pair i.is-char{background:#9fdcff;box-shadow:0 0 8px #9fdcff}.qixi-chat-card__pair span{height:1px;flex:1;background:linear-gradient(90deg,#e8a7c380,#9fdcff80)}.qixi-chat-card__summary p{margin:.7rem 0 0;color:#eff1ffb8;font-size:11px;line-height:1.65}.qixi-chat-card__stats{display:flex;justify-content:space-between;margin-top:.75rem;color:#e0e4ff66;font-size:9px}.qixi-chat-card__nodes{display:flex;flex-wrap:wrap;gap:.35rem;margin-top:.75rem}.qixi-chat-card__nodes span{padding:.22rem .48rem;border:1px solid rgba(224,228,255,.15);border-radius:999px;color:#e0e4ff8f;font-size:8px}.qixi-chat-card__footer{display:flex;align-items:center;justify-content:space-between;margin-top:1rem;padding-top:.75rem;border-top:1px solid rgba(224,228,255,.1);font-size:9px}.qixi-chat-card__footer>span{color:#efca92}.qixi-chat-card__footer time{color:#e0e4ff4d}',je=".sar-speech-switch{display:inline-flex;position:relative;z-index:2;align-items:center;justify-content:center;gap:6px;min-height:36px;max-width:100%;padding:5px 9px;background:transparent;color:inherit;border:0;border-radius:2px;font:10px/1.5 system-ui,sans-serif;letter-spacing:.3px;cursor:pointer;touch-action:manipulation;opacity:.72;transition:opacity .15s,background-color .15s}.sar-speech-switch strong{font-size:10px;font-weight:600}.sar-speech-switch span{opacity:.7}.sar-speech-switch:hover,.sar-speech-switch:focus-visible{opacity:1}.sar-speech-switch:focus-visible{outline:2px solid currentColor;outline-offset:3px}.sar-speech-switch strong{text-decoration:underline;text-decoration-style:dotted;text-underline-offset:4px}.sar-speech-switch[data-sar-view=truth] strong{text-decoration-style:solid}.sar-speech-switch svg{flex-shrink:0}.sar-chat-speech-control{position:relative;z-index:20;display:flex;justify-content:flex-end;margin-top:8px}.sar-date-speech-control{display:flex;justify-content:flex-end;margin:6px 0 14px}.sar-date-gal-speech-control{display:flex;justify-content:flex-end;color:#d1e1df;margin:0 0 4px}@media (prefers-reduced-motion:reduce){.sar-speech-switch{transition:none}}",i=()=>{},F=[{id:"preview-calm",name:"preview_calm",label:"安心",description:"一起待在店里，心慢慢静了下来。",emoji:"🍃",color:"#059669",intensity:2},{id:"preview-anticipation",name:"preview_anticipation",label:"期待见面",description:"想在下次见面时，把刚读完的书带给你。",emoji:"✨",color:"#d97706",intensity:2}],O=he.default;function Qe(m,p,n,f={}){var j,S,N,C,_,T,A,z,$,E,q,D,B,M,I;const t=se(m).parts,r=t.layout||{};if(n==="profile"||p.startsWith("profile-")){const a=p==="profile-settings"?"设定":p==="profile-schedule"?"日程":"当前",o={id:"profile-preview",name:"林遥",avatar:s,description:"旧书店的朋友",scheduleFeatureEnabled:!0,emotionConfig:{enabled:!0},activeBuffs:F},c={id:"preview",charId:o.id,date:"2026-09-26",generatedAt:0,slots:[{startTime:"09:00",activity:"整理书架",innerThought:"把靠窗的位置留给你。"},{startTime:"14:00",activity:"河边散步"}]};return{markup:b(e.jsx(ae,{preview:!0,character:o,schedule:c,initialTab:a,onClose:i,onSchedule:i,onPlayTheater:i,onMemory:i})),css:u+`
`+ve+`
.beauty-preview-body{display:grid;place-items:center;width:360px;height:`+(n?"360":"600")+`px;background:#e8e5eb}.beauty-preview-body .chat-profile-dialog{position:relative;inset:auto;max-height:95%}
`+(((j=t.profile)==null?void 0:j.customCss)||"")}}if(t.collaboration)return ue(t.collaboration,!!n);if(t.date||t.story){const a=K(t.date||t.story);return{markup:b(t.story?e.jsxs("main",{className:"meeting-reading flex flex-col","data-reading-preset":a.id,style:{height:n?360:600},children:[e.jsx("header",{className:"meeting-story-header border-b",children:e.jsxs("div",{className:"meeting-story-summary flex flex-col px-5 py-3",children:[e.jsx("strong",{className:"meeting-story-label",children:"你 · 角色：林遥"}),e.jsx("span",{className:"meeting-story-meta",children:"虚构剧场 · 共 1 层 · 1 层未归档"})]})}),e.jsx("div",{className:"meeting-reading-page flex-1 min-h-0 overflow-hidden px-5 py-4",children:e.jsxs("div",{className:"meeting-prose",children:[e.jsx("p",{children:"窗边的灯亮了，书页上留下了一小片暖色。"}),e.jsx("p",{children:"“今天读到哪里了？”"})]})}),e.jsxs("footer",{className:"meeting-story-footer border-t px-4 py-3",children:[e.jsxs("div",{className:"meeting-story-note mb-2 rounded-2xl border px-3 py-2",children:[e.jsx("strong",{className:"meeting-story-label block",children:"这轮关系备注 · 可选"}),e.jsx("span",{className:"meeting-story-meta",children:"先选择角色，再分别填写你对 TA 的变化"})]}),e.jsxs("div",{className:"meeting-story-composer flex items-end gap-2 rounded-2xl border p-2",children:[e.jsx("button",{type:"button",children:"继续"}),e.jsx("textarea",{className:"meeting-story-input min-w-0 flex-1 bg-transparent",rows:2,readOnly:!0,placeholder:"写下动作、对白……"}),e.jsx("button",{type:"button","aria-label":"推进",children:"➤"})]})]})]}):e.jsx("main",{className:"meeting-reading","data-reading-preset":a.id,children:e.jsxs("div",{className:"meeting-reading-page",style:{height:n?360:600,padding:"28px 24px",overflow:"hidden"},children:[e.jsxs("header",{style:{fontSize:11,opacity:.55,letterSpacing:3,marginBottom:32},children:["见面 · ",a.name]}),e.jsxs("div",{className:"meeting-prose",children:[e.jsx("p",{children:"窗边的灯亮了，书页上留下了一小片暖色。"}),e.jsx("p",{children:"“今天读到哪里了？”"}),e.jsx("p",{children:"他把书签夹好，往旁边挪了挪杯子。窗外的雨渐渐停了，只有屋檐还偶尔落下一滴水。"}),e.jsx("p",{children:"“刚好到这里。你呢？”"})]})]})})),css:u+`
`+X+`
`+Q(t.date||t.story)}}if(n==="journal"||p==="journal-app"){const a=((S=t.journal)==null?void 0:S.preset)||"original";return{markup:b(e.jsxs("main",{className:`sully-journal-root sully-journal-select h-full w-full bg-amber-50 flex flex-col font-light${a==="original"?"":` sully-journal-designed sully-journal-theme-${a}`}`,children:[e.jsx(xe,{preset:a,scene:"select"}),e.jsx("header",{className:"sully-journal-header border-b border-amber-100 bg-amber-50/80 relative z-20",children:e.jsxs("div",{className:"h-12 px-6 flex items-center justify-between",children:[e.jsx("span",{className:"sully-journal-back",children:"‹"}),e.jsx("b",{className:"sully-journal-header-title text-amber-900",children:"选择日记本"}),e.jsx("span",{children:"⋯"})]})}),e.jsx("div",{className:"sully-journal-notebook-grid p-6 grid grid-cols-2 gap-5 overflow-y-auto",children:["示例角色","另一本日记"].map(c=>e.jsxs("div",{className:"sully-journal-notebook aspect-[3/4] bg-white rounded-r-2xl rounded-l-md border-l-4 border-l-amber-800 shadow-lg p-4 flex flex-col items-center justify-center gap-3 relative overflow-hidden",children:[e.jsx("div",{className:"sully-journal-notebook-avatar w-16 h-16 rounded-full border border-amber-100 bg-amber-50",children:e.jsx("img",{src:s,className:"w-full h-full rounded-full object-cover",alt:"示例头像"})}),e.jsx("b",{className:"sully-journal-notebook-name text-amber-900 text-sm",children:c}),e.jsx("span",{className:"sully-journal-notebook-label text-[9px] text-amber-600",children:"JOURNAL"})]},c))})]})),css:`${u}
.beauty-preview-body{width:360px;height:${n?360:600}px;font:14px/1.5 system-ui;--app-font:system-ui;--chrome-top:0px}.sully-journal-root{position:relative;overflow:hidden}
${ce(t.journal)}
${le}`}}if(n==="schedule"||p==="schedule-card"){const a={id:"preview",charId:"preview",date:"2026-09-27",generatedAt:0,slots:[{startTime:"08:00",activity:"慢慢吃一顿早餐",description:"留一点时间给自己。",emoji:"☕"},{startTime:"10:00",activity:"去街角的书店",description:"挑一本喜欢的书，再写下今天的小计划。",emoji:"📖"},{startTime:"18:00",activity:"一起散步",description:"沿着熟悉的小路走走。",emoji:"🌿"}]};return{markup:b(e.jsx("div",{style:{padding:16},children:e.jsx(pe,{schedule:a,character:{id:"preview",name:"示例角色",avatar:s},theme:{hue:260,scheduleCardAppearance:t.schedule},previewNow:new Date(2026,8,27,10,30),compact:!!n})})),css:`${u}
.beauty-preview-body{width:360px;height:${n?360:600}px;overflow:auto;scrollbar-width:none;background:#f4f2f5;font:14px/1.5 system-ui;--app-font:system-ui;--safe-top:0px}
${((N=t.schedule)==null?void 0:N.customCss)||""}`}}const l=y.find(a=>a.id===p)||y[0],x=l.messages.flatMap(a=>{var c,g,R;const o=(c=f.transfers)==null?void 0:c[a.id];return!o||a.type!=="transfer"||(g=a.metadata)!=null&&g.receipt?[a]:[{...a,metadata:{...a.metadata,status:o}},{...a,id:-a.id,role:"user",metadata:{amount:(R=a.metadata)==null?void 0:R.amount,receipt:o}}]}),d=te(x,r.chatTimestampPosition==="below_avatar"),L=new Date(179038686e4),h=de(t.css||""),w=!!(h.shared||h.user||(C=t.bubbles)!=null&&C.user.avatarDecoration),k=!!(h.shared||h.ai||(_=t.bubbles)!=null&&_.ai.avatarDecoration),J=!!(h.shared&&!h.coupled&&!((T=t.bubbles)!=null&&T.user.avatarDecoration)&&!((A=t.bubbles)!=null&&A.ai.avatarDecoration))||!!(!h.shared&&!h.user&&!h.ai&&((z=t.bubbles)!=null&&z.user.avatarDecoration)&&t.bubbles.user.avatarDecoration===(($=t.bubbles)==null?void 0:$.ai.avatarDecoration)),P=w&&k&&!J,v=w&&!k?"user":"ai",V=b(n?e.jsxs("main",{className:`sully-chat-root sample-chat sample-part sample-part-${n}`,children:[n==="avatar"&&(P?e.jsx("div",{className:"sample-avatar sample-avatar-pair",style:{display:"flex",alignItems:"center",justifyContent:"center",gap:28},children:["ai","user"].map(a=>{var o;return e.jsx("div",{className:`sully-chat-message sully-chat-message-${a}`,children:e.jsxs("span",{className:"sully-chat-avatar-wrap",style:{position:"relative",display:"block",width:84,height:84},children:[e.jsx("img",{className:"sully-chat-message-avatar-img",src:s,alt:"示例头像",style:{width:"100%",height:"100%",borderRadius:"50%"}}),((o=t.bubbles)==null?void 0:o[a].avatarDecoration)&&e.jsx("img",{className:"sully-chat-avatar-frame",src:t.bubbles[a].avatarDecoration,alt:"",style:{position:"absolute",inset:0,width:"100%",height:"100%",objectFit:"contain"}})]})},a)})}):e.jsx("div",{className:`sample-avatar sully-chat-message sully-chat-message-${v}`,children:e.jsxs("span",{className:"sully-chat-avatar-wrap",style:{position:"relative",display:"block",width:100,height:100,margin:"auto"},children:[e.jsx("img",{className:"sully-chat-message-avatar-img",src:s,alt:"示例头像",style:{width:"100%",height:"100%",borderRadius:"50%"}}),((E=t.bubbles)==null?void 0:E[v].avatarDecoration)&&e.jsx("img",{className:"sully-chat-avatar-frame",src:t.bubbles[v].avatarDecoration,alt:"",style:{position:"absolute",inset:0,width:"100%",height:"100%",objectFit:"contain"}})]})})),n==="psyche"&&e.jsx("div",{className:"sample-psyche",children:e.jsx(re,{chain:"听到开门的声音，忽然想把刚才看到的那朵云也分享给你。",styleId:(q=t.psyche)==null?void 0:q.styleId,customColors:(D=t.psyche)==null?void 0:D.customColors})}),n==="bubbles"&&e.jsx("div",{className:"sully-chat-messages sample-bubbles",children:y.find(a=>a.id==="conversation").messages.map((a,o)=>e.jsx(G,{msg:a,activeTheme:t.bubbles||O,isFirstInGroup:o%2===0,isLastInGroup:o%2===1,charAvatar:s,userAvatar:s,charName:"示例角色",onLongPress:i,onReply:i,selectionMode:!1,isSelected:!1,onToggleSelect:i,showTimestamp:"never",suppressEntranceAnimation:!0},a.id))})]}):e.jsxs("main",{className:"sully-chat-root sample-chat",children:[e.jsx(ie,{selectionMode:!1,selectedCount:0,onCancelSelection:i,activeCharacter:{id:"whitebox-preview",name:"示例角色",avatar:s,activeBuffs:F},isTyping:!1,isSummarizing:!1,lastTokenUsage:1200,statusText:"在线",onClose:i,onTriggerAI:i,onShowCharsPanel:i,hideBuffs:r.chatHideHeaderBuffs??!1,headerStyle:r.chatHeaderStyle,avatarShape:r.chatAvatarShape,headerAlign:r.chatHeaderAlign,headerDensity:r.chatHeaderDensity,statusStyle:r.chatStatusStyle,chromeStyle:r.chatChromeStyle}),e.jsxs("div",{className:"sully-chat-messages sample-messages",children:[(l.id==="schedule"||l.id==="all")&&e.jsx(ge,{onDone:i,detail:{eventId:"preview",charId:"whitebox-preview",date:"2026-09-26",schedule:{},changes:[{startTime:"18:00",before:"整理房间",after:"一起散步"},{startTime:"20:00",before:"看书",after:"一起看电影"}]}}),x.map((a,o)=>{var c,g;return e.jsx("div",{"data-preview-message":a.id,style:{display:"contents"},children:e.jsx(G,{msg:a,isFirstInGroup:o===0||x[o-1].role!==a.role,isLastInGroup:o===x.length-1||x[o+1].role!==a.role,activeTheme:t.bubbles||O,charAvatar:s,userAvatar:s,charName:"示例角色",onLongPress:i,onReply:i,selectionMode:!1,isSelected:!1,onToggleSelect:i,avatarShape:r.chatAvatarShape,avatarSize:r.chatAvatarSize,avatarMode:r.chatAvatarMode,bubbleVariant:r.chatBubbleStyle,messageSpacing:r.chatMessageSpacing,showTimestamp:r.chatShowTimestamp,timestampPosition:r.chatTimestampPosition,avatarPlacement:r.chatAvatarPlacement,startsTimeSegment:d[o],timestampNow:L,toolTrace:r.chatHideToolTrace?void 0:be((c=a.metadata)==null?void 0:c.amsgToolTrace)||void 0,moduleAlign:r.chatModuleAlign,suppressEntranceAnimation:!0,thinkingChainOptions:t.psyche,previewExpanded:((g=f.psyche)==null?void 0:g[a.id])??l.expanded,previewTransferOpen:f.transferOpen===String(a.id),onResolveTransfer:i,voiceData:l.voicePlaying?{url:"data:audio/wav;base64,",originalText:"晚安，明天见。",spokenText:"晚安，明天见。"}:void 0,voiceLoading:l.voiceLoading,isVoicePlaying:l.voicePlaying,translationEnabled:!0,translationExpanded:!0})},a.id)})]}),e.jsx(oe,{onToggleVoice:i,input:"",setInput:i,isTyping:!1,selectionMode:!1,showPanel:f.panel?"actions":"none",previewActionsPage:f.actionsPage,setShowPanel:i,onSend:i,onDeleteSelected:i,selectedCount:0,emojis:[],onPanelAction:i,onImageSelect:i,isSummarizing:!1,onReroll:i,canReroll:!1,inputStyle:r.chatInputStyle,sendButtonStyle:r.chatSendButtonStyle,chromeStyle:r.chatChromeStyle})]})),U=(B=t.background)!=null&&B.image?`url(${JSON.stringify(t.background.image)}) center/cover`:"#f4f2f5";return{markup:V,css:`${u}
${ye}
${we}
${ke}
${je}
${ne}
 .beauty-preview-body{width:360px;height:600px;font:14px/1.6 system-ui;--app-font:system-ui;--safe-top:0px;--chrome-top:0px;--safe-bottom:0px;--primary-hue:265;--primary-sat:30%;--primary-lightness:60%;}
 .sample-chat{height:600px;display:flex;flex-direction:column;background:${U};overflow:hidden;position:relative;color:#38323e}
 .sample-messages{flex:1;min-height:0;overflow-y:auto;overflow-x:hidden;padding:16px 0 28px}
 .sample-chat .sully-schedule-change{transform:translateX(-50%)}
 ${l.id==="all"?".sample-chat .sully-schedule-change{position:relative;left:auto;top:auto;transform:none;margin:0 auto 16px}":""}
 ${fe(r)}
 .sample-chat{--sully-emoji-size:${{small:96,medium:128,large:160}[r.chatEmojiSize||"small"]}px}
 ${((M=t.psyche)==null?void 0:M.customCss)||""}
 ${H(t.css||"")}
 ${H(((I=t.bubbles)==null?void 0:I.customCss)||"")}
 ${me(t.css||"")}
 .sample-chat .sample-messages,.sample-chat .no-scrollbar{scrollbar-width:none!important;-ms-overflow-style:none}
 .sample-chat .sample-messages::-webkit-scrollbar,.sample-chat .no-scrollbar::-webkit-scrollbar{display:none!important;width:0;height:0}
 ${n?`.beauty-preview-body,.sample-chat.sample-part{height:${n==="psyche"?180:360}px}.sample-chat.sample-part{justify-content:center}.sample-psyche{width:calc(100% - 40px);margin:auto}.sample-bubbles{width:100%;padding:20px 0}.sample-part-psyche,.sample-part-bubbles{background:#f5f4f7}.sample-part .sully-chat-message-content{margin-left:0!important;margin-right:0!important;max-width:86%}.sample-part .sully-chat-message-avatar-slot{display:none}`:""}
 `}}export{Qe as renderChatDecorationSample};
