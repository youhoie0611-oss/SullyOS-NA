const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./BeautyPosterDialog-BhGiabZn.js","./vendor-react-oNaM0cDA.js","./main-CwIM5tut.js","./useLocalBackHandler-B7_g9Uxu.js","./vendor-capacitor-tLa2qWn0.js","./vendor-blob-store-t5gmMSH4.js","./vendor-zJ12PYBO.js","./userLocation-7oKaPVgJ.js","./friendFeed-D1lUTv7L.js","./cssImageAssets-B3U8v5gy.js","./store-Bd5yiBd3.js","./main-DIvnaXZm.css","./WhiteboxSoundEditor-BkZrBxZ9.js","./shareCardCanvas-CduCsR34.js","./WhiteboxSoundEditor-BZPezlkf.css","./BeautyCatalog-hFk8KMc9.js","./decorationLibrary-BO_Kdrrd.js","./exportGuard-B8a0gE6F.js","./BubbleMaker-D7vZ9s2B.js","./bubbleAppearance-DpdCHaH6.js"])))=>i.map(i=>d[i]);
import{_ as de}from"./vendor-capacitor-tLa2qWn0.js";import{cM as o,cL as Qa,aG as t}from"./vendor-react-oNaM0cDA.js";import{C as ze}from"./store-Bd5yiBd3.js";import{kX as Ia,l4 as Va,j4 as Lo,kO as Ma,hy as sr,gV as wr,N as Nt,g5 as kr,l1 as Xr,iq as Be,ex as Re,m as to,g as ne,l3 as jr,iJ as Er,i8 as Do,z as ao,ab as eo,aF as Oo,gY as Po}from"./useLocalBackHandler-B7_g9Uxu.js";import{portableCssImages as To,localizeCssImages as Fo}from"./cssImageAssets-B3U8v5gy.js";import{rW as ir,c6 as Xa,se as Io,rN as we,pK as Ho,oc as Go,qn as ce,wK as ye,up as te,uY as ke,wl as Mt,aU as je,so as qo,rA as We,i9 as $o,iP as Ua,lD as Ce,i8 as Wo,d5 as Ut,nl as Ve,qw as Ue,wJ as Wa,tj as Qe,fj as Vo,wj as Uo,fp as na,oJ as ie,N as Ja,qt as ro,cT as oo,aH as fa,O as ba,qu as Qo,ta as le,a0 as Ee,Y as Ra,b9 as Sr,sU as Le,iH as Ze,tM as Mr,_ as no,w0 as so,l as De,qo as Se,w as lr,wL as Ke,e6 as Ar,bZ as io,dy as lo,wM as Zo,q7 as Je,gI as Ko,op as Jo,pz as Yo,w5 as Xo,vW as tn,nT as Nr,pV as be,i7 as _r,i6 as Oe,ia as Pa,V as an,U as en,fq as Pe,$ as rn,pI as on,Z as nn,mn as me,lO as Te,qs as sn,lF as ln,ba as cn,b4 as dn,tX as pn,mW as un,pT as hn,jg as fn,qC as bn,q0 as zr,tL as mn,sN as xn,wG as Br,u5 as Fe,mv as gn,rp as yn,gW as Cn,gV as vn}from"./main-CwIM5tut.js";import{b as wn}from"./vendor-blob-store-t5gmMSH4.js";import{h as co,g as Ie,a as Aa,w as kn,b as jn,c as En,W as Sn,d as Rr,i as Mn,s as An}from"./WhiteboxSoundEditor-BkZrBxZ9.js";import{remixOrigin as Fa,originLabel as po,canEditDecoration as ma,readDecorationOrigin as Vt,canUpdateDecorationOriginal as Ya,combineDecorationOrigins as uo,deleteLibraryDecoration as ho,saveLibraryDecoration as se,saveLibraryDecorationWithList as fo,readLibraryDecorations as xe,saveLibraryDecorationBatch as Nn,writeDecorationOrigin as $a,replaceReceivedDecoration as _n,recoverWhiteboxBackground as zn,importedOrigin as Bn}from"./decorationLibrary-BO_Kdrrd.js";import{c as Lr}from"./exportGuard-B8a0gE6F.js";const Ye=o.createContext(null);function Rn(){const e=o.useContext(Ye),n=o.useRef(null);return o.useLayoutEffect(()=>{const i=n.current;return e!=null&&e.active||i==null||i.showModal(),()=>i==null?void 0:i.close()},[e==null?void 0:e.active]),{trial:e,dialog:n}}function N2({onReturn:e,onUse:n,onScroll:i}){const[s,g]=o.useState(null),[h,S]=o.useState(!1),[_,f]=o.useState(""),y=o.useRef(!1),k=o.useRef(null),A=o.useRef(0),j=()=>{y.current||e()};Ia(()=>(j(),!0),100),o.useLayoutEffect(()=>{const p=document.createElement("div");return p.style.setProperty("all","initial","important"),document.documentElement.append(p),g(p.attachShadow({mode:"open"})),()=>p.remove()},[]),o.useLayoutEffect(()=>{const p=k.current;return p==null||p.showModal(),()=>p==null?void 0:p.close()},[s]);const m=async()=>{if(!y.current){y.current=!0,S(!0),f("");try{await n()}catch(p){f(p instanceof Error?p.message:"应用失败，请重试")}finally{y.current=!1,S(!1)}}};return s&&Qa.createPortal(t.jsxs(t.Fragment,{children:[t.jsx("style",{children:`
      dialog { position:fixed; inset:0; margin:auto; width:max-content; max-width:min(85vw,320px); height:fit-content;
        box-sizing:border-box; padding:12px 16px; border:1px solid #ddd; border-radius:16px; background:#fff;
        color:#222; font:14px/1.4 system-ui,sans-serif; color-scheme:light; text-align:center; box-shadow:0 4px 24px #0003; }
      dialog::backdrop { background:transparent; touch-action:none; }
      strong { display:block; margin-bottom:8px; }
      button { font:inherit; padding:6px 14px; min-height:36px; border:0; border-radius:10px; background:#eee; color:#222; }
      button + button { margin-left:8px; background:#272727; color:white; }
      p { margin:6px 0; overflow-wrap:anywhere; color:#942d28; }
    `}),t.jsxs("dialog",{ref:k,"aria-label":"聊天装扮试用",onCancel:p=>{p.preventDefault(),j()},onWheel:p=>i(p.deltaY),onTouchStart:p=>{A.current=p.touches[0].clientY},onTouchMove:p=>{const l=p.touches[0].clientY;i(A.current-l),A.current=l},children:[t.jsx("strong",{role:"status",children:"试用中…"}),_&&t.jsx("p",{role:"alert",children:_}),t.jsx("button",{type:"button",disabled:h,onClick:j,children:"返回"}),t.jsx("button",{type:"button",disabled:h,onClick:()=>void m(),children:h?"应用中…":"使用"})]})]}),s)}const re=e=>!!e&&typeof e=="object"&&!Array.isArray(e),sa=e=>te(e).replace(/\/\*[\s\S]*?\*\//g,"").trim(),Dr=e=>!(e!=null&&e.src)||e.src==="none"?{src:"none"}:{src:e.src,volume:e.volume??.6},Or=e=>e&&{user:{borderRadius:20,opacity:1,...e.user},ai:{borderRadius:20,opacity:1,...e.ai},customCss:sa(e.customCss||"")},oe=(e,n)=>({...e,preset:(e==null?void 0:e.preset)||n,name:void 0,customCss:sa((e==null?void 0:e.customCss)||"")}),Pr=e=>({styleId:e.styleId,customCss:sa(e.customCss||""),...e.styleId==="custom"?{customColors:{bg:"#1f2937",accent:"#fbbf24",text:"#f1f5f9",...e.customColors}}:{}});function Ln(e,n,i,s,g,h){const S=new Map,_=l=>(S.has(l)||S.set(l,(async()=>{if(l.startsWith("blobref:"))return Lo(l);if(l.startsWith("blob:")||/^\/(?!\/)[^\s"\'<> {}]+$/.test(l)){const c=await fetch(l);if(!c.ok)throw Error("Local asset unavailable");return wn(await c.blob())}return l.includes("url(")&&l.includes("blobref:")?To(l):l})()),S.get(l)),f=async l=>{if(typeof l=="string")return _(l);if(Array.isArray(l))return Promise.all(l.map(f));if(re(l)){const c={};for(const b of Object.keys(l).sort())l[b]!==void 0&&(c[b]=await f(l[b]));return c}return l},y=async(l,c)=>l===c||JSON.stringify(await f(l))===JSON.stringify(await f(c)),k=(l,c)=>{const b=ir(l,c);return{layout:{...Xa,...Ho({...b,...c?Go(b,c.chatFineTune):{}})},background:{image:((c==null?void 0:c.chatBackground)??l.chatBackground)||null,style:b.chatBackgroundStyle||"plain"},sound:Dr(we(c==null?void 0:c.chromeCustomCss,c==null?void 0:c.chatSound,b.chatChromeCustomCss,l.chatSound)),css:[b.chatChromeCustomCss,c==null?void 0:c.chromeCustomCss].filter(Boolean).join(`
`),profile:(c==null?void 0:c.chatProfileAppearance)||l.chatProfileAppearance||{customCss:""},psyche:Pr(Io(l,c)),date:oe(c==null?void 0:c.dateAppearance,"none"),story:oe(l.storyAppearance,"none"),schedule:oe(l.scheduleCardAppearance,"original"),journal:oe(l.journalAppearance,"original")}},A={...k(e,n),bubbles:Or(i),...h?{collaboration:Va(h)}:{}},j=k({},void 0),m=new WeakMap,p=async l=>{var M,J,G,lt;if(!re(l))return"";const c=[];let b=0;if(l.format==="sullyos-chat-decoration"&&re(l.parts))for(const[D,R]of Object.entries(l.parts)){if(!(D in A))continue;let E=R,N=A[D];if(D==="collaboration"&&(E=Va(R),E={...E,customCss:sa(E.customCss)},N={...N,customCss:sa(N.customCss)}),D==="layout"&&(E={...Xa,...R}),D==="bubbles"&&(E=Or(R)),D==="sound"&&(E=Dr(R)),D==="psyche"&&(E=Pr(R)),["date","story","schedule","journal"].includes(D)&&(E=oe(R,D==="date"||D==="story"?"none":"original")),D==="bubbles"){const q=await y(E,N);if(!!!((M=E==null?void 0:E.user)!=null&&M.avatarDecoration||(J=E==null?void 0:E.ai)!=null&&J.avatarDecoration)){c.push(q);continue}let X=q;if(!X){for(const F of["user","ai"])if((G=E==null?void 0:E[F])!=null&&G.avatarDecoration&&((lt=N==null?void 0:N[F])!=null&&lt.avatarDecoration)&&await y(E[F].avatarDecoration,N[F].avatarDecoration)){X=!0;break}}c.push(q,X);continue}if(D==="css"){const q=String(R||""),et=[...q.matchAll(/\/\* sully-composer:(avatar|background) \*\/\n?([\s\S]*?)\/\* end-sully-composer:\1 \*\//g)],X=I=>I.replace(ye("avatar"),"").replace(ye("background"),""),F=!!(l.parts.layout||Object.keys(l.parts).filter(I=>I!=="css").length>1);if(et.length){const I=sa(X(q)),O=sa(X(String(N)));(I||F)&&c.push(await y(I,O));const $=ce(String(N)),x=ce(q);if(et.some(H=>H[1]==="avatar")){const H=(nt,ot)=>y(ke(sa(nt),"both").trim(),ke(sa(ot),"both").trim());if(F||x.user&&x.ai){const nt=x.shared??x.user??"",ot=x.shared??x.ai??"",ct=$.shared??$.user??"",dt=$.shared??$.ai??"";c.push(nt?!!ct&&await H(nt,ct):!ct),c.push(ot?!!dt&&await H(ot,dt):!dt)}else{const nt=x.shared||x.user||x.ai||"",ot=[$.shared,$.user,$.ai].filter(dt=>!!dt);let ct=!1;for(const dt of ot)if(await H(nt,dt)){ct=!0;break}c.push(ct)}}for(const H of et)if(H[1]==="background"){const nt=[...String(N).matchAll(ye("background"))].map(ot=>ot[1]).join(`
`);c.push(await y(sa(H[2]),sa(nt)))}continue}E=sa(q),N=sa(N)}const Y=await y(E,N);if(Y&&D in j&&await y(E,j[D])){b++;continue}c.push(Y)}else if(re(l.theme)){const D={...l.theme},R={};delete D.launcherWidgetImage;for(const E of Object.keys(D))R[E]=e[E];c.push(await y(D,R)),l.customIcons&&c.push(await y(l.customIcons,s))}return c.length?c.every(Boolean)?"使用中":c.some(Boolean)?"部分使用中":"":b?"使用中":""};return l=>re(l)?(m.has(l)||m.set(l,p(l).catch(()=>"")),m.get(l)):Promise.resolve("")}const Tr={library:"打开装扮收藏",maker:"打开装扮制作器",import:"导入装扮完成",apply:"应用装扮完成",save:"保存装扮完成",share:"分享装扮",submit:"提交美化审核",update:"更新本机装扮完成"},Fr={chat:"聊天装扮",appearance:"桌面主题",whitebox:"白框",bubbles:"气泡",avatar:"头像框",background:"聊天背景",psyche:"心象",sound:"提示音",collaboration:"协同工作",schedule:"日程表",journal:"交换日记",outfit:"搭配",file:"文件",image:"图片",css:"CSS",code:"分享码",catalog:"公开装扮库",new:"首次投稿",revision:"更新投稿"};function _t(e,n){!Object.prototype.hasOwnProperty.call(Tr,e)||typeof n!="string"||!Object.prototype.hasOwnProperty.call(Fr,n)||Ma(Tr[e],{分类:Fr[n]})}function Ir(e){e==="start"&&Ma("尝试保存白框预设"),e==="validation"&&Ma("白框预设保存失败",{阶段:"检查草稿"}),e==="write"&&Ma("白框预设保存失败",{阶段:"写入收藏"})}function Xe(e){e==="open"&&Ma("打开美化作者收件箱"),(e==="success"||e==="failure")&&Ma("拉取美化作者收件箱",{结果:e==="success"?"成功":"失败"})}function Hr(e){(e==="success"||e==="failure")&&Ma("撤回美化审核",{结果:e==="success"?"成功":"失败"})}const Dn="sullyos-chat-decoration",On=1,Pn="星轨 · 深空",Tn={layout:{chatAvatarMode:"grouped",chatAvatarShape:"circle",chatAvatarSize:"medium",chatAvatarVisibility:"both",chatAvatarPlacement:"beside",chatAvatarAlign:"top",chatBubbleStyle:"modern",chatMessageSpacing:"spacious",chatShowTimestamp:"always",chatHeaderStyle:"default",chatInputStyle:"rounded",chatChromeStyle:"soft",chatHeaderAlign:"left",chatHeaderDensity:"default",chatStatusStyle:"subtle",chatSendButtonStyle:"circle",chatModuleAlign:"center",chatHideHeaderBuffs:!1},bubbles:{id:"acid-orbit",name:"酸性星轨",type:"custom",user:{textColor:"#25223f",backgroundColor:"#d4c8f6",borderRadius:21,opacity:1,tailMode:"none",voiceBarBg:"#292b41",voiceBarActiveBg:"#47405f",voiceBarBtnColor:"#c4b0ff",voiceBarWaveColor:"#e2d6ff",voiceBarTextColor:"#f4efff"},ai:{textColor:"#f1edff",backgroundColor:"#292b40",borderRadius:21,opacity:1,tailMode:"none",voiceBarBg:"#292b41",voiceBarActiveBg:"#47405f",voiceBarBtnColor:"#c4b0ff",voiceBarWaveColor:"#e2d6ff",voiceBarTextColor:"#f4efff"}},background:{image:null,style:"plain"},psyche:{styleId:"stellar"},css:`/* ACID ORBIT / 酸性星轨 — SullyOS 完整聊天装扮
   银白细框 · 液态冷紫 · 深空。所有素材均为本地 CSS，无外链。
   导入 JSON 获得配套气泡与布局；CSS 也可独立粘贴至白框编辑器。 */
.sully-chat-root {
  --acid-ink: #10121f;
  --acid-text: #f0edff;
  --acid-muted: #bcb6d9;
  --acid-line: rgba(231,224,255,.43);
  --acid-violet: #c2b0ff;
  color: #f0edff !important;
  background-color: #10121f !important;
  background-image:
    radial-gradient(ellipse at 0% 82%, #8578d752, transparent 43%),
    radial-gradient(ellipse at 105% 12%, #787fd64a, transparent 39%),
    radial-gradient(circle at 32% 18%, #f4edff99 0 .7px, transparent 1px),
    radial-gradient(circle at 78% 61%, #c7bdff99 0 .6px, transparent 1px),
    radial-gradient(circle at 48% 79%, #f7edff66 0 .5px, transparent 1px),
    linear-gradient(155deg, #11131f, #171829 62%, #23253c) !important;
  background-size: auto, auto, 113px 157px, 163px 211px, 79px 131px, auto !important;
  font-family: "PingFang SC", "Microsoft YaHei", system-ui, sans-serif;
}
.sully-chat-header {
  padding-bottom: 27px !important;
  background: linear-gradient(115deg, #171927ed, #292b43e8) !important;
  color: #f0edff !important;
  border-bottom: 1px solid #e6deff4f !important;
  box-shadow: 0 8px 28px #00000026, inset 0 -1px #ffffff0a !important;
  overflow: visible !important;
}
.sully-chat-header::after {
  content: "ACID ORBIT  /  PRIVATE FREQUENCY";
  position: absolute; left: 18px; bottom: 7px; color: #c9c1e6;
  font: 8px/1.5 ui-monospace, monospace; letter-spacing: .22em;
  pointer-events: none;
}
.sully-chat-name { color: #f5f1ff !important; letter-spacing: .06em; }
.sully-chat-status, .sully-chat-token { color: #c3badf !important; }
.sully-chat-token { background: #d3c2ff16 !important; border: 1px solid #d3c2ff33 !important; }
.sully-chat-back, .sully-chat-trigger {
  color: #f3edff !important; background: #dbceff12 !important;
  border: 1px solid #d8cbff40 !important; border-radius: 50% !important;
}
.sully-chat-avatar, .sully-chat-message-avatar-img {
  border: 1px solid #efe9ffc9 !important;
  box-shadow: 0 0 0 3px #c6b3ff12, 0 0 15px #bba2ff2b !important;
}
.sully-chat-avatar-wrap { overflow: visible !important; }
.sully-chat-avatar-wrap::after {
  content: "✧"; position: absolute; right: -5px; bottom: -8px;
  color: #f3edff; font-size: 23px; line-height: 1;
  text-shadow: 0 0 9px #bba2ff; pointer-events: none;
}
.sully-chat-buffs button {
  color: #ded4ff !important; background: #b69ae915 !important;
  border: 1px solid #cbbcf536 !important; box-shadow: none !important;
}
.sully-chat-message { color: #c4bddb; }
.sully-chat-message-content { min-width: 0; }
.sully-chat-message-sender { color: #c9c1e4 !important; letter-spacing: .05em; }
.sully-bubble-ai, .sully-bubble-user {
  position: relative; border: 1px solid #e4dbff6b !important;
  padding: 12px 16px !important; font-size: 14px; line-height: 1.8;
  overflow-wrap: anywhere; word-break: normal;
  box-shadow: inset 0 1px 0 #ffffff2e, inset 0 -5px 15px #a79add10, 0 5px 20px #00000020 !important;
}
.sully-bubble-ai {
  color: #f1edff !important;
  background: linear-gradient(135deg, #383b53e8, #202332eb 70%, #3e3b58df) !important;
  border-radius: 5px 21px 21px 21px !important;
}
.sully-bubble-user {
  color: #25223f !important;
  background: linear-gradient(120deg, #eee7ff, #bfb3e9 68%, #d8cefa) !important;
  border-color: #f9f5ffd9 !important;
  border-radius: 21px 5px 21px 21px !important;
  box-shadow: inset 0 1px 4px #ffffffa8, 0 0 19px #b69aff26 !important;
}
.sully-bubble-ai::before, .sully-bubble-user::before { content: none !important; }
.sully-bubble-group-last::after {
  content: "✦"; position: absolute; bottom: -8px; right: 9px;
  color: #fff5ff; font: 16px/1 serif; text-shadow: 0 0 8px #a98bff;
  pointer-events: none;
}
.sully-emoji-msg { object-fit: contain; }
.sully-chat-system, .sully-chat-interaction {
  color: #cfc5ea !important; background: #171828b8 !important;
  border: 1px solid #d6c8ff2b !important; border-radius: 12px !important;
}
/* 语音：播放、等待、字幕共用同一套银紫材质。 */
.sully-voice-bar {
  color: #f4efff !important;
  background: linear-gradient(110deg, #34344f, #202236) !important;
  border: 1px solid #ddd2ff8a !important; border-radius: 22px !important;
  box-shadow: inset 0 0 14px #d5c7ff19, 0 0 12px #b9a1ff13 !important;
  min-height: 43px;
}
.sully-voice-bar-button {
  color: #fff !important; background: linear-gradient(140deg, #b4a0f3, #7764bc) !important;
  border: 1px solid #eadfff99; box-shadow: 0 0 11px #b69cf54d !important;
}
.sully-voice-bar-wave-segment { background: #e2d6ff !important; }
.sully-voice-bar-toggle { color: #eee4ff !important; background: #eee4ff1f !important; }
.sully-voice-bar-transcript {
  color: #e4daff !important; background: #1b1c31 !important;
  border: 1px solid #c9b6ff40; border-radius: 12px !important; overflow-wrap: anywhere;
}
/* 转账：状态保留原文字，另以边线区分。 */
.sully-chat-transfer-card, .sully-chat-transfer-receipt {
  color: #f3edff !important;
  background: radial-gradient(ellipse at 105% 105%, #c4aaff65, transparent 60%), linear-gradient(135deg, #57517b, #30364f 55%, #51486d) !important;
  border: 1px solid #e2d5ffb8 !important; border-radius: 22px 6px 22px 6px !important;
  box-shadow: inset 0 0 18px #dfceff21, 0 0 18px #bca3ff24 !important;
  max-width: 100%; overflow-wrap: anywhere;
}
.sully-chat-transfer-card { padding: 18px !important; }
.sully-chat-transfer-header { padding-bottom: 10px; border-bottom: 1px solid #ecdeff30; }
.sully-chat-transfer-brand { color: #f1eaff !important; letter-spacing: .1em; font-size: 11px !important; }
.sully-chat-transfer-icon {
  color: #faf5ff !important; background: #d6c6ff24 !important;
  border: 1px solid #e5d4ff7a; box-shadow: 0 0 15px #baa0ff35;
}
.sully-chat-transfer-watermark { color: #e5d8ff !important; opacity: .14 !important; transform: rotate(-16deg); }
.sully-chat-transfer-amount { color: #fbf6ff !important; font-variant-numeric: tabular-nums; letter-spacing: .02em !important; }
.sully-chat-transfer-card .sully-chat-transfer-amount { font-size: 29px !important; font-weight: 500 !important; margin: 13px 0 9px !important; }
.sully-chat-transfer-note {
  color: #e1d5f5 !important; white-space: normal !important;
  overflow: visible !important; overflow-wrap: anywhere; font-size: 12px !important;
}
.sully-chat-transfer-recipient { color: #dbd0ef !important; }
.sully-chat-transfer-status { color: #fff2ff !important; background: #e2d4ff20 !important; border-radius: 5px !important; }
.sully-chat-transfer-card[data-status="accepted"], .sully-chat-transfer-receipt[data-status="accepted"] { border-color: #bce5df !important; }
.sully-chat-transfer-card[data-status="returned"], .sully-chat-transfer-receipt[data-status="returned"] { border-color: #b5b3c6 !important; background: linear-gradient(135deg, #454458, #292c3e) !important; }
.sully-chat-transfer-overlay { background: #0a0b19bf !important; }
.sully-chat-transfer-dialog { background: #232438 !important; color: #f0eaff !important; border: 1px solid #d3c4ff91; }
.sully-chat-transfer-dialog div, .sully-chat-transfer-dialog span { background: transparent !important; color: inherit !important; }
.sully-chat-transfer-dialog button { background: #3c3b55 !important; color: #f3edff !important; border: 1px solid #d6c7ff70; min-height: 44px; }
.sully-chat-transfer-dialog .sully-chat-transfer-accept { background: linear-gradient(120deg, #d9c7ff, #ac9bdd) !important; color: #231e39 !important; }
/* 心象：保留原有折叠/展开，不覆盖其交互结构。 */
.sully-psyche-card {
  background: linear-gradient(125deg, #24253cf5, #171c2bf5) !important;
  color: #e9e1ff !important; border: 1px solid #d2c4ff6b !important;
  border-radius: 4px 20px 4px 20px !important;
  box-shadow: inset 3px 0 #c6afff80, 0 0 20px #a89ade14 !important;
}
.sully-psyche-title, .sully-psyche-subtitle { color: #d5c3ff !important; letter-spacing: .16em !important; }
.sully-psyche-preview, .sully-psyche-body { color: #ddd4f1 !important; line-height: 1.9 !important; overflow-wrap: anywhere; }
/* 用户要求全套 card：所有已开放种类统一外壳。HTML 沙盒内容保持自身样式。 */
.sully-chat-card[data-card-kind] {
  --sully-card-background: linear-gradient(135deg, #32344beF, #1d2235f5);
  --sully-card-color: #ece5ff;
  --sully-card-border: 1px solid #ddd0ff80;
  --sully-card-radius: 18px 5px 18px 5px;
  --sully-card-shadow: inset 0 1px 0 #fff2, 0 6px 22px #0002;
}
.sully-chat-card[data-card-kind] .sully-chat-card-surface { overflow: visible; }
.sully-chat-card[data-card-kind]:not(:where([data-card-kind="transfer"], [data-card-kind="html_card"], [data-card-variant="qixi_event_card"], [data-card-variant="like520_card"])) .sully-chat-card-content :is(div,section,article,header,footer,button,a,p,span,h2,h3,h4,h5,small,strong,b,label,li,blockquote,details,summary,pre) {
  background-color: transparent !important; background-image: none !important;
  color: #e6dff6 !important; border-color: #d1c0f43b !important;
}
.sully-chat-card[data-card-kind]:not(:where([data-card-kind="transfer"], [data-card-kind="html_card"], [data-card-variant="qixi_event_card"], [data-card-variant="like520_card"])) .sully-chat-card-content .sully-chat-qr-surface {
  background-color: #ffffff !important;
}
.sully-chat-card[data-card-kind]:not(:where([data-card-kind="transfer"], [data-card-kind="html_card"], [data-card-variant="qixi_event_card"], [data-card-variant="like520_card"])) .sully-chat-card-content .sully-chat-meter-fill {
  background-color: #c9b1bd !important;
}
.sully-chat-card[data-card-kind]:not(:where([data-card-kind="transfer"], [data-card-kind="html_card"], [data-card-variant="qixi_event_card"], [data-card-variant="like520_card"])) .sully-chat-card-content :is(h2,h3,h4,h5,strong,b) { color: #fff4ff !important; }
.sully-chat-card[data-card-kind] .sully-chat-card-content button {
  border-radius: 9px !important;
}
.sully-chat-card[data-card-kind="transfer"] { --sully-card-background: transparent; --sully-card-border: 0; --sully-card-shadow: none; }
.sully-chat-card[data-card-kind="transfer"] .sully-chat-card-surface { overflow: visible; }
.sully-chat-card[data-card-kind="music_card"] { --sully-card-background: linear-gradient(125deg, #514567, #23263f 70%); }
.sully-chat-card[data-card-kind="score_card"] { --sully-card-background: linear-gradient(120deg, #34344a, #49405d); }
.sully-chat-card[data-card-kind="world_card"], .sully-chat-card[data-card-kind="vr_card"] { --sully-card-background: radial-gradient(ellipse at top right, #71729270, transparent), #202737; }
.sully-collaboration-file { color: #f2ebff !important; background: transparent !important; border-color: #d2c3ff70 !important; border-radius: 16px !important; }
.sully-collaboration-file-icon { color: #d9c6ff !important; }
.sully-collaboration-file-name { color: #f6efff !important; overflow-wrap: anywhere; }
.sully-collaboration-file-detail, .sully-collaboration-file-meta { color: #bdb3d6 !important; }
.sully-collaboration-file-action { color: #f3eaff !important; border: 1px solid #c9b2ff66; border-radius: 9px; }
.sully-schedule-change { color: #e7dcff !important; background: #2c2b42 !important; border: 1px solid #d5c2ff6b !important; }
/* 输入区保留应用的 safe-bottom，不固定高度、不盖住功能面板。 */
.sully-chat-inputbar { color: #e9e2ff !important; background: linear-gradient(0deg, #25273bf5, #171b2df5) !important; border-top: 1px solid #ded2ff45 !important; }
.sully-chat-composer { gap: 8px !important; }
.sully-chat-input-wrap {
  background: #d5c6ff0e !important; border: 1px solid #e2d5ff75 !important;
  border-radius: 25px !important; box-shadow: inset 0 0 14px #bbafff12 !important;
}
.sully-chat-textarea { color: #f0e9ff !important; background: transparent !important; font-size: 16px !important; caret-color: #dccbff; }
.sully-chat-textarea::placeholder { color: #afa6c9 !important; }
.sully-chat-actions-button { color: #ede4ff !important; background: #b6a2eb14 !important; border: 1px solid #d3c2ff73 !important; border-radius: 50% !important; }
.sully-chat-send-button {
  color: #fffaff !important; background: linear-gradient(135deg, #c0b0f0, #7866b8) !important;
  border: 1px solid #e1d6ffbf !important; box-shadow: inset 0 0 9px #fff4, 0 0 17px #aa8eff52 !important;
}
.sully-chat-panel, .sully-chat-emoji-suggestions, .sully-chat-auto-reply { background: #242638 !important; color: #e7def7 !important; border-color: #c1addc4d !important; }
.sully-chat-panel button:not(:where(.sully-chat-page-dot, .sully-chat-bubble-danger)) { color: #e7def7 !important; background: #d3c3ff12 !important; border-color: #d3c3ff40 !important; }
.sully-chat-panel button div:not(.sully-chat-badge-dot), .sully-chat-panel button span:not(.sully-chat-swatch-dot):not(.sully-chat-badge-dot) { color: inherit !important; background-color: transparent !important; }
.sully-chat-panel .sully-chat-bubble-search { color: #e7def7 !important; background: #191b2b !important; border-color: #d3c3ff40 !important; }
.sully-chat-panel .sully-chat-bubble-search::placeholder { color: #9c92b8 !important; }
.sully-chat-panel .sully-chat-bubble-pill { background: #d3c3ff12 !important; border-color: #d3c3ff40 !important; color: #e7def7 !important; }
.sully-chat-panel .sully-chat-bubble-pill button:not(:where(.sully-chat-bubble-danger)) { color: inherit !important; background: transparent !important; border-color: transparent !important; }
.sully-chat-panel .sully-chat-bubble-pill[data-active="true"], .sully-chat-panel .sully-chat-bubble-chip[data-active="true"] { background: #6d5aa8 !important; border-color: #cbb8ff !important; color: #ffffff !important; }
.sully-chat-panel .sully-chat-bubble-danger { background: #dc2626 !important; color: #ffffff !important; border-color: #f87171 !important; }
.sully-chat-panel .sully-chat-page-dot { background: #d3c3ff40 !important; border: 0 !important; padding: 0 !important; }
.sully-chat-panel .sully-chat-page-dot[data-active="true"] { background: #dccbff !important; }
.sully-chat-root :is(button,a,textarea):not(:where(.sully-chat-textarea)):focus-visible { outline: 2px solid #e4d1ff !important; outline-offset: 3px; }
.sully-chat-textarea:focus { outline: none; }
.sully-chat-root .sully-chat-input-wrap:focus-within { border-color: currentColor !important; }
.sully-chat-send-button, .sully-chat-actions-button, .sully-chat-transfer-card { transition: transform .18s ease, box-shadow .18s ease !important; }
@media (hover:hover) {
  .sully-chat-send-button:hover, .sully-chat-actions-button:hover { transform: translateY(-2px); }
  .sully-chat-transfer-card:hover { transform: translateY(-2px); box-shadow: inset 0 0 18px #dfceff21, 0 0 24px #bca3ff45 !important; }
}
@media (prefers-reduced-motion:reduce) {
  .sully-chat-root :is(button,a), .sully-chat-transfer-card, .sully-voice-bar-wave-segment { animation: none !important; transition: none !important; }
}

/* SECOND CONTACT — 非对称轨道通讯舱。 */
.sully-chat-root {
  background-image:
    url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='430' height='860' viewBox='0 0 430 860'%3E%3Cg fill='none' stroke='%23c9b7fc' stroke-opacity='.22'%3E%3Cellipse cx='378' cy='358' rx='103' ry='346' transform='rotate(32 378 358)'/%3E%3Cellipse cx='378' cy='358' rx='113' ry='358' transform='rotate(32 378 358)'/%3E%3Cpath d='M16 0V860M414 0V860M0 718H430' stroke-dasharray='2 9'/%3E%3C/g%3E%3Cg fill='%23e7d6ff' fill-opacity='.5'%3E%3Cpath d='M337 87l3 16 15 3-15 3-3 16-3-16-15-3 15-3zM47 641l2 11 11 2-11 2-2 11-2-11-11-2 11-2z'/%3E%3C/g%3E%3C/svg%3E"),
    radial-gradient(ellipse at 104% 52%, #b6a1f340, transparent 48%),
    radial-gradient(ellipse at -5% 89%, #76679a4d, transparent 42%),
    linear-gradient(148deg, #0d0e17, #202031 75%, #171822) !important;
  background-size: 100% auto, auto, auto, auto !important;
}
.sully-chat-header {
  position: relative !important; isolation: isolate;
  padding-top: calc(var(--safe-top, 0px) + 86px) !important;
  padding-bottom: 24px !important;
  background: linear-gradient(165deg, #c7b8e51a, #0d0e19d9 72%) !important;
  border-bottom: 1px solid #ddd3ec9c !important;
  border-radius: 0 0 34px 0 !important;
}
.sully-chat-header::before {
  content: "Acid Orbit"; position: absolute; left: 19px;
  top: calc(var(--safe-top, 0px) + 8px); right: 12px; height: 69px;
  color: #e5ddf1; font: italic 55px/.98 Georgia, "Times New Roman", serif;
  letter-spacing: -4px; padding: 3px 0 10px;
  border-bottom: 1px solid #d5c4ee42;
  text-shadow: 1px 1px #17131f, -1px -1px #fff8, 0 0 28px #b497ff40;
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='116' height='72' viewBox='0 0 116 72'%3E%3Cg fill='none' stroke='%23dfd5f6'%3E%3Cellipse cx='61' cy='36' rx='52' ry='15' transform='rotate(-32 61 36)'/%3E%3Cellipse cx='61' cy='36' rx='25' ry='30' transform='rotate(28 61 36)'/%3E%3C/g%3E%3Cpath fill='%23f7edff' d='M61 9l4 22 20 5-20 4-4 24-4-24-20-4 20-5z'/%3E%3C/svg%3E") right center/100px 64px no-repeat;
  pointer-events: none;
}
.sully-chat-header::after { content: "◈  PRIVATE LINK     /     ACID ORBIT"; left: 20px; font-size: 7px; letter-spacing: .26em; }
.sully-chat-name { font-size: 18px !important; letter-spacing: .15em; }
.sully-chat-back, .sully-chat-trigger { border-radius: 3px 12px 3px 12px !important; }
.sully-chat-buffs button { border-radius: 2px !important; }
/* 与气泡实际顶边严格对齐，覆盖布局微调中的 top:-.5rem。 */
.sully-chat-root .sully-chat-message-ai > .sully-chat-message-avatar-slot,
.sully-chat-root .sully-chat-message-user > .sully-chat-message-avatar-slot {
  top: 0 !important; bottom: auto !important; transform: none !important;
}
.sully-chat-avatar-wrap::before {
  content: ""; position: absolute; inset: -4px;
  border: 1px solid #cbb9e67d; border-radius: 4px 13px 4px 13px;
  transform: rotate(-9deg); pointer-events: none;
}
.sully-chat-avatar-wrap::after { content: "+"; bottom: -5px; right: -6px; font: 16px/1 monospace; }
.sully-chat-message-avatar-img { border-radius: 3px 10px 3px 10px !important; }
.sully-chat-message-content { overflow: visible; }
.sully-bubble-ai, .sully-bubble-user { padding: 13px 16px !important; border-width: 1px !important; }
.sully-bubble-ai {
  border-radius: 0 22px 3px 16px !important;
  border-color: #ded3f79e !important;
  background: linear-gradient(113deg, #b7a6d02b, #222332e8 37%, #393343df) !important;
  box-shadow: inset 3px 0 #e1d5f73d, inset 0 1px #fff3, 5px 5px 0 #b19ad410 !important;
}
.sully-bubble-user {
  border-radius: 22px 0 16px 3px !important;
  background: linear-gradient(112deg, #f0e8f7, #bfacd9 60%, #e9ddf5 100%) !important;
  box-shadow: inset -3px 0 #fff8, 4px 4px 0 #c7afe520 !important;
}
.sully-bubble-group-last::after {
  content: "✳"; right: -7px; bottom: -10px; font-size: 23px;
  color: #e8d9ff; text-shadow: 1px 1px #5c4777, 0 0 11px #af8ae3;
}
.sully-voice-bar { border-radius: 2px 20px 2px 20px !important; box-shadow: 3px 3px 0 #c4a8e62b !important; }
.sully-chat-message:not(:has(.sully-bubble-ai, .sully-bubble-user)) .sully-voice-bar-shell { margin-top: 0 !important; }
.sully-voice-bar-wave-segment { min-height: 3px; }
/* 银紫票券：信息在左，切割轨道和微型印字留在右侧。 */
.sully-chat-transfer-card {
  border-radius: 2px 26px 2px 26px !important;
  padding: 17px 18px 15px !important;
  background:
    repeating-linear-gradient(90deg, #ddd0f529 0 1px, transparent 1px 4px) right 15px bottom 15px/32px 20px no-repeat,
    radial-gradient(ellipse at 106% 9%, #efdeff70, transparent 52%),
    linear-gradient(122deg, #73647e, #343240 53%, #9985ad) !important;
  border-color: #f3e1ffba !important;
  box-shadow: inset 0 1px #fff8, 5px 5px 0 #100f19, 6px 6px 0 #d1bcea70 !important;
}
.sully-chat-transfer-card::before {
  content: ""; position: absolute; width: 150px; height: 60px;
  right: -45px; top: 25px; transform: rotate(-50deg);
  border: 1px solid #f1dcff66; border-radius: 50%;
  box-shadow: 0 0 0 7px #d6baec12, 0 0 0 8px #ebd2ff36; pointer-events: none;
}
.sully-chat-transfer-card::after {
  content: "ORBIT / TRANSFER"; display: block; margin-top: 14px; padding-top: 8px;
  border-top: 1px dashed #ecd9fc77; color: #e5d5f0;
  font: 7px/1.4 ui-monospace, monospace; letter-spacing: .18em; pointer-events: none;
}
.sully-chat-transfer-card .sully-chat-transfer-amount { font: 36px/1.2 Georgia,serif !important; letter-spacing: -1px !important; }
.sully-chat-transfer-header { border-bottom-style: dashed; }
.sully-chat-transfer-icon { border-radius: 2px 9px 2px 9px !important; }
.sully-chat-transfer-watermark { opacity: .09 !important; }
.sully-chat-transfer-status { padding: 2px 7px !important; border: 1px solid #ede0ff66; border-radius: 0 !important; }
.sully-chat-transfer-receipt { border-radius: 2px 14px 2px 14px !important; border-left-width: 3px !important; }
.sully-psyche-card { border-radius: 0 25px 0 15px !important; border-left: 3px double #e2c7ff !important; }
.sully-chat-card[data-card-kind]:not([data-card-kind="transfer"]) {
  --sully-card-radius: 2px 23px 2px 14px;
  --sully-card-border: 1px solid #dac4eb96;
  --sully-card-shadow: 4px 4px 0 #100f19, 5px 5px 0 #baa2d03d;
}
.sully-chat-card[data-card-kind]:not([data-card-kind="transfer"]) .sully-chat-card-surface { border-top: 3px double #dcc9eb99; }
.sully-chat-inputbar { border-radius: 24px 0 0 0; border-top: 1px solid #dfc9f394 !important; background: linear-gradient(105deg,#383040f5,#151622fa) !important; }
.sully-chat-input-wrap { border-radius: 2px 18px 2px 18px !important; border-bottom: 3px double #d9c6ef99 !important; }
.sully-chat-actions-button, .sully-chat-send-button { border-radius: 3px 13px 3px 13px !important; }
.sully-chat-send-button { background: linear-gradient(135deg,#ece1fa,#ad92ce 55%,#635279) !important; box-shadow: 3px 3px 0 #a58cbd36 !important; }
/* 日程修改回执：明确覆盖默认浅色主题的每个文字层。 */
.sully-schedule-change {
  color: #f3edff !important; background: #252335 !important;
  border: 1px solid #d6c2ef !important; border-radius: 2px 20px 2px 16px !important;
  box-shadow: 0 10px 30px #08071180, inset 3px 0 #c4a9e6 !important;
  padding: 13px !important;
}
.sully-schedule-change-kicker { color: #f3edff !important; font-size: 12px !important; }
.sully-schedule-change-count { color: #d1c5e0 !important; font-size: 11px !important; }
.sully-schedule-change-mark { color: #241d32 !important; background: #d8c2f2 !important; border-radius: 2px 8px 2px 8px !important; }
.sully-schedule-change-row {
  background: #363145 !important; border: 1px solid #b89ecb40;
  border-radius: 3px 10px 3px 10px !important;
  grid-template-columns: 42px minmax(0,1fr) 14px minmax(0,1.15fr) !important;
  padding: 8px 7px !important;
}
.sully-schedule-change-time { color: #e2cafa !important; font-size: 11px !important; font-variant-numeric: tabular-nums; }
.sully-schedule-change-before { color: #c5b9d3 !important; text-decoration-color: #b4a2c7 !important; }
.sully-schedule-change-arrow { color: #dec4fa !important; }
.sully-schedule-change-after { color: #fff4ff !important; font-weight: 700 !important; }
.sully-schedule-change-before, .sully-schedule-change-after {
  font-size: 12px !important; line-height: 1.65 !important;
  white-space: normal !important; overflow-wrap: anywhere; overflow: visible !important;
}
.sully-schedule-change-shine { display: none !important; }

/* 参考图版：无英文顶栏，圆润玻璃与蓝紫星云。 */
.sully-chat-root {
  background-color: #111522 !important;
  background-image:
    radial-gradient(ellipse at 64% 38%, #d1b6d16b, transparent 23%),
    radial-gradient(ellipse at 72% 26%, #8295f075, transparent 29%),
    radial-gradient(ellipse at 50% 64%, #758cdc63, transparent 28%),
    radial-gradient(ellipse at 12% 108%, #b5c0ff96, transparent 38%),
    radial-gradient(ellipse at 108% 88%, #cbb4dc96, transparent 29%),
    url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='290'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.82' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Cpath fill='%23aab8e9' opacity='.16' filter='url(%23n)' d='M0 0h240v290H0z'/%3E%3Cg fill='%23e9e4ff'%3E%3Ccircle cx='19' cy='36' r='.65'/%3E%3Ccircle cx='137' cy='84' r='.55'/%3E%3Ccircle cx='204' cy='237' r='.9'/%3E%3Ccircle cx='92' cy='179' r='.7'/%3E%3Ccircle cx='38' cy='252' r='.45'/%3E%3Cpath opacity='.65' d='M193 39l1 6 6 1-6 1-1 6-1-6-6-1 6-1z'/%3E%3C/g%3E%3C/svg%3E"),
    linear-gradient(145deg,#10131e,#181d30 68%,#222d48) !important;
  background-size: auto,auto,auto,auto,auto,240px 290px,auto !important;
}
.sully-chat-header {
  padding-top: calc(var(--safe-top, 0px) + 17px) !important;
  padding-bottom: 17px !important;
  background: linear-gradient(120deg,#151929e8,#393e678c) !important;
  border: 1px solid #c8beff80 !important; border-top: 0 !important;
  border-radius: 0 0 25px 25px !important;
  box-shadow: inset 0 -1px 1px #e3d8ff73,0 4px 16px #a58bfc1c !important;
}
.sully-chat-header::before, .sully-chat-header::after { content: none !important; }
.sully-chat-name { color:#f4edff !important; font-size:20px !important; letter-spacing:.025em !important; }
.sully-chat-name::after { content:" ✦"; color:#e4d5ff; text-shadow:0 0 10px #c2a8ff; pointer-events:none; }
.sully-chat-avatar { width:48px !important; height:48px !important; border-radius:50% !important; border:1px solid #e0d4ffbd !important; box-shadow:0 0 16px #c9b1ff36 !important; }
.sully-chat-back, .sully-chat-trigger {
  border-radius:50% !important; background:#a8a4da12 !important;
  border:1px solid #c7baff55 !important; box-shadow:inset 0 1px #fff1 !important;
  min-width:36px; min-height:36px;
}
.sully-chat-buffs button { border-radius:12px !important; background:#bcb0ef0f !important; border:1px solid #c0b3ed36 !important; }
.sully-chat-avatar-wrap::before { content:none !important; }
.sully-chat-avatar-wrap::after { content:none !important; }
.sully-chat-message-avatar-img { border-radius:50% !important; border:1px solid #dcd1ffb3 !important; box-shadow:0 0 11px #bba8f636 !important; }
.sully-bubble-ai,.sully-bubble-user {
  padding:12px 15px !important; border-radius:20px !important;
  border:1px solid #e2dbff99 !important;
  box-shadow:inset 0 1px 5px #f1eaff30,0 0 14px #b7a5e920 !important;
}
.sully-bubble-ai { background:linear-gradient(135deg,#252b3dda,#4b507aa8) !important; color:#f3efff !important; border-top-left-radius:5px !important; }
.sully-bubble-user { background:linear-gradient(125deg,#eee6ffed,#b6ade2eb) !important; color:#282641 !important; border-top-right-radius:5px !important; box-shadow:inset 0 1px 6px #fff8,0 0 16px #c4adff4d !important; }
.sully-bubble-group-last::after { content:"✦"; right:-5px; bottom:-7px; color:#fff3ff; font:21px/1 serif; text-shadow:0 0 8px #dac1ff; }
.sully-voice-bar { border-radius:26px !important; background:linear-gradient(120deg,#2e3451df,#7a79b291) !important; border:1px solid #ded4ffae !important; box-shadow:inset 0 0 12px #dad0ff29,0 0 12px #a998ff24 !important; }
.sully-voice-bar-button { width:32px !important;height:32px !important; border-radius:50% !important; background:linear-gradient(140deg,#9e99e8,#6352a5) !important; }
.sully-chat-transfer-card { border-radius:22px !important; background:linear-gradient(130deg,#434b77df,#9e94c399) !important; box-shadow:inset 0 0 18px #dacfff33,0 0 14px #b49afa2e !important; }
.sully-chat-transfer-card::before,.sully-chat-transfer-card::after { content:none !important; }
.sully-chat-transfer-header { border-bottom-style:solid; }
.sully-chat-transfer-card .sully-chat-transfer-amount { font:500 29px/1.3 system-ui,sans-serif !important; letter-spacing:0 !important; }
.sully-chat-transfer-icon { border-radius:50% !important; }
.sully-chat-transfer-receipt,.sully-psyche-card { border-radius:18px !important; border-left-width:1px !important; }
.sully-chat-card[data-card-kind]:not([data-card-kind="transfer"]) {
  --sully-card-background:linear-gradient(125deg,#303850df,#646b9896);
  --sully-card-radius:22px; --sully-card-border:1px solid #d5cbffaa;
  --sully-card-shadow:inset 0 0 16px #dfd4ff26,0 0 14px #baacf024;
}
.sully-chat-card[data-card-kind]:not([data-card-kind="transfer"]) .sully-chat-card-surface { border-top:1px solid #d5cbffaa !important; }
.sully-chat-inputbar {
  background:linear-gradient(120deg,#1e263bdc,#666ca98c) !important;
  border:1px solid #cfc6ff85 !important;
  border-radius:30px 30px 0 0 !important;
  box-shadow:inset 0 1px 1px #ffffff24,0 -3px 20px #c4b7ff16 !important;
}
.sully-chat-composer { padding:10px !important; gap:8px !important; align-items:flex-end !important; }
.sully-chat-input-wrap { border:1px solid #c6beed75 !important; border-radius:26px !important; background:#b0b8ef0b !important; box-shadow:inset 0 0 12px #a5b2e916 !important; }
.sully-chat-textarea { padding:10px 12px !important; line-height:24px !important; }
.sully-chat-input-wrap button { color:#c9c4ec !important; }
.sully-chat-actions-button,.sully-chat-send-button { border-radius:50% !important; width:44px !important;height:44px !important; min-width:44px;min-height:44px; }
.sully-chat-actions-button { background:#24294088 !important; border:1px solid #cfc3ff8a !important; }
.sully-chat-send-button { background:linear-gradient(135deg,#b6b0f5,#7975c6) !important; border:1px solid #efe5ffd4 !important; box-shadow:inset 0 0 9px #fff5,0 0 18px #bba3ff60 !important; }

/* 居中肖像顶栏：角色成为视觉中心，两侧保留真实操作。 */
.sully-chat-header {
  padding-top:calc(var(--safe-top,0px) + 15px) !important;
  padding-bottom:15px !important;
  border-radius:0 0 34px 34px !important;
  background:radial-gradient(ellipse at 50% 12%,#b1a2f530,transparent 64%),linear-gradient(115deg,#171c30e8,#292e4ae0) !important;
}
.sully-chat-header .sully-chat-avatar {
  width:44px !important;height:44px !important;
  border:2px solid #e7dcffbd !important;
  box-shadow:0 0 0 4px #c1b0f317,0 0 0 5px #cfc2ff40,0 0 22px #b29cf64a !important;
  margin-bottom:5px;
}
.sully-chat-header .sully-chat-name {
  font-size:18px !important;line-height:1.5 !important;
  letter-spacing:.12em !important; max-width:100%; overflow-wrap:anywhere;
}
.sully-chat-header .sully-chat-name::before { content:"✧ ";font-size:12px;color:#c9b9f1; }
.sully-chat-header .sully-chat-name::after { content:" ✧";font-size:12px;color:#c9b9f1; }
.sully-chat-header .sully-chat-status { font-size:10px !important;line-height:1.6 !important; }
.sully-chat-header .sully-chat-back,.sully-chat-header .sully-chat-trigger {
  top:12px !important;bottom:auto !important;
  width:38px;height:38px;min-width:38px;min-height:38px;
  border-color:#c6b9ef45 !important;background:#ccc1f20a !important;
}
.sully-chat-header .sully-chat-token { font-size:8px !important;padding:2px 5px !important;border-radius:9px !important; }
.sully-chat-header .sully-chat-buffs { margin-top:3px; }
.sully-chat-header .sully-chat-buffs button { padding:4px 7px !important; }
.sully-chat-header::after {
  content:"◇" !important;position:absolute;left:50%;right:auto;top:auto;bottom:-8px;
  transform:translateX(-50%);color:#e4d4ff;font:14px/1 serif;
  text-shadow:0 0 8px #c1a6ff;pointer-events:none;
}

/* 横向角色名片：右侧整幅肖像、左侧信息与逐行情绪。 */
.sully-chat-header {
  isolation:isolate; min-height:166px !important;
  padding:calc(var(--safe-top,0px) + 20px) 39% 20px 58px !important;
  border-radius:0 0 23px 23px !important;
  background:linear-gradient(100deg,#171b2ff5 0%,#303653eb 52%,#8e85bda8 100%) !important;
  box-shadow:inset 0 -1px #e0d3ff66,0 5px 22px #090d2226 !important;
}
.sully-chat-header::before,.sully-chat-header::after { content:none !important; }
.sully-chat-header .sully-chat-avatar {
  position:absolute !important; top:var(--safe-top,0px) !important;right:0 !important;
  width:46% !important;height:calc(100% - var(--safe-top,0px)) !important;
  object-fit:cover !important;object-position:50% 35% !important;
  border:0 !important;border-radius:0 0 23px 0 !important;
  margin:0 !important;box-shadow:none !important;opacity:.83;z-index:-1;
  mask-image:linear-gradient(90deg,transparent,#000 42%);
  -webkit-mask-image:linear-gradient(90deg,transparent,#000 42%);
}
.sully-chat-header .sully-chat-info { position:relative;z-index:1;width:100%; }
.sully-chat-header .sully-chat-name {
  text-align:left !important;font-size:20px !important;letter-spacing:.06em !important;
  line-height:1.4 !important;margin:0 0 5px !important;
  text-shadow:0 1px 8px #11182a8c;
}
.sully-chat-header .sully-chat-name::before,.sully-chat-header .sully-chat-name::after { content:none !important; }
.sully-chat-header .sully-chat-status { justify-content:flex-start !important;gap:7px !important; }
.sully-chat-header .sully-chat-back {
  position:absolute !important;left:12px !important;right:auto !important;
  top:calc(var(--safe-top,0px) + 18px) !important;bottom:auto !important;
  margin:0 !important;border:0 !important;background:transparent !important;box-shadow:none !important;
  width:38px;height:38px;z-index:2;
}
.sully-chat-header .sully-chat-trigger {
  position:absolute !important;right:13px !important;left:auto !important;
  top:auto !important;bottom:13px !important;margin:0 !important;
  background:#242b4799 !important;border:1px solid #e0d1ff70 !important;z-index:2;
}
.sully-chat-header .sully-chat-buffs { margin-top:10px !important; }
.sully-chat-header .sully-chat-buffs > div:not([aria-hidden]) {
  display:flex !important;flex-direction:column !important;align-items:stretch !important;
  gap:0 !important;white-space:normal !important;overflow:visible !important;padding:0 !important;
}
.sully-chat-header .sully-chat-buffs button {
  display:block !important;width:100% !important;max-width:100% !important;
  text-align:left !important;white-space:normal !important;overflow-wrap:anywhere;
  padding:7px 0 !important;font-size:10px !important;line-height:1.35 !important;
  font-weight:500 !important;letter-spacing:.03em;
  color:#e4ddf7 !important;background:transparent !important;
  border:0 !important;border-top:1px solid #d8c9ff33 !important;border-radius:0 !important;
  box-shadow:none !important;
}

/* 紧凑角色状态栏：两侧留空，肖像仅占右端一小片。 */
.sully-chat-header {
  width:calc(100% - 28px) !important;max-width:380px !important;
  margin:calc(var(--safe-top,0px) + 9px) auto 6px !important;
  min-height:0 !important;padding:10px 92px 10px 40px !important;
  border:1px solid #c9bcf877 !important;border-radius:8px 20px 8px 14px !important;
  background:linear-gradient(105deg,#171e32ed,#303959e6 65%,#8277b195) !important;
}
.sully-chat-header .sully-chat-avatar {
  top:0 !important;right:0 !important;width:108px !important;height:100% !important;
  border-radius:0 19px 7px 0 !important;object-position:50% 38% !important;
  opacity:.7;mask-image:linear-gradient(90deg,transparent,#000 54%);
  -webkit-mask-image:linear-gradient(90deg,transparent,#000 54%);
}
.sully-chat-header .sully-chat-name {
  font-size:15px !important;line-height:1.25 !important;margin:0 0 3px !important;
  letter-spacing:.04em !important;
}
.sully-chat-header .sully-chat-status { font-size:9px !important;line-height:1.2 !important;gap:5px !important; }
.sully-chat-header .sully-chat-back {
  top:8px !important;left:4px !important;width:32px !important;height:32px !important;
  min-width:32px !important;min-height:32px !important;padding:6px !important;
}
.sully-chat-header .sully-chat-trigger {
  right:7px !important;bottom:7px !important;width:28px !important;height:28px !important;
  min-width:28px !important;min-height:28px !important;padding:5px !important;
  border-radius:5px 10px 5px 10px !important;
}
.sully-chat-header .sully-chat-buffs { margin-top:4px !important; }
.sully-chat-header .sully-chat-buffs > div:not([aria-hidden]) { flex-direction:row !important;flex-wrap:wrap !important;gap:3px 8px !important; }
.sully-chat-header .sully-chat-buffs button {
  width:auto !important;max-width:100% !important;padding:2px 0 2px 5px !important;
  font-size:8px !important;line-height:1.2 !important;border-top:0 !important;
  border-left:2px solid #c3b0fa80 !important;
}
.sully-chat-header::after {
  content:"" !important;position:absolute;left:40px;right:92px;bottom:-1px;top:auto;
  width:auto;height:2px;transform:none;background:linear-gradient(90deg,#cfbfff,transparent);
  border:0;box-shadow:0 0 6px #bd9eff55;pointer-events:none;
}
/* ACID GOTHIC LACE */
/* Scallop2 adaptation. Scallop2 — CC0 / Public Domain. Source: https://freesvg.org/scallop2 ; supplied SVG preserved in scallop2-source.svg. */
.sully-chat-inputbar {
  margin-top:20px !important;border-radius:0 !important;
  border-top:1px solid #cbb7ec80 !important;
  background:linear-gradient(120deg,#191728f5,#35334ded) !important;
}
.sully-chat-inputbar::before {
  content:"" !important;position:absolute;left:0;right:0;top:-20px;height:20px;
  background:url("data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22601.40625%22%20height%3D%2265.03125%22%20viewBox%3D%22128.6875%20738.03125%20601.40625%2065.03125%22%3E%3C!--%20Scallop2%20%E2%80%94%20CC0%20%2F%20Public%20Domain.%20Source%3A%20https%3A%2F%2Ffreesvg.org%2Fscallop2%20%3B%20supplied%20SVG%20preserved%20in%20scallop2-source.svg.%20--%3E%3Cpath%20fill%3D%22%231c2036%22%20d%3D%22m%20128.6875%2C803.0625%200%2C-85.03125%20601.40625%2C0%200%2C85.03125%20c%20-9.48684%2C0%20-17.62648%2C-5.74516%20-21.15625%2C-13.9375%20-8.28945%2C3.29843%20-18.1036%2C1.584%20-24.8125%2C-5.125%20-1.70379%2C-1.70377%20-3.09787%2C-3.59607%20-4.15625%2C-5.625%20-1.05837%2C2.02893%20-2.42121%2C3.92123%20-4.125%2C5.625%20-6.70901%2C6.709%20-16.55434%2C8.42343%20-24.84375%2C5.125%20-3.52982%2C8.19234%20-11.66942%2C13.9375%20-21.15625%2C13.9375%20-9.48684%2C0%20-17.62648%2C-5.74516%20-21.15625%2C-13.9375%20-8.28945%2C3.29843%20-18.1036%2C1.584%20-24.8125%2C-5.125%20-1.70379%2C-1.70377%20-3.06662%2C-3.59607%20-4.125%2C-5.625%20-1.05838%2C2.02893%20-2.45246%2C3.92123%20-4.15625%2C5.625%20-6.70902%2C6.709%20-16.52305%2C8.42343%20-24.8125%2C5.125%20-3.52976%2C8.19234%20-11.66942%2C13.9375%20-21.15625%2C13.9375%20-9.48682%2C0%20-17.6265%2C-5.74516%20-21.15625%2C-13.9375%20-8.28942%2C3.29843%20-18.10361%2C1.584%20-24.8125%2C-5.125%20-1.7038%2C-1.70377%20-3.09787%2C-3.59607%20-4.15625%2C-5.625%20-1.05837%2C2.02893%20-2.42121%2C3.92123%20-4.125%2C5.625%20-6.70906%2C6.709%20-16.52303%2C8.42343%20-24.8125%2C5.125%20-3.52975%2C8.19234%20-11.66937%2C13.9375%20-21.15625%2C13.9375%20-9.48682%2C0%20-17.65774%2C-5.74516%20-21.1875%2C-13.9375%20-8.28947%2C3.29843%20-18.10362%2C1.584%20-24.8125%2C-5.125%20-1.70379%2C-1.70377%20-3.06663%2C-3.59607%20-4.125%2C-5.625%20-1.05837%2C2.02893%20-2.45246%2C3.92123%20-4.15625%2C5.625%20-6.70901%2C6.709%20-16.52308%2C8.42343%20-24.8125%2C5.125%20-3.52981%2C8.19234%20-11.66943%2C13.9375%20-21.15625%2C13.9375%20-9.48682%2C0%20-17.6265%2C-5.74516%20-21.15625%2C-13.9375%20-8.28941%2C3.29843%20-18.10362%2C1.584%20-24.8125%2C-5.125%20-1.70379%2C-1.70377%20-3.09788%2C-3.59607%20-4.15625%2C-5.625%20-1.05832%2C2.02865%20-2.42142%2C3.92144%20-4.125%2C5.625%20-6.70907%2C6.709%20-16.52302%2C8.42343%20-24.8125%2C5.125%20-3.52975%2C8.19234%20-11.66943%2C13.9375%20-21.15625%2C13.9375%20-9.48689%2C0%20-17.6265%2C-5.74516%20-21.15625%2C-13.9375%20-8.28947%2C3.29843%20-18.13481%2C1.584%20-24.84375%2C-5.125%20-1.70379%2C-1.70377%20-3.06663%2C-3.59607%20-4.125%2C-5.625%20-1.05837%2C2.02893%20-2.42121%2C3.92123%20-4.125%2C5.625%20-6.70901%2C6.709%20-16.55434%2C8.42343%20-24.84375%2C5.125%20-3.52981%2C8.19234%20-11.66942%2C13.9375%20-21.15625%2C13.9375%20z%20m%200%2C-13.78125%20c%205.11121%2C0%209.28125%2C-4.13867%209.28125%2C-9.25%200%2C-5.1113%20-9.28125%2C-17.6875%20-9.28125%2C-17.6875%20z%20m%20100.25%2C0%20c%205.1112%2C0%209.25%2C-4.13867%209.25%2C-9.25%200%2C-5.1113%20-9.25%2C-17.6875%20-9.25%2C-17.6875%200%2C0%20-9.25%2C12.5762%20-9.25%2C17.6875%200%2C5.11133%204.13861%2C9.25%209.25%2C9.25%20z%20m%20100.21875%2C0%20c%205.11127%2C0%209.25%2C-4.13867%209.25%2C-9.25%200%2C-5.1113%20-9.25%2C-17.6875%20-9.25%2C-17.6875%200%2C0%20-9.25%2C12.5762%20-9.25%2C17.6875%200%2C5.11133%204.13861%2C9.25%209.25%2C9.25%20z%20m%20100.25%2C0%20c%205.11127%2C0%209.25%2C-4.13867%209.25%2C-9.25%200%2C-5.1113%20-9.25%2C-17.6875%20-9.25%2C-17.6875%200%2C0%20-9.28125%2C12.5762%20-9.28125%2C17.6875%200%2C5.11133%204.16992%2C9.25%209.28125%2C9.25%20z%20m%20100.21875%2C0%20c%205.11124%2C0%209.25%2C-4.13867%209.25%2C-9.25%200%2C-5.1113%20-9.25%2C-17.6875%20-9.25%2C-17.6875%200%2C0%20-9.25%2C12.5762%20-9.25%2C17.6875%200%2C5.11133%204.13861%2C9.25%209.25%2C9.25%20z%20m%20100.21875%2C0%20c%205.11124%2C0%209.28125%2C-4.13867%209.28125%2C-9.25%200%2C-5.1113%20-9.28125%2C-17.6875%20-9.28125%2C-17.6875%200%2C0%20-9.25%2C12.5762%20-9.25%2C17.6875%200%2C5.11133%204.13863%2C9.25%209.25%2C9.25%20z%20m%20100.25%2C0%200%2C-26.9375%20c%200%2C0%20-9.25%2C12.5762%20-9.25%2C17.6875%200%2C5.11133%204.13863%2C9.25%209.25%2C9.25%20z%20M%20158.375%2C776.96875%20c%202.36848%2C0%204.75526%2C-0.91162%206.5625%2C-2.71875%203.61425%2C-3.6142%203.61425%2C-9.44825%200%2C-13.0625%20-3.6143%2C-3.61424%20-19.0625%2C-5.96875%20-19.0625%2C-5.96875%200%2C0%202.35444%2C15.41699%205.96875%2C19.03125%201.80718%2C1.80712%204.16271%2C2.71875%206.53125%2C2.71875%20z%20m%2040.875%2C0%20c%202.36861%2C0%204.72407%2C-0.91163%206.53125%2C-2.71875%203.61418%2C-3.61426%205.96875%2C-19.03125%205.96875%2C-19.03125%200%2C0%20-15.44826%2C2.35451%20-19.0625%2C5.96875%20-3.61431%2C3.61425%20-3.61431%2C9.4483%200%2C13.0625%201.80706%2C1.80713%204.19408%2C2.71875%206.5625%2C2.71875%20z%20m%2059.375%2C0%20c%202.36843%2C0%204.72406%2C-0.91162%206.53125%2C-2.71875%203.6143%2C-3.6142%203.6143%2C-9.44825%200%2C-13.0625%20-3.61425%2C-3.61424%20-19.03125%2C-5.96875%20-19.03125%2C-5.96875%200%2C0%202.3232%2C15.41699%205.9375%2C19.03125%201.80719%2C1.80712%204.1939%2C2.71875%206.5625%2C2.71875%20z%20m%2040.84375%2C0%20c%202.36861%2C0%204.72401%2C-0.91163%206.53125%2C-2.71875%203.61413%2C-3.61426%205.96875%2C-19.03125%205.96875%2C-19.03125%200%2C0%20-15.41694%2C2.35451%20-19.03125%2C5.96875%20-3.61424%2C3.61425%20-3.61424%2C9.4483%200%2C13.0625%201.80706%2C1.80713%204.16283%2C2.71875%206.53125%2C2.71875%20z%20m%2059.375%2C0%20c%202.36848%2C0%204.75525%2C-0.91162%206.5625%2C-2.71875%203.61424%2C-3.6142%203.61424%2C-9.44825%200%2C-13.0625%20-3.61431%2C-3.61424%20-19.0625%2C-5.96875%20-19.0625%2C-5.96875%200%2C0%202.35451%2C15.41699%205.96875%2C19.03125%201.80719%2C1.80712%204.1627%2C2.71875%206.53125%2C2.71875%20z%20m%2040.84375%2C0%20c%202.36855%2C0%204.75532%2C-0.91163%206.5625%2C-2.71875%203.61419%2C-3.61426%205.96875%2C-19.03125%205.96875%2C-19.03125%200%2C0%20-15.44825%2C2.35451%20-19.0625%2C5.96875%20-3.6143%2C3.61425%20-3.6143%2C9.4483%200%2C13.0625%201.80707%2C1.80713%204.16277%2C2.71875%206.53125%2C2.71875%20z%20m%2059.40625%2C0%20c%202.36842%2C0%204.72407%2C-0.91162%206.53125%2C-2.71875%203.61431%2C-3.6142%203.61431%2C-9.44825%200%2C-13.0625%20-3.61424%2C-3.61424%20-19.03125%2C-5.96875%20-19.03125%2C-5.96875%200%2C0%202.32319%2C15.41699%205.9375%2C19.03125%201.80718%2C1.80712%204.19389%2C2.71875%206.5625%2C2.71875%20z%20m%2040.84375%2C0%20c%202.36861%2C0%204.724%2C-0.91163%206.53125%2C-2.71875%203.61412%2C-3.61426%205.96875%2C-19.03125%205.96875%2C-19.03125%200%2C0%20-15.4482%2C2.35451%20-19.0625%2C5.96875%20-3.61425%2C3.61425%20-3.61425%2C9.4483%200%2C13.0625%201.80706%2C1.80713%204.19408%2C2.71875%206.5625%2C2.71875%20z%20m%2059.375%2C0%20c%202.36845%2C0%204.72405%2C-0.91162%206.53125%2C-2.71875%203.61428%2C-3.6142%203.61428%2C-9.44825%200%2C-13.0625%20-3.61427%2C-3.61424%20-19.03125%2C-5.96875%20-19.03125%2C-5.96875%200%2C0%202.35447%2C15.41699%205.96875%2C19.03125%201.8072%2C1.80712%204.16267%2C2.71875%206.53125%2C2.71875%20z%20m%2040.84375%2C0%20c%202.36859%2C0%204.7553%2C-0.91163%206.5625%2C-2.71875%203.61414%2C-3.61426%205.9375%2C-19.03125%205.9375%2C-19.03125%200%2C0%20-15.41697%2C2.35451%20-19.03125%2C5.96875%20-3.61427%2C3.61425%20-3.61427%2C9.4483%200%2C13.0625%201.80707%2C1.80713%204.1628%2C2.71875%206.53125%2C2.71875%20z%20m%2059.375%2C0%20c%202.36848%2C0%204.75525%2C-0.91162%206.5625%2C-2.71875%203.61424%2C-3.6142%203.61424%2C-9.44825%200%2C-13.0625%20-3.61431%2C-3.61424%20-19.0625%2C-5.96875%20-19.0625%2C-5.96875%200%2C0%202.35445%2C15.41699%205.96875%2C19.03125%201.80719%2C1.80712%204.1627%2C2.71875%206.53125%2C2.71875%20z%20m%2040.875%2C0%20c%202.36859%2C0%204.72405%2C-0.91163%206.53125%2C-2.71875%203.61414%2C-3.61426%205.96875%2C-19.03125%205.96875%2C-19.03125%200%2C0%20-15.44822%2C2.35451%20-19.0625%2C5.96875%20-3.61427%2C3.61425%20-3.61427%2C9.4483%200%2C13.0625%201.80707%2C1.80713%204.19405%2C2.71875%206.5625%2C2.71875%20z%22%2F%3E%3C%2Fsvg%3E") center bottom/185px 20px repeat-x;
  pointer-events:none;transform:scaleY(-1);filter:drop-shadow(0 1px 0 #b4a0d48c);
}
.sully-chat-input-wrap {border-color:#bda5db80 !important;background:#c1b0e00b !important;}
.sully-chat-header {
  width:100% !important;max-width:none !important;
  margin:0 !important;
  margin-bottom:24px !important;
  padding-top:calc(var(--chrome-top,var(--safe-top,0px)) + 10px) !important;
  border:0 !important;border-bottom:1px solid #c9bcf877 !important;
  border-radius:0 !important;overflow:visible !important;
  box-shadow:inset 0 -1px #e0d3ff33 !important;
}
.sully-chat-header .sully-chat-avatar {
  top:10px !important;right:44px !important;width:68px !important;height:58px !important;
  border-radius:8px !important;opacity:1 !important;z-index:0;
  mask-image:none !important;-webkit-mask-image:none !important;
  clip-path:polygon(14% 0,100% 0,86% 100%,0 100%);
  object-position:50% 30% !important;
}
.sully-chat-header {padding-right:122px !important;background:linear-gradient(105deg,#171e32f5,#333950ec 65%,#79729fbd) !important;}
.sully-chat-header::before {
  content:"" !important;position:absolute;top:8px;right:43px;left:auto;
  width:66px;height:62px;padding:0;border:1px solid #d9c5ff9c;border-radius:8px;
  transform:skewX(-9deg);background:#d3c2ff12;box-shadow:0 0 12px #c9b0ff24;
  pointer-events:none;
}
.sully-chat-header .sully-chat-trigger {
  top:25px !important;bottom:auto !important;right:7px !important;
  border-radius:8px !important;background:#cbb5ff12 !important;
}
.sully-chat-header .sully-chat-back {top:calc(var(--chrome-top,var(--safe-top,0px)) + 8px) !important;}
.sully-chat-header::after {
  content:"" !important;position:absolute;
  left:0 !important;right:0 !important;top:auto !important;bottom:-20px !important;
  width:auto !important;height:20px !important;
  transform:none !important;border:0 !important;box-shadow:none !important;
  background:url("data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22601.40625%22%20height%3D%2265.03125%22%20viewBox%3D%22128.6875%20738.03125%20601.40625%2065.03125%22%3E%3C!--%20Scallop2%20%E2%80%94%20CC0%20%2F%20Public%20Domain.%20Source%3A%20https%3A%2F%2Ffreesvg.org%2Fscallop2%20%3B%20supplied%20SVG%20preserved%20in%20scallop2-source.svg.%20--%3E%3Cpath%20fill%3D%22%231c2036%22%20d%3D%22m%20128.6875%2C803.0625%200%2C-85.03125%20601.40625%2C0%200%2C85.03125%20c%20-9.48684%2C0%20-17.62648%2C-5.74516%20-21.15625%2C-13.9375%20-8.28945%2C3.29843%20-18.1036%2C1.584%20-24.8125%2C-5.125%20-1.70379%2C-1.70377%20-3.09787%2C-3.59607%20-4.15625%2C-5.625%20-1.05837%2C2.02893%20-2.42121%2C3.92123%20-4.125%2C5.625%20-6.70901%2C6.709%20-16.55434%2C8.42343%20-24.84375%2C5.125%20-3.52982%2C8.19234%20-11.66942%2C13.9375%20-21.15625%2C13.9375%20-9.48684%2C0%20-17.62648%2C-5.74516%20-21.15625%2C-13.9375%20-8.28945%2C3.29843%20-18.1036%2C1.584%20-24.8125%2C-5.125%20-1.70379%2C-1.70377%20-3.06662%2C-3.59607%20-4.125%2C-5.625%20-1.05838%2C2.02893%20-2.45246%2C3.92123%20-4.15625%2C5.625%20-6.70902%2C6.709%20-16.52305%2C8.42343%20-24.8125%2C5.125%20-3.52976%2C8.19234%20-11.66942%2C13.9375%20-21.15625%2C13.9375%20-9.48682%2C0%20-17.6265%2C-5.74516%20-21.15625%2C-13.9375%20-8.28942%2C3.29843%20-18.10361%2C1.584%20-24.8125%2C-5.125%20-1.7038%2C-1.70377%20-3.09787%2C-3.59607%20-4.15625%2C-5.625%20-1.05837%2C2.02893%20-2.42121%2C3.92123%20-4.125%2C5.625%20-6.70906%2C6.709%20-16.52303%2C8.42343%20-24.8125%2C5.125%20-3.52975%2C8.19234%20-11.66937%2C13.9375%20-21.15625%2C13.9375%20-9.48682%2C0%20-17.65774%2C-5.74516%20-21.1875%2C-13.9375%20-8.28947%2C3.29843%20-18.10362%2C1.584%20-24.8125%2C-5.125%20-1.70379%2C-1.70377%20-3.06663%2C-3.59607%20-4.125%2C-5.625%20-1.05837%2C2.02893%20-2.45246%2C3.92123%20-4.15625%2C5.625%20-6.70901%2C6.709%20-16.52308%2C8.42343%20-24.8125%2C5.125%20-3.52981%2C8.19234%20-11.66943%2C13.9375%20-21.15625%2C13.9375%20-9.48682%2C0%20-17.6265%2C-5.74516%20-21.15625%2C-13.9375%20-8.28941%2C3.29843%20-18.10362%2C1.584%20-24.8125%2C-5.125%20-1.70379%2C-1.70377%20-3.09788%2C-3.59607%20-4.15625%2C-5.625%20-1.05832%2C2.02865%20-2.42142%2C3.92144%20-4.125%2C5.625%20-6.70907%2C6.709%20-16.52302%2C8.42343%20-24.8125%2C5.125%20-3.52975%2C8.19234%20-11.66943%2C13.9375%20-21.15625%2C13.9375%20-9.48689%2C0%20-17.6265%2C-5.74516%20-21.15625%2C-13.9375%20-8.28947%2C3.29843%20-18.13481%2C1.584%20-24.84375%2C-5.125%20-1.70379%2C-1.70377%20-3.06663%2C-3.59607%20-4.125%2C-5.625%20-1.05837%2C2.02893%20-2.42121%2C3.92123%20-4.125%2C5.625%20-6.70901%2C6.709%20-16.55434%2C8.42343%20-24.84375%2C5.125%20-3.52981%2C8.19234%20-11.66942%2C13.9375%20-21.15625%2C13.9375%20z%20m%200%2C-13.78125%20c%205.11121%2C0%209.28125%2C-4.13867%209.28125%2C-9.25%200%2C-5.1113%20-9.28125%2C-17.6875%20-9.28125%2C-17.6875%20z%20m%20100.25%2C0%20c%205.1112%2C0%209.25%2C-4.13867%209.25%2C-9.25%200%2C-5.1113%20-9.25%2C-17.6875%20-9.25%2C-17.6875%200%2C0%20-9.25%2C12.5762%20-9.25%2C17.6875%200%2C5.11133%204.13861%2C9.25%209.25%2C9.25%20z%20m%20100.21875%2C0%20c%205.11127%2C0%209.25%2C-4.13867%209.25%2C-9.25%200%2C-5.1113%20-9.25%2C-17.6875%20-9.25%2C-17.6875%200%2C0%20-9.25%2C12.5762%20-9.25%2C17.6875%200%2C5.11133%204.13861%2C9.25%209.25%2C9.25%20z%20m%20100.25%2C0%20c%205.11127%2C0%209.25%2C-4.13867%209.25%2C-9.25%200%2C-5.1113%20-9.25%2C-17.6875%20-9.25%2C-17.6875%200%2C0%20-9.28125%2C12.5762%20-9.28125%2C17.6875%200%2C5.11133%204.16992%2C9.25%209.28125%2C9.25%20z%20m%20100.21875%2C0%20c%205.11124%2C0%209.25%2C-4.13867%209.25%2C-9.25%200%2C-5.1113%20-9.25%2C-17.6875%20-9.25%2C-17.6875%200%2C0%20-9.25%2C12.5762%20-9.25%2C17.6875%200%2C5.11133%204.13861%2C9.25%209.25%2C9.25%20z%20m%20100.21875%2C0%20c%205.11124%2C0%209.28125%2C-4.13867%209.28125%2C-9.25%200%2C-5.1113%20-9.28125%2C-17.6875%20-9.28125%2C-17.6875%200%2C0%20-9.25%2C12.5762%20-9.25%2C17.6875%200%2C5.11133%204.13863%2C9.25%209.25%2C9.25%20z%20m%20100.25%2C0%200%2C-26.9375%20c%200%2C0%20-9.25%2C12.5762%20-9.25%2C17.6875%200%2C5.11133%204.13863%2C9.25%209.25%2C9.25%20z%20M%20158.375%2C776.96875%20c%202.36848%2C0%204.75526%2C-0.91162%206.5625%2C-2.71875%203.61425%2C-3.6142%203.61425%2C-9.44825%200%2C-13.0625%20-3.6143%2C-3.61424%20-19.0625%2C-5.96875%20-19.0625%2C-5.96875%200%2C0%202.35444%2C15.41699%205.96875%2C19.03125%201.80718%2C1.80712%204.16271%2C2.71875%206.53125%2C2.71875%20z%20m%2040.875%2C0%20c%202.36861%2C0%204.72407%2C-0.91163%206.53125%2C-2.71875%203.61418%2C-3.61426%205.96875%2C-19.03125%205.96875%2C-19.03125%200%2C0%20-15.44826%2C2.35451%20-19.0625%2C5.96875%20-3.61431%2C3.61425%20-3.61431%2C9.4483%200%2C13.0625%201.80706%2C1.80713%204.19408%2C2.71875%206.5625%2C2.71875%20z%20m%2059.375%2C0%20c%202.36843%2C0%204.72406%2C-0.91162%206.53125%2C-2.71875%203.6143%2C-3.6142%203.6143%2C-9.44825%200%2C-13.0625%20-3.61425%2C-3.61424%20-19.03125%2C-5.96875%20-19.03125%2C-5.96875%200%2C0%202.3232%2C15.41699%205.9375%2C19.03125%201.80719%2C1.80712%204.1939%2C2.71875%206.5625%2C2.71875%20z%20m%2040.84375%2C0%20c%202.36861%2C0%204.72401%2C-0.91163%206.53125%2C-2.71875%203.61413%2C-3.61426%205.96875%2C-19.03125%205.96875%2C-19.03125%200%2C0%20-15.41694%2C2.35451%20-19.03125%2C5.96875%20-3.61424%2C3.61425%20-3.61424%2C9.4483%200%2C13.0625%201.80706%2C1.80713%204.16283%2C2.71875%206.53125%2C2.71875%20z%20m%2059.375%2C0%20c%202.36848%2C0%204.75525%2C-0.91162%206.5625%2C-2.71875%203.61424%2C-3.6142%203.61424%2C-9.44825%200%2C-13.0625%20-3.61431%2C-3.61424%20-19.0625%2C-5.96875%20-19.0625%2C-5.96875%200%2C0%202.35451%2C15.41699%205.96875%2C19.03125%201.80719%2C1.80712%204.1627%2C2.71875%206.53125%2C2.71875%20z%20m%2040.84375%2C0%20c%202.36855%2C0%204.75532%2C-0.91163%206.5625%2C-2.71875%203.61419%2C-3.61426%205.96875%2C-19.03125%205.96875%2C-19.03125%200%2C0%20-15.44825%2C2.35451%20-19.0625%2C5.96875%20-3.6143%2C3.61425%20-3.6143%2C9.4483%200%2C13.0625%201.80707%2C1.80713%204.16277%2C2.71875%206.53125%2C2.71875%20z%20m%2059.40625%2C0%20c%202.36842%2C0%204.72407%2C-0.91162%206.53125%2C-2.71875%203.61431%2C-3.6142%203.61431%2C-9.44825%200%2C-13.0625%20-3.61424%2C-3.61424%20-19.03125%2C-5.96875%20-19.03125%2C-5.96875%200%2C0%202.32319%2C15.41699%205.9375%2C19.03125%201.80718%2C1.80712%204.19389%2C2.71875%206.5625%2C2.71875%20z%20m%2040.84375%2C0%20c%202.36861%2C0%204.724%2C-0.91163%206.53125%2C-2.71875%203.61412%2C-3.61426%205.96875%2C-19.03125%205.96875%2C-19.03125%200%2C0%20-15.4482%2C2.35451%20-19.0625%2C5.96875%20-3.61425%2C3.61425%20-3.61425%2C9.4483%200%2C13.0625%201.80706%2C1.80713%204.19408%2C2.71875%206.5625%2C2.71875%20z%20m%2059.375%2C0%20c%202.36845%2C0%204.72405%2C-0.91162%206.53125%2C-2.71875%203.61428%2C-3.6142%203.61428%2C-9.44825%200%2C-13.0625%20-3.61427%2C-3.61424%20-19.03125%2C-5.96875%20-19.03125%2C-5.96875%200%2C0%202.35447%2C15.41699%205.96875%2C19.03125%201.8072%2C1.80712%204.16267%2C2.71875%206.53125%2C2.71875%20z%20m%2040.84375%2C0%20c%202.36859%2C0%204.7553%2C-0.91163%206.5625%2C-2.71875%203.61414%2C-3.61426%205.9375%2C-19.03125%205.9375%2C-19.03125%200%2C0%20-15.41697%2C2.35451%20-19.03125%2C5.96875%20-3.61427%2C3.61425%20-3.61427%2C9.4483%200%2C13.0625%201.80707%2C1.80713%204.1628%2C2.71875%206.53125%2C2.71875%20z%20m%2059.375%2C0%20c%202.36848%2C0%204.75525%2C-0.91162%206.5625%2C-2.71875%203.61424%2C-3.6142%203.61424%2C-9.44825%200%2C-13.0625%20-3.61431%2C-3.61424%20-19.0625%2C-5.96875%20-19.0625%2C-5.96875%200%2C0%202.35445%2C15.41699%205.96875%2C19.03125%201.80719%2C1.80712%204.1627%2C2.71875%206.53125%2C2.71875%20z%20m%2040.875%2C0%20c%202.36859%2C0%204.72405%2C-0.91163%206.53125%2C-2.71875%203.61414%2C-3.61426%205.96875%2C-19.03125%205.96875%2C-19.03125%200%2C0%20-15.44822%2C2.35451%20-19.0625%2C5.96875%20-3.61427%2C3.61425%20-3.61427%2C9.4483%200%2C13.0625%201.80707%2C1.80713%204.19405%2C2.71875%206.5625%2C2.71875%20z%22%2F%3E%3C%2Fsvg%3E") center bottom/185px 20px repeat-x !important;
  pointer-events:none;filter:drop-shadow(0 1px 0 #b4a0d48c);
}
.sully-chat-send-button {
  position:relative;border-radius:12px !important;
  background:linear-gradient(145deg,#e7dcfc,#b7a5d9) !important;
  border:1px solid #f2e8ffcc !important;color:#30283f !important;
  box-shadow:inset 0 1px #fff9,0 3px 8px #0f0d292e !important;
}
.sully-chat-send-button[aria-label="发送文字"] svg {visibility:hidden;}
.sully-chat-send-button[aria-label="发送文字"]::before {
  content:"";position:absolute;inset:10px;pointer-events:none;
  background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='%23d9cbed' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6 18L18 6M7 6h11v11'/%3E%3C/svg%3E") center/24px 24px no-repeat;
}

/* Compact celestial chrome: flush panel, arched portrait, silver edge light. */
.sully-chat-header {
  padding:12px 116px 12px 40px !important;
  padding-top:calc(var(--chrome-top,var(--safe-top,0px)) + 12px) !important;
  background:linear-gradient(110deg,#171b30,#1c2036 70%,#34324d) !important;
  border-top:1px solid #b9abd34d !important;
  border-bottom:1px solid #b9abd363 !important;
  box-shadow:inset 0 1px 0 #e4d9ff0d !important;
}
.sully-chat-header .sully-chat-avatar {
  top:calc(var(--chrome-top,var(--safe-top,0px)) + 9px) !important;right:43px !important;
  width:54px !important;height:60px !important;
  border-radius:50% 50% 44% 44% !important;clip-path:none !important;
  border:1px solid #c8b5df9c !important;
  box-shadow:0 0 10px #cbb3ed1f !important;object-position:50% 35% !important;
}
.sully-chat-header::before {
  top:calc(var(--chrome-top,var(--safe-top,0px)) + 5px) !important;right:39px !important;
  width:62px !important;height:68px !important;box-sizing:border-box;
  border:1px solid #b8a2d363 !important;border-radius:50% 50% 44% 44% !important;
  transform:none !important;background:none !important;box-shadow:none !important;
}
.sully-chat-header .sully-chat-trigger {
  top:calc(var(--chrome-top,var(--safe-top,0px)) + 26px) !important;
  border-radius:50% !important;background:transparent !important;
  border:1px solid #b8a2d34d !important;box-shadow:none !important;
}
.sully-chat-header .sully-chat-back {border:0 !important;background:none !important;box-shadow:none !important;}
.sully-chat-header .sully-chat-name {font-size:16px !important;letter-spacing:.08em !important;}
.sully-chat-inputbar {background:#1c2036 !important;border:0 !important;box-shadow:none !important;}
.sully-chat-panel {border-top:0 !important;}
.sully-chat-transfer-card {
  width:218px !important;max-width:100% !important;padding:12px !important;
  border-radius:16px !important;background:linear-gradient(125deg,#252a44,#39344f) !important;
  border:1px solid #bda5da80 !important;box-shadow:inset 0 1px #e8d7ff17,0 0 8px #c5a5ed17 !important;
}
.sully-chat-transfer-header {padding-bottom:6px !important;margin-bottom:6px !important;gap:8px !important;}
.sully-chat-transfer-card .sully-chat-transfer-icon {padding:4px !important;width:28px !important;height:28px !important;}
.sully-chat-transfer-card .sully-chat-transfer-amount {font-size:24px !important;line-height:1.2 !important;margin:8px 0 6px !important;}
.sully-chat-transfer-note {font-size:11px !important;padding:0 !important;margin:0 0 7px !important;}

/* Integrated character portrait: compact edge-to-edge nameplate. */
.sully-chat-header {
  padding:12px 112px 11px 42px !important;
  padding-top:calc(var(--chrome-top,var(--safe-top,0px)) + 12px) !important;
  background:#1c2036 !important;border-top:0 !important;
  border-bottom:1px solid #bca8dd4d !important;box-shadow:none !important;
}
.sully-chat-header .sully-chat-avatar {
  top:0 !important;bottom:0 !important;right:0 !important;
  width:38% !important;height:100% !important;
  border:0 !important;border-radius:0 !important;box-shadow:none !important;
  object-fit:cover !important;object-position:50% 38% !important;
  opacity:.58 !important;clip-path:none !important;
  mask-image:linear-gradient(90deg,transparent 0%,#000 65%,#000 100%) !important;
  -webkit-mask-image:linear-gradient(90deg,transparent 0%,#000 65%,#000 100%) !important;
}
.sully-chat-header::before {
  content:"✦" !important;top:calc(var(--chrome-top,var(--safe-top,0px)) + 12px) !important;
  right:111px !important;width:14px !important;height:14px !important;
  border:0 !important;border-radius:0 !important;transform:none !important;
  color:#d5c3edb3;font:14px/1 serif;background:none !important;box-shadow:none !important;
}
.sully-chat-header .sully-chat-name {
  font-family:"Noto Serif SC","Songti SC","SimSun",serif !important;
  font-size:18px !important;font-weight:600 !important;letter-spacing:.1em !important;
  line-height:1.3 !important;margin-bottom:3px !important;
}
.sully-chat-header .sully-chat-status {color:#c0b6d4 !important;gap:7px !important;}
.sully-chat-header .sully-chat-back {
  top:calc(var(--chrome-top,var(--safe-top,0px)) + 13px) !important;left:6px !important;
  color:#d4c6e6 !important;
}
.sully-chat-header .sully-chat-trigger {
  top:calc(50% + var(--chrome-top,var(--safe-top,0px)) / 2) !important;right:8px !important;bottom:auto !important;
  transform:translateY(-50%) !important;width:36px !important;height:36px !important;
  display:flex !important;align-items:center !important;justify-content:center !important;padding:8px !important;
  background:#1c2036c9 !important;border:1px solid #c3aed866 !important;
  border-radius:50% !important;z-index:2;
}
.sully-chat-header .sully-chat-buffs {margin-top:6px !important;}
.sully-chat-header .sully-chat-buffs button {font-size:9px !important;line-height:1.4 !important;}

/* Preserve component geometry: the theme edge must not add an outer box. */
.sully-chat-card[data-card-kind]:not([data-card-kind="transfer"]) {
  --sully-card-border:0 solid transparent;
  --sully-card-shadow:inset 0 0 0 1px #d5cbff80,inset 0 0 16px #dfd4ff26,0 0 10px #baacf01a;
}
.sully-chat-card[data-card-kind]:not([data-card-kind="transfer"]) .sully-chat-card-surface {
  border:0 !important;padding:0 !important;
}

/* Unframed send glyph and one-line character identity / token count. */
.sully-chat-send-button {
  border:0 !important;background:transparent !important;box-shadow:none !important;
  border-radius:0 !important;color:#d9cbed !important;
}
.sully-chat-send-button:hover {box-shadow:none !important;}
.sully-chat-header .sully-chat-buffs button {
  color:#d3c5e7 !important;
  filter:grayscale(1) sepia(.3) hue-rotate(205deg) saturate(.7);
}
.sully-chat-header .sully-chat-info {
  display:grid !important;grid-template-columns:minmax(0,max-content) auto;justify-content:start;
  align-items:center !important;column-gap:10px;row-gap:0;
}
.sully-chat-header .sully-chat-info > .sully-chat-name {
  grid-column:1;grid-row:1;margin:0 !important;
  min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;
}
.sully-chat-header .sully-chat-info > .sully-chat-status {
  grid-column:2;grid-row:1;gap:4px !important;justify-self:start;
}
.sully-chat-header .sully-chat-status > .sully-chat-online-status {display:none !important;}
.sully-chat-header .sully-chat-token {
  border:0 !important;border-left:1px solid #b7a3cc66 !important;
  border-radius:0 !important;background:none !important;box-shadow:none !important;
  padding:0 0 0 9px !important;font-size:11px !important;line-height:17px !important;
  letter-spacing:.04em;color:#bbaece !important;font-variant-numeric:tabular-nums;
}
.sully-chat-header .sully-chat-info > :not(.sully-chat-name):not(.sully-chat-status) {
  grid-column:1/-1;
}
.sully-chat-header .sully-chat-buffs {margin-top:5px !important;}

/* Compact collaboration attachment and bare utility icons. */
.sully-chat-card[data-card-kind="collaboration_file"] {--sully-card-radius:14px;}
.sully-chat-actions-button,
.sully-chat-header .sully-chat-trigger {
  background:transparent !important;border:0 !important;box-shadow:none !important;
}
.sully-chat-actions-button:hover,
.sully-chat-header .sully-chat-trigger:hover {background:transparent !important;box-shadow:none !important;}
.sully-collaboration-file {
  width:236px !important;max-width:100% !important;
  border-radius:14px !important;box-shadow:none !important;
}
.sully-collaboration-file > span:first-child {padding:10px !important;gap:8px !important;}
.sully-collaboration-file-icon {width:30px !important;height:36px !important;border-radius:8px !important;}
.sully-collaboration-file-icon > svg {width:20px !important;height:20px !important;}
.sully-collaboration-file-name {font-size:12px !important;line-height:1.35 !important;font-weight:500 !important;}
.sully-collaboration-file-detail {font-size:10px !important;margin-top:4px !important;}
.sully-collaboration-file-action {width:24px !important;height:28px !important;border:0 !important;background:none !important;}
.sully-collaboration-file > span:last-child {padding:5px 10px !important;font-size:9px !important;letter-spacing:.04em !important;}
.sully-psyche-status {color:#fff !important;opacity:1 !important;}
.sully-chat-header .sully-chat-selection-cancel,.sully-chat-header .sully-chat-selection-count {color:#f0edff !important;}
.sully-chat-header .sully-chat-extra-action {color:#f0edff !important;background:#dbceff14 !important;border-color:#d8cbff40 !important;}
.sully-chat-switch-item {background:#303249 !important;border-color:transparent !important;box-shadow:none !important;}
.sully-chat-switch-item[data-active="true"] {background:#3b3c56 !important;border-color:#bca8dd66 !important;}
.sully-chat-switch-name {color:#eee5f7 !important;}
.sully-chat-switch-title,.sully-chat-switch-description {color:#b9adc9 !important;}
/* Keep the original icon tile / caption layout, with no rectangular button slab. */
.sully-chat-panel [role="group"] > button {background:transparent !important;border:0 !important;box-shadow:none !important;}
.sully-chat-panel [role="group"] > button > div:first-child {
  background:#d3c3ff12 !important;border-color:#d3c3ff26 !important;box-shadow:none !important;
}
/* HTML and custom-art event cards own their presentation; do not frame them with the theme shell. */
.sully-chat-card:is([data-card-kind="html_card"], [data-card-variant="qixi_event_card"], [data-card-variant="like520_card"]) .sully-chat-card-surface {
  background:transparent !important;border:0 !important;box-shadow:none !important;overflow:visible !important;
}
`},Fn={format:Dn,version:On,name:Pn,parts:Tn},In="sullyos-chat-decoration",Hn=1,Gn="星轨 · 雾紫",qn={layout:{chatAvatarMode:"grouped",chatAvatarShape:"circle",chatAvatarSize:"medium",chatAvatarVisibility:"both",chatAvatarPlacement:"beside",chatAvatarAlign:"top",chatBubbleStyle:"modern",chatMessageSpacing:"spacious",chatShowTimestamp:"always",chatHeaderStyle:"default",chatInputStyle:"rounded",chatChromeStyle:"soft",chatHeaderAlign:"left",chatHeaderDensity:"default",chatStatusStyle:"subtle",chatSendButtonStyle:"circle",chatModuleAlign:"center",chatHideHeaderBuffs:!1},bubbles:{id:"acid-orbit-lavender",name:"雾紫星轨",type:"custom",user:{textColor:"#493958",backgroundColor:"#dcc9f0",borderRadius:21,opacity:1,tailMode:"none",voiceBarBg:"#eee5f7",voiceBarActiveBg:"#ded0ee",voiceBarBtnColor:"#c4b0ff",voiceBarWaveColor:"#9478af",voiceBarTextColor:"#584367"},ai:{textColor:"#493958",backgroundColor:"#f5effa",borderRadius:21,opacity:1,tailMode:"none",voiceBarBg:"#eee5f7",voiceBarActiveBg:"#ded0ee",voiceBarBtnColor:"#c4b0ff",voiceBarWaveColor:"#9478af",voiceBarTextColor:"#584367"}},background:{image:null,style:"plain"},psyche:{styleId:"stellar"},css:`/* ACID ORBIT / 酸性星轨 — SullyOS 完整聊天装扮
   银白细框 · 液态冷紫 · 深空。所有素材均为本地 CSS，无外链。
   导入 JSON 获得配套气泡与布局；CSS 也可独立粘贴至白框编辑器。 */
.sully-chat-root {
  --acid-ink: #10121f;
  --acid-text: #f0edff;
  --acid-muted: #bcb6d9;
  --acid-line: rgba(231,224,255,.43);
  --acid-violet: #c2b0ff;
  color: #f0edff !important;
  background-color: #10121f !important;
  background-image:
    radial-gradient(ellipse at 0% 82%, #8578d752, transparent 43%),
    radial-gradient(ellipse at 105% 12%, #787fd64a, transparent 39%),
    radial-gradient(circle at 32% 18%, #f4edff99 0 .7px, transparent 1px),
    radial-gradient(circle at 78% 61%, #c7bdff99 0 .6px, transparent 1px),
    radial-gradient(circle at 48% 79%, #f7edff66 0 .5px, transparent 1px),
    linear-gradient(155deg, #11131f, #171829 62%, #23253c) !important;
  background-size: auto, auto, 113px 157px, 163px 211px, 79px 131px, auto !important;
  font-family: "PingFang SC", "Microsoft YaHei", system-ui, sans-serif;
}
.sully-chat-header {
  padding-bottom: 27px !important;
  background: linear-gradient(115deg, #171927ed, #292b43e8) !important;
  color: #f0edff !important;
  border-bottom: 1px solid #e6deff4f !important;
  box-shadow: 0 8px 28px #00000026, inset 0 -1px #ffffff0a !important;
  overflow: visible !important;
}
.sully-chat-header::after {
  content: "ACID ORBIT  /  PRIVATE FREQUENCY";
  position: absolute; left: 18px; bottom: 7px; color: #c9c1e6;
  font: 8px/1.5 ui-monospace, monospace; letter-spacing: .22em;
  pointer-events: none;
}
.sully-chat-name { color: #f5f1ff !important; letter-spacing: .06em; }
.sully-chat-status, .sully-chat-token { color: #c3badf !important; }
.sully-chat-token { background: #d3c2ff16 !important; border: 1px solid #d3c2ff33 !important; }
.sully-chat-back, .sully-chat-trigger {
  color: #f3edff !important; background: #dbceff12 !important;
  border: 1px solid #d8cbff40 !important; border-radius: 50% !important;
}
.sully-chat-avatar, .sully-chat-message-avatar-img {
  border: 1px solid #efe9ffc9 !important;
  box-shadow: 0 0 0 3px #c6b3ff12, 0 0 15px #bba2ff2b !important;
}
.sully-chat-avatar-wrap { overflow: visible !important; }
.sully-chat-avatar-wrap::after {
  content: "✧"; position: absolute; right: -5px; bottom: -8px;
  color: #f3edff; font-size: 23px; line-height: 1;
  text-shadow: 0 0 9px #bba2ff; pointer-events: none;
}
.sully-chat-buffs button {
  color: #ded4ff !important; background: #b69ae915 !important;
  border: 1px solid #cbbcf536 !important; box-shadow: none !important;
}
.sully-chat-message { color: #c4bddb; }
.sully-chat-message-content { min-width: 0; }
.sully-chat-message-sender { color: #c9c1e4 !important; letter-spacing: .05em; }
.sully-bubble-ai, .sully-bubble-user {
  position: relative; border: 1px solid #e4dbff6b !important;
  padding: 12px 16px !important; font-size: 14px; line-height: 1.8;
  overflow-wrap: anywhere; word-break: normal;
  box-shadow: inset 0 1px 0 #ffffff2e, inset 0 -5px 15px #a79add10, 0 5px 20px #00000020 !important;
}
.sully-bubble-ai {
  color: #f1edff !important;
  background: linear-gradient(135deg, #383b53e8, #202332eb 70%, #3e3b58df) !important;
  border-radius: 5px 21px 21px 21px !important;
}
.sully-bubble-user {
  color: #25223f !important;
  background: linear-gradient(120deg, #eee7ff, #bfb3e9 68%, #d8cefa) !important;
  border-color: #f9f5ffd9 !important;
  border-radius: 21px 5px 21px 21px !important;
  box-shadow: inset 0 1px 4px #ffffffa8, 0 0 19px #b69aff26 !important;
}
.sully-bubble-ai::before, .sully-bubble-user::before { content: none !important; }
.sully-bubble-group-last::after {
  content: "✦"; position: absolute; bottom: -8px; right: 9px;
  color: #fff5ff; font: 16px/1 serif; text-shadow: 0 0 8px #a98bff;
  pointer-events: none;
}
.sully-emoji-msg { object-fit: contain; }
.sully-chat-system, .sully-chat-interaction {
  color: #cfc5ea !important; background: #171828b8 !important;
  border: 1px solid #d6c8ff2b !important; border-radius: 12px !important;
}
/* 语音：播放、等待、字幕共用同一套银紫材质。 */
.sully-voice-bar {
  color: #f4efff !important;
  background: linear-gradient(110deg, #34344f, #202236) !important;
  border: 1px solid #ddd2ff8a !important; border-radius: 22px !important;
  box-shadow: inset 0 0 14px #d5c7ff19, 0 0 12px #b9a1ff13 !important;
  min-height: 43px;
}
.sully-voice-bar-button {
  color: #fff !important; background: linear-gradient(140deg, #b4a0f3, #7764bc) !important;
  border: 1px solid #eadfff99; box-shadow: 0 0 11px #b69cf54d !important;
}
.sully-voice-bar-wave-segment { background: #e2d6ff !important; }
.sully-voice-bar-toggle { color: #eee4ff !important; background: #eee4ff1f !important; }
.sully-voice-bar-transcript {
  color: #e4daff !important; background: #1b1c31 !important;
  border: 1px solid #c9b6ff40; border-radius: 12px !important; overflow-wrap: anywhere;
}
/* 转账：状态保留原文字，另以边线区分。 */
.sully-chat-transfer-card, .sully-chat-transfer-receipt {
  color: #f3edff !important;
  background: radial-gradient(ellipse at 105% 105%, #c4aaff65, transparent 60%), linear-gradient(135deg, #57517b, #30364f 55%, #51486d) !important;
  border: 1px solid #e2d5ffb8 !important; border-radius: 22px 6px 22px 6px !important;
  box-shadow: inset 0 0 18px #dfceff21, 0 0 18px #bca3ff24 !important;
  max-width: 100%; overflow-wrap: anywhere;
}
.sully-chat-transfer-card { padding: 18px !important; }
.sully-chat-transfer-header { padding-bottom: 10px; border-bottom: 1px solid #ecdeff30; }
.sully-chat-transfer-brand { color: #f1eaff !important; letter-spacing: .1em; font-size: 11px !important; }
.sully-chat-transfer-icon {
  color: #faf5ff !important; background: #d6c6ff24 !important;
  border: 1px solid #e5d4ff7a; box-shadow: 0 0 15px #baa0ff35;
}
.sully-chat-transfer-watermark { color: #e5d8ff !important; opacity: .14 !important; transform: rotate(-16deg); }
.sully-chat-transfer-amount { color: #fbf6ff !important; font-variant-numeric: tabular-nums; letter-spacing: .02em !important; }
.sully-chat-transfer-card .sully-chat-transfer-amount { font-size: 29px !important; font-weight: 500 !important; margin: 13px 0 9px !important; }
.sully-chat-transfer-note {
  color: #e1d5f5 !important; white-space: normal !important;
  overflow: visible !important; overflow-wrap: anywhere; font-size: 12px !important;
}
.sully-chat-transfer-recipient { color: #dbd0ef !important; }
.sully-chat-transfer-status { color: #fff2ff !important; background: #e2d4ff20 !important; border-radius: 5px !important; }
.sully-chat-transfer-card[data-status="accepted"], .sully-chat-transfer-receipt[data-status="accepted"] { border-color: #bce5df !important; }
.sully-chat-transfer-card[data-status="returned"], .sully-chat-transfer-receipt[data-status="returned"] { border-color: #b5b3c6 !important; background: linear-gradient(135deg, #454458, #292c3e) !important; }
.sully-chat-transfer-overlay { background: #0a0b19bf !important; }
.sully-chat-transfer-dialog { background: #232438 !important; color: #f0eaff !important; border: 1px solid #d3c4ff91; }
.sully-chat-transfer-dialog div, .sully-chat-transfer-dialog span { background: transparent !important; color: inherit !important; }
.sully-chat-transfer-dialog button { background: #3c3b55 !important; color: #f3edff !important; border: 1px solid #d6c7ff70; min-height: 44px; }
.sully-chat-transfer-dialog .sully-chat-transfer-accept { background: linear-gradient(120deg, #d9c7ff, #ac9bdd) !important; color: #231e39 !important; }
/* 心象：保留原有折叠/展开，不覆盖其交互结构。 */
.sully-psyche-card {
  background: linear-gradient(125deg, #24253cf5, #171c2bf5) !important;
  color: #e9e1ff !important; border: 1px solid #d2c4ff6b !important;
  border-radius: 4px 20px 4px 20px !important;
  box-shadow: inset 3px 0 #c6afff80, 0 0 20px #a89ade14 !important;
}
.sully-psyche-title, .sully-psyche-subtitle { color: #d5c3ff !important; letter-spacing: .16em !important; }
.sully-psyche-preview, .sully-psyche-body { color: #ddd4f1 !important; line-height: 1.9 !important; overflow-wrap: anywhere; }
/* 用户要求全套 card：所有已开放种类统一外壳。HTML 沙盒内容保持自身样式。 */
.sully-chat-card[data-card-kind] {
  --sully-card-background: linear-gradient(135deg, #32344beF, #1d2235f5);
  --sully-card-color: #ece5ff;
  --sully-card-border: 1px solid #ddd0ff80;
  --sully-card-radius: 18px 5px 18px 5px;
  --sully-card-shadow: inset 0 1px 0 #fff2, 0 6px 22px #0002;
}
.sully-chat-card[data-card-kind] .sully-chat-card-surface { overflow: visible; }
.sully-chat-card[data-card-kind]:not(:where([data-card-kind="transfer"], [data-card-kind="html_card"], [data-card-variant="qixi_event_card"], [data-card-variant="like520_card"])) .sully-chat-card-content :is(div,section,article,header,footer,button,a,p,span,h2,h3,h4,h5,small,strong,b,label,li,blockquote,details,summary,pre) {
  background-color: transparent !important; background-image: none !important;
  color: #e6dff6 !important; border-color: #d1c0f43b !important;
}
.sully-chat-card[data-card-kind]:not(:where([data-card-kind="transfer"], [data-card-kind="html_card"], [data-card-variant="qixi_event_card"], [data-card-variant="like520_card"])) .sully-chat-card-content .sully-chat-qr-surface {
  background-color: #ffffff !important;
}
.sully-chat-card[data-card-kind]:not(:where([data-card-kind="transfer"], [data-card-kind="html_card"], [data-card-variant="qixi_event_card"], [data-card-variant="like520_card"])) .sully-chat-card-content .sully-chat-meter-fill {
  background-color: #c9b1bd !important;
}
.sully-chat-card[data-card-kind]:not(:where([data-card-kind="transfer"], [data-card-kind="html_card"], [data-card-variant="qixi_event_card"], [data-card-variant="like520_card"])) .sully-chat-card-content :is(h2,h3,h4,h5,strong,b) { color: #fff4ff !important; }
.sully-chat-card[data-card-kind] .sully-chat-card-content button {
  border-radius: 9px !important;
}
.sully-chat-card[data-card-kind="transfer"] { --sully-card-background: transparent; --sully-card-border: 0; --sully-card-shadow: none; }
.sully-chat-card[data-card-kind="transfer"] .sully-chat-card-surface { overflow: visible; }
.sully-chat-card[data-card-kind="music_card"] { --sully-card-background: linear-gradient(125deg, #514567, #23263f 70%); }
.sully-chat-card[data-card-kind="score_card"] { --sully-card-background: linear-gradient(120deg, #34344a, #49405d); }
.sully-chat-card[data-card-kind="world_card"], .sully-chat-card[data-card-kind="vr_card"] { --sully-card-background: radial-gradient(ellipse at top right, #71729270, transparent), #202737; }
.sully-collaboration-file { color: #f2ebff !important; background: transparent !important; border-color: #d2c3ff70 !important; border-radius: 16px !important; }
.sully-collaboration-file-icon { color: #d9c6ff !important; }
.sully-collaboration-file-name { color: #f6efff !important; overflow-wrap: anywhere; }
.sully-collaboration-file-detail, .sully-collaboration-file-meta { color: #bdb3d6 !important; }
.sully-collaboration-file-action { color: #f3eaff !important; border: 1px solid #c9b2ff66; border-radius: 9px; }
.sully-schedule-change { color: #e7dcff !important; background: #2c2b42 !important; border: 1px solid #d5c2ff6b !important; }
/* 输入区保留应用的 safe-bottom，不固定高度、不盖住功能面板。 */
.sully-chat-inputbar { color: #e9e2ff !important; background: linear-gradient(0deg, #25273bf5, #171b2df5) !important; border-top: 1px solid #ded2ff45 !important; }
.sully-chat-composer { gap: 8px !important; }
.sully-chat-input-wrap {
  background: #d5c6ff0e !important; border: 1px solid #e2d5ff75 !important;
  border-radius: 25px !important; box-shadow: inset 0 0 14px #bbafff12 !important;
}
.sully-chat-textarea { color: #f0e9ff !important; background: transparent !important; font-size: 16px !important; caret-color: #dccbff; }
.sully-chat-textarea::placeholder { color: #afa6c9 !important; }
.sully-chat-actions-button { color: #ede4ff !important; background: #b6a2eb14 !important; border: 1px solid #d3c2ff73 !important; border-radius: 50% !important; }
.sully-chat-send-button {
  color: #fffaff !important; background: linear-gradient(135deg, #c0b0f0, #7866b8) !important;
  border: 1px solid #e1d6ffbf !important; box-shadow: inset 0 0 9px #fff4, 0 0 17px #aa8eff52 !important;
}
.sully-chat-panel, .sully-chat-emoji-suggestions, .sully-chat-auto-reply { background: #242638 !important; color: #e7def7 !important; border-color: #c1addc4d !important; }
.sully-chat-panel button:not(:where(.sully-chat-page-dot, .sully-chat-bubble-danger)) { color: #e7def7 !important; background: #d3c3ff12 !important; border-color: #d3c3ff40 !important; }
.sully-chat-panel button div:not(.sully-chat-badge-dot), .sully-chat-panel button span:not(.sully-chat-swatch-dot):not(.sully-chat-badge-dot) { color: inherit !important; background-color: transparent !important; }
.sully-chat-panel .sully-chat-bubble-search { color: #e7def7 !important; background: #191b2b !important; border-color: #d3c3ff40 !important; }
.sully-chat-panel .sully-chat-bubble-search::placeholder { color: #9c92b8 !important; }
.sully-chat-panel .sully-chat-bubble-pill { background: #d3c3ff12 !important; border-color: #d3c3ff40 !important; color: #e7def7 !important; }
.sully-chat-panel .sully-chat-bubble-pill button:not(:where(.sully-chat-bubble-danger)) { color: inherit !important; background: transparent !important; border-color: transparent !important; }
.sully-chat-panel .sully-chat-bubble-pill[data-active="true"], .sully-chat-panel .sully-chat-bubble-chip[data-active="true"] { background: #6d5aa8 !important; border-color: #cbb8ff !important; color: #ffffff !important; }
.sully-chat-panel .sully-chat-bubble-danger { background: #dc2626 !important; color: #ffffff !important; border-color: #f87171 !important; }
.sully-chat-panel .sully-chat-page-dot { background: #d3c3ff40 !important; border: 0 !important; padding: 0 !important; }
.sully-chat-panel .sully-chat-page-dot[data-active="true"] { background: #dccbff !important; }
.sully-chat-root :is(button,a,textarea):not(:where(.sully-chat-textarea)):focus-visible { outline: 2px solid #e4d1ff !important; outline-offset: 3px; }
.sully-chat-textarea:focus { outline: none; }
.sully-chat-root .sully-chat-input-wrap:focus-within { border-color: currentColor !important; }
.sully-chat-send-button, .sully-chat-actions-button, .sully-chat-transfer-card { transition: transform .18s ease, box-shadow .18s ease !important; }
@media (hover:hover) {
  .sully-chat-send-button:hover, .sully-chat-actions-button:hover { transform: translateY(-2px); }
  .sully-chat-transfer-card:hover { transform: translateY(-2px); box-shadow: inset 0 0 18px #dfceff21, 0 0 24px #bca3ff45 !important; }
}
@media (prefers-reduced-motion:reduce) {
  .sully-chat-root :is(button,a), .sully-chat-transfer-card, .sully-voice-bar-wave-segment { animation: none !important; transition: none !important; }
}

/* SECOND CONTACT — 非对称轨道通讯舱。 */
.sully-chat-root {
  background-image:
    url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='430' height='860' viewBox='0 0 430 860'%3E%3Cg fill='none' stroke='%23c9b7fc' stroke-opacity='.22'%3E%3Cellipse cx='378' cy='358' rx='103' ry='346' transform='rotate(32 378 358)'/%3E%3Cellipse cx='378' cy='358' rx='113' ry='358' transform='rotate(32 378 358)'/%3E%3Cpath d='M16 0V860M414 0V860M0 718H430' stroke-dasharray='2 9'/%3E%3C/g%3E%3Cg fill='%23e7d6ff' fill-opacity='.5'%3E%3Cpath d='M337 87l3 16 15 3-15 3-3 16-3-16-15-3 15-3zM47 641l2 11 11 2-11 2-2 11-2-11-11-2 11-2z'/%3E%3C/g%3E%3C/svg%3E"),
    radial-gradient(ellipse at 104% 52%, #b6a1f340, transparent 48%),
    radial-gradient(ellipse at -5% 89%, #76679a4d, transparent 42%),
    linear-gradient(148deg, #0d0e17, #202031 75%, #171822) !important;
  background-size: 100% auto, auto, auto, auto !important;
}
.sully-chat-header {
  position: relative !important; isolation: isolate;
  padding-top: calc(var(--safe-top, 0px) + 86px) !important;
  padding-bottom: 24px !important;
  background: linear-gradient(165deg, #c7b8e51a, #0d0e19d9 72%) !important;
  border-bottom: 1px solid #ddd3ec9c !important;
  border-radius: 0 0 34px 0 !important;
}
.sully-chat-header::before {
  content: "Acid Orbit"; position: absolute; left: 19px;
  top: calc(var(--safe-top, 0px) + 8px); right: 12px; height: 69px;
  color: #e5ddf1; font: italic 55px/.98 Georgia, "Times New Roman", serif;
  letter-spacing: -4px; padding: 3px 0 10px;
  border-bottom: 1px solid #d5c4ee42;
  text-shadow: 1px 1px #17131f, -1px -1px #fff8, 0 0 28px #b497ff40;
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='116' height='72' viewBox='0 0 116 72'%3E%3Cg fill='none' stroke='%23dfd5f6'%3E%3Cellipse cx='61' cy='36' rx='52' ry='15' transform='rotate(-32 61 36)'/%3E%3Cellipse cx='61' cy='36' rx='25' ry='30' transform='rotate(28 61 36)'/%3E%3C/g%3E%3Cpath fill='%23f7edff' d='M61 9l4 22 20 5-20 4-4 24-4-24-20-4 20-5z'/%3E%3C/svg%3E") right center/100px 64px no-repeat;
  pointer-events: none;
}
.sully-chat-header::after { content: "◈  PRIVATE LINK     /     ACID ORBIT"; left: 20px; font-size: 7px; letter-spacing: .26em; }
.sully-chat-name { font-size: 18px !important; letter-spacing: .15em; }
.sully-chat-back, .sully-chat-trigger { border-radius: 3px 12px 3px 12px !important; }
.sully-chat-buffs button { border-radius: 2px !important; }
/* 与气泡实际顶边严格对齐，覆盖布局微调中的 top:-.5rem。 */
.sully-chat-root .sully-chat-message-ai > .sully-chat-message-avatar-slot,
.sully-chat-root .sully-chat-message-user > .sully-chat-message-avatar-slot {
  top: 0 !important; bottom: auto !important; transform: none !important;
}
.sully-chat-avatar-wrap::before {
  content: ""; position: absolute; inset: -4px;
  border: 1px solid #cbb9e67d; border-radius: 4px 13px 4px 13px;
  transform: rotate(-9deg); pointer-events: none;
}
.sully-chat-avatar-wrap::after { content: "+"; bottom: -5px; right: -6px; font: 16px/1 monospace; }
.sully-chat-message-avatar-img { border-radius: 3px 10px 3px 10px !important; }
.sully-chat-message-content { overflow: visible; }
.sully-bubble-ai, .sully-bubble-user { padding: 13px 16px !important; border-width: 1px !important; }
.sully-bubble-ai {
  border-radius: 0 22px 3px 16px !important;
  border-color: #ded3f79e !important;
  background: linear-gradient(113deg, #b7a6d02b, #222332e8 37%, #393343df) !important;
  box-shadow: inset 3px 0 #e1d5f73d, inset 0 1px #fff3, 5px 5px 0 #b19ad410 !important;
}
.sully-bubble-user {
  border-radius: 22px 0 16px 3px !important;
  background: linear-gradient(112deg, #f0e8f7, #bfacd9 60%, #e9ddf5 100%) !important;
  box-shadow: inset -3px 0 #fff8, 4px 4px 0 #c7afe520 !important;
}
.sully-bubble-group-last::after {
  content: "✳"; right: -7px; bottom: -10px; font-size: 23px;
  color: #e8d9ff; text-shadow: 1px 1px #5c4777, 0 0 11px #af8ae3;
}
.sully-voice-bar { border-radius: 2px 20px 2px 20px !important; box-shadow: 3px 3px 0 #c4a8e62b !important; }
.sully-chat-message:not(:has(.sully-bubble-ai, .sully-bubble-user)) .sully-voice-bar-shell { margin-top: 0 !important; }
.sully-voice-bar-wave-segment { min-height: 3px; }
/* 银紫票券：信息在左，切割轨道和微型印字留在右侧。 */
.sully-chat-transfer-card {
  border-radius: 2px 26px 2px 26px !important;
  padding: 17px 18px 15px !important;
  background:
    repeating-linear-gradient(90deg, #ddd0f529 0 1px, transparent 1px 4px) right 15px bottom 15px/32px 20px no-repeat,
    radial-gradient(ellipse at 106% 9%, #efdeff70, transparent 52%),
    linear-gradient(122deg, #73647e, #343240 53%, #9985ad) !important;
  border-color: #f3e1ffba !important;
  box-shadow: inset 0 1px #fff8, 5px 5px 0 #100f19, 6px 6px 0 #d1bcea70 !important;
}
.sully-chat-transfer-card::before {
  content: ""; position: absolute; width: 150px; height: 60px;
  right: -45px; top: 25px; transform: rotate(-50deg);
  border: 1px solid #f1dcff66; border-radius: 50%;
  box-shadow: 0 0 0 7px #d6baec12, 0 0 0 8px #ebd2ff36; pointer-events: none;
}
.sully-chat-transfer-card::after {
  content: "ORBIT / TRANSFER"; display: block; margin-top: 14px; padding-top: 8px;
  border-top: 1px dashed #ecd9fc77; color: #e5d5f0;
  font: 7px/1.4 ui-monospace, monospace; letter-spacing: .18em; pointer-events: none;
}
.sully-chat-transfer-card .sully-chat-transfer-amount { font: 36px/1.2 Georgia,serif !important; letter-spacing: -1px !important; }
.sully-chat-transfer-header { border-bottom-style: dashed; }
.sully-chat-transfer-icon { border-radius: 2px 9px 2px 9px !important; }
.sully-chat-transfer-watermark { opacity: .09 !important; }
.sully-chat-transfer-status { padding: 2px 7px !important; border: 1px solid #ede0ff66; border-radius: 0 !important; }
.sully-chat-transfer-receipt { border-radius: 2px 14px 2px 14px !important; border-left-width: 3px !important; }
.sully-psyche-card { border-radius: 0 25px 0 15px !important; border-left: 3px double #e2c7ff !important; }
.sully-chat-card[data-card-kind]:not([data-card-kind="transfer"]) {
  --sully-card-radius: 2px 23px 2px 14px;
  --sully-card-border: 1px solid #dac4eb96;
  --sully-card-shadow: 4px 4px 0 #100f19, 5px 5px 0 #baa2d03d;
}
.sully-chat-card[data-card-kind]:not([data-card-kind="transfer"]) .sully-chat-card-surface { border-top: 3px double #dcc9eb99; }
.sully-chat-inputbar { border-radius: 24px 0 0 0; border-top: 1px solid #dfc9f394 !important; background: linear-gradient(105deg,#383040f5,#151622fa) !important; }
.sully-chat-input-wrap { border-radius: 2px 18px 2px 18px !important; border-bottom: 3px double #d9c6ef99 !important; }
.sully-chat-actions-button, .sully-chat-send-button { border-radius: 3px 13px 3px 13px !important; }
.sully-chat-send-button { background: linear-gradient(135deg,#ece1fa,#ad92ce 55%,#635279) !important; box-shadow: 3px 3px 0 #a58cbd36 !important; }
/* 日程修改回执：明确覆盖默认浅色主题的每个文字层。 */
.sully-schedule-change {
  color: #f3edff !important; background: #252335 !important;
  border: 1px solid #d6c2ef !important; border-radius: 2px 20px 2px 16px !important;
  box-shadow: 0 10px 30px #08071180, inset 3px 0 #c4a9e6 !important;
  padding: 13px !important;
}
.sully-schedule-change-kicker { color: #f3edff !important; font-size: 12px !important; }
.sully-schedule-change-count { color: #d1c5e0 !important; font-size: 11px !important; }
.sully-schedule-change-mark { color: #241d32 !important; background: #d8c2f2 !important; border-radius: 2px 8px 2px 8px !important; }
.sully-schedule-change-row {
  background: #363145 !important; border: 1px solid #b89ecb40;
  border-radius: 3px 10px 3px 10px !important;
  grid-template-columns: 42px minmax(0,1fr) 14px minmax(0,1.15fr) !important;
  padding: 8px 7px !important;
}
.sully-schedule-change-time { color: #e2cafa !important; font-size: 11px !important; font-variant-numeric: tabular-nums; }
.sully-schedule-change-before { color: #c5b9d3 !important; text-decoration-color: #b4a2c7 !important; }
.sully-schedule-change-arrow { color: #dec4fa !important; }
.sully-schedule-change-after { color: #fff4ff !important; font-weight: 700 !important; }
.sully-schedule-change-before, .sully-schedule-change-after {
  font-size: 12px !important; line-height: 1.65 !important;
  white-space: normal !important; overflow-wrap: anywhere; overflow: visible !important;
}
.sully-schedule-change-shine { display: none !important; }

/* 参考图版：无英文顶栏，圆润玻璃与蓝紫星云。 */
.sully-chat-root {
  background-color: #111522 !important;
  background-image:
    radial-gradient(ellipse at 64% 38%, #d1b6d16b, transparent 23%),
    radial-gradient(ellipse at 72% 26%, #8295f075, transparent 29%),
    radial-gradient(ellipse at 50% 64%, #758cdc63, transparent 28%),
    radial-gradient(ellipse at 12% 108%, #b5c0ff96, transparent 38%),
    radial-gradient(ellipse at 108% 88%, #cbb4dc96, transparent 29%),
    url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='290'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.82' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Cpath fill='%23aab8e9' opacity='.16' filter='url(%23n)' d='M0 0h240v290H0z'/%3E%3Cg fill='%23e9e4ff'%3E%3Ccircle cx='19' cy='36' r='.65'/%3E%3Ccircle cx='137' cy='84' r='.55'/%3E%3Ccircle cx='204' cy='237' r='.9'/%3E%3Ccircle cx='92' cy='179' r='.7'/%3E%3Ccircle cx='38' cy='252' r='.45'/%3E%3Cpath opacity='.65' d='M193 39l1 6 6 1-6 1-1 6-1-6-6-1 6-1z'/%3E%3C/g%3E%3C/svg%3E"),
    linear-gradient(145deg,#10131e,#181d30 68%,#222d48) !important;
  background-size: auto,auto,auto,auto,auto,240px 290px,auto !important;
}
.sully-chat-header {
  padding-top: calc(var(--safe-top, 0px) + 17px) !important;
  padding-bottom: 17px !important;
  background: linear-gradient(120deg,#151929e8,#393e678c) !important;
  border: 1px solid #c8beff80 !important; border-top: 0 !important;
  border-radius: 0 0 25px 25px !important;
  box-shadow: inset 0 -1px 1px #e3d8ff73,0 4px 16px #a58bfc1c !important;
}
.sully-chat-header::before, .sully-chat-header::after { content: none !important; }
.sully-chat-name { color:#f4edff !important; font-size:20px !important; letter-spacing:.025em !important; }
.sully-chat-name::after { content:" ✦"; color:#e4d5ff; text-shadow:0 0 10px #c2a8ff; pointer-events:none; }
.sully-chat-avatar { width:48px !important; height:48px !important; border-radius:50% !important; border:1px solid #e0d4ffbd !important; box-shadow:0 0 16px #c9b1ff36 !important; }
.sully-chat-back, .sully-chat-trigger {
  border-radius:50% !important; background:#a8a4da12 !important;
  border:1px solid #c7baff55 !important; box-shadow:inset 0 1px #fff1 !important;
  min-width:36px; min-height:36px;
}
.sully-chat-buffs button { border-radius:12px !important; background:#bcb0ef0f !important; border:1px solid #c0b3ed36 !important; }
.sully-chat-avatar-wrap::before { content:none !important; }
.sully-chat-avatar-wrap::after { content:none !important; }
.sully-chat-message-avatar-img { border-radius:50% !important; border:1px solid #dcd1ffb3 !important; box-shadow:0 0 11px #bba8f636 !important; }
.sully-bubble-ai,.sully-bubble-user {
  padding:12px 15px !important; border-radius:20px !important;
  border:1px solid #e2dbff99 !important;
  box-shadow:inset 0 1px 5px #f1eaff30,0 0 14px #b7a5e920 !important;
}
.sully-bubble-ai { background:linear-gradient(135deg,#252b3dda,#4b507aa8) !important; color:#f3efff !important; border-top-left-radius:5px !important; }
.sully-bubble-user { background:linear-gradient(125deg,#eee6ffed,#b6ade2eb) !important; color:#282641 !important; border-top-right-radius:5px !important; box-shadow:inset 0 1px 6px #fff8,0 0 16px #c4adff4d !important; }
.sully-bubble-group-last::after { content:"✦"; right:-5px; bottom:-7px; color:#fff3ff; font:21px/1 serif; text-shadow:0 0 8px #dac1ff; }
.sully-voice-bar { border-radius:26px !important; background:linear-gradient(120deg,#2e3451df,#7a79b291) !important; border:1px solid #ded4ffae !important; box-shadow:inset 0 0 12px #dad0ff29,0 0 12px #a998ff24 !important; }
.sully-voice-bar-button { width:32px !important;height:32px !important; border-radius:50% !important; background:linear-gradient(140deg,#9e99e8,#6352a5) !important; }
.sully-chat-transfer-card { border-radius:22px !important; background:linear-gradient(130deg,#434b77df,#9e94c399) !important; box-shadow:inset 0 0 18px #dacfff33,0 0 14px #b49afa2e !important; }
.sully-chat-transfer-card::before,.sully-chat-transfer-card::after { content:none !important; }
.sully-chat-transfer-header { border-bottom-style:solid; }
.sully-chat-transfer-card .sully-chat-transfer-amount { font:500 29px/1.3 system-ui,sans-serif !important; letter-spacing:0 !important; }
.sully-chat-transfer-icon { border-radius:50% !important; }
.sully-chat-transfer-receipt,.sully-psyche-card { border-radius:18px !important; border-left-width:1px !important; }
.sully-chat-card[data-card-kind]:not([data-card-kind="transfer"]) {
  --sully-card-background:linear-gradient(125deg,#303850df,#646b9896);
  --sully-card-radius:22px; --sully-card-border:1px solid #d5cbffaa;
  --sully-card-shadow:inset 0 0 16px #dfd4ff26,0 0 14px #baacf024;
}
.sully-chat-card[data-card-kind]:not([data-card-kind="transfer"]) .sully-chat-card-surface { border-top:1px solid #d5cbffaa !important; }
.sully-chat-inputbar {
  background:linear-gradient(120deg,#1e263bdc,#666ca98c) !important;
  border:1px solid #cfc6ff85 !important;
  border-radius:30px 30px 0 0 !important;
  box-shadow:inset 0 1px 1px #ffffff24,0 -3px 20px #c4b7ff16 !important;
}
.sully-chat-composer { padding:10px !important; gap:8px !important; align-items:flex-end !important; }
.sully-chat-input-wrap { border:1px solid #c6beed75 !important; border-radius:26px !important; background:#b0b8ef0b !important; box-shadow:inset 0 0 12px #a5b2e916 !important; }
.sully-chat-textarea { padding:10px 12px !important; line-height:24px !important; }
.sully-chat-input-wrap button { color:#c9c4ec !important; }
.sully-chat-actions-button,.sully-chat-send-button { border-radius:50% !important; width:44px !important;height:44px !important; min-width:44px;min-height:44px; }
.sully-chat-actions-button { background:#24294088 !important; border:1px solid #cfc3ff8a !important; }
.sully-chat-send-button { background:linear-gradient(135deg,#b6b0f5,#7975c6) !important; border:1px solid #efe5ffd4 !important; box-shadow:inset 0 0 9px #fff5,0 0 18px #bba3ff60 !important; }

/* 居中肖像顶栏：角色成为视觉中心，两侧保留真实操作。 */
.sully-chat-header {
  padding-top:calc(var(--safe-top,0px) + 15px) !important;
  padding-bottom:15px !important;
  border-radius:0 0 34px 34px !important;
  background:radial-gradient(ellipse at 50% 12%,#b1a2f530,transparent 64%),linear-gradient(115deg,#171c30e8,#292e4ae0) !important;
}
.sully-chat-header .sully-chat-avatar {
  width:44px !important;height:44px !important;
  border:2px solid #e7dcffbd !important;
  box-shadow:0 0 0 4px #c1b0f317,0 0 0 5px #cfc2ff40,0 0 22px #b29cf64a !important;
  margin-bottom:5px;
}
.sully-chat-header .sully-chat-name {
  font-size:18px !important;line-height:1.5 !important;
  letter-spacing:.12em !important; max-width:100%; overflow-wrap:anywhere;
}
.sully-chat-header .sully-chat-name::before { content:"✧ ";font-size:12px;color:#c9b9f1; }
.sully-chat-header .sully-chat-name::after { content:" ✧";font-size:12px;color:#c9b9f1; }
.sully-chat-header .sully-chat-status { font-size:10px !important;line-height:1.6 !important; }
.sully-chat-header .sully-chat-back,.sully-chat-header .sully-chat-trigger {
  top:12px !important;bottom:auto !important;
  width:38px;height:38px;min-width:38px;min-height:38px;
  border-color:#c6b9ef45 !important;background:#ccc1f20a !important;
}
.sully-chat-header .sully-chat-token { font-size:8px !important;padding:2px 5px !important;border-radius:9px !important; }
.sully-chat-header .sully-chat-buffs { margin-top:3px; }
.sully-chat-header .sully-chat-buffs button { padding:4px 7px !important; }
.sully-chat-header::after {
  content:"◇" !important;position:absolute;left:50%;right:auto;top:auto;bottom:-8px;
  transform:translateX(-50%);color:#e4d4ff;font:14px/1 serif;
  text-shadow:0 0 8px #c1a6ff;pointer-events:none;
}

/* 横向角色名片：右侧整幅肖像、左侧信息与逐行情绪。 */
.sully-chat-header {
  isolation:isolate; min-height:166px !important;
  padding:calc(var(--safe-top,0px) + 20px) 39% 20px 58px !important;
  border-radius:0 0 23px 23px !important;
  background:linear-gradient(100deg,#171b2ff5 0%,#303653eb 52%,#8e85bda8 100%) !important;
  box-shadow:inset 0 -1px #e0d3ff66,0 5px 22px #090d2226 !important;
}
.sully-chat-header::before,.sully-chat-header::after { content:none !important; }
.sully-chat-header .sully-chat-avatar {
  position:absolute !important; top:var(--safe-top,0px) !important;right:0 !important;
  width:46% !important;height:calc(100% - var(--safe-top,0px)) !important;
  object-fit:cover !important;object-position:50% 35% !important;
  border:0 !important;border-radius:0 0 23px 0 !important;
  margin:0 !important;box-shadow:none !important;opacity:.83;z-index:-1;
  mask-image:linear-gradient(90deg,transparent,#000 42%);
  -webkit-mask-image:linear-gradient(90deg,transparent,#000 42%);
}
.sully-chat-header .sully-chat-info { position:relative;z-index:1;width:100%; }
.sully-chat-header .sully-chat-name {
  text-align:left !important;font-size:20px !important;letter-spacing:.06em !important;
  line-height:1.4 !important;margin:0 0 5px !important;
  text-shadow:0 1px 8px #11182a8c;
}
.sully-chat-header .sully-chat-name::before,.sully-chat-header .sully-chat-name::after { content:none !important; }
.sully-chat-header .sully-chat-status { justify-content:flex-start !important;gap:7px !important; }
.sully-chat-header .sully-chat-back {
  position:absolute !important;left:12px !important;right:auto !important;
  top:calc(var(--safe-top,0px) + 18px) !important;bottom:auto !important;
  margin:0 !important;border:0 !important;background:transparent !important;box-shadow:none !important;
  width:38px;height:38px;z-index:2;
}
.sully-chat-header .sully-chat-trigger {
  position:absolute !important;right:13px !important;left:auto !important;
  top:auto !important;bottom:13px !important;margin:0 !important;
  background:#242b4799 !important;border:1px solid #e0d1ff70 !important;z-index:2;
}
.sully-chat-header .sully-chat-buffs { margin-top:10px !important; }
.sully-chat-header .sully-chat-buffs > div:not([aria-hidden]) {
  display:flex !important;flex-direction:column !important;align-items:stretch !important;
  gap:0 !important;white-space:normal !important;overflow:visible !important;padding:0 !important;
}
.sully-chat-header .sully-chat-buffs button {
  display:block !important;width:100% !important;max-width:100% !important;
  text-align:left !important;white-space:normal !important;overflow-wrap:anywhere;
  padding:7px 0 !important;font-size:10px !important;line-height:1.35 !important;
  font-weight:500 !important;letter-spacing:.03em;
  color:#e4ddf7 !important;background:transparent !important;
  border:0 !important;border-top:1px solid #d8c9ff33 !important;border-radius:0 !important;
  box-shadow:none !important;
}

/* 紧凑角色状态栏：两侧留空，肖像仅占右端一小片。 */
.sully-chat-header {
  width:calc(100% - 28px) !important;max-width:380px !important;
  margin:calc(var(--safe-top,0px) + 9px) auto 6px !important;
  min-height:0 !important;padding:10px 92px 10px 40px !important;
  border:1px solid #c9bcf877 !important;border-radius:8px 20px 8px 14px !important;
  background:linear-gradient(105deg,#171e32ed,#303959e6 65%,#8277b195) !important;
}
.sully-chat-header .sully-chat-avatar {
  top:0 !important;right:0 !important;width:108px !important;height:100% !important;
  border-radius:0 19px 7px 0 !important;object-position:50% 38% !important;
  opacity:.7;mask-image:linear-gradient(90deg,transparent,#000 54%);
  -webkit-mask-image:linear-gradient(90deg,transparent,#000 54%);
}
.sully-chat-header .sully-chat-name {
  font-size:15px !important;line-height:1.25 !important;margin:0 0 3px !important;
  letter-spacing:.04em !important;
}
.sully-chat-header .sully-chat-status { font-size:9px !important;line-height:1.2 !important;gap:5px !important; }
.sully-chat-header .sully-chat-back {
  top:8px !important;left:4px !important;width:32px !important;height:32px !important;
  min-width:32px !important;min-height:32px !important;padding:6px !important;
}
.sully-chat-header .sully-chat-trigger {
  right:7px !important;bottom:7px !important;width:28px !important;height:28px !important;
  min-width:28px !important;min-height:28px !important;padding:5px !important;
  border-radius:5px 10px 5px 10px !important;
}
.sully-chat-header .sully-chat-buffs { margin-top:4px !important; }
.sully-chat-header .sully-chat-buffs > div:not([aria-hidden]) { flex-direction:row !important;flex-wrap:wrap !important;gap:3px 8px !important; }
.sully-chat-header .sully-chat-buffs button {
  width:auto !important;max-width:100% !important;padding:2px 0 2px 5px !important;
  font-size:8px !important;line-height:1.2 !important;border-top:0 !important;
  border-left:2px solid #c3b0fa80 !important;
}
.sully-chat-header::after {
  content:"" !important;position:absolute;left:40px;right:92px;bottom:-1px;top:auto;
  width:auto;height:2px;transform:none;background:linear-gradient(90deg,#cfbfff,transparent);
  border:0;box-shadow:0 0 6px #bd9eff55;pointer-events:none;
}
/* ACID GOTHIC LACE */
/* Scallop2 adaptation. Scallop2 — CC0 / Public Domain. Source: https://freesvg.org/scallop2 ; supplied SVG preserved in scallop2-source.svg. */
.sully-chat-inputbar {
  margin-top:20px !important;border-radius:0 !important;
  border-top:1px solid #cbb7ec80 !important;
  background:linear-gradient(120deg,#191728f5,#35334ded) !important;
}
.sully-chat-inputbar::before {
  content:"" !important;position:absolute;left:0;right:0;top:-20px;height:20px;
  background:url("data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22601.40625%22%20height%3D%2265.03125%22%20viewBox%3D%22128.6875%20738.03125%20601.40625%2065.03125%22%3E%3C!--%20Scallop2%20%E2%80%94%20CC0%20%2F%20Public%20Domain.%20Source%3A%20https%3A%2F%2Ffreesvg.org%2Fscallop2%20%3B%20supplied%20SVG%20preserved%20in%20scallop2-source.svg.%20--%3E%3Cpath%20fill%3D%22%23e9e0f2%22%20d%3D%22m%20128.6875%2C803.0625%200%2C-85.03125%20601.40625%2C0%200%2C85.03125%20c%20-9.48684%2C0%20-17.62648%2C-5.74516%20-21.15625%2C-13.9375%20-8.28945%2C3.29843%20-18.1036%2C1.584%20-24.8125%2C-5.125%20-1.70379%2C-1.70377%20-3.09787%2C-3.59607%20-4.15625%2C-5.625%20-1.05837%2C2.02893%20-2.42121%2C3.92123%20-4.125%2C5.625%20-6.70901%2C6.709%20-16.55434%2C8.42343%20-24.84375%2C5.125%20-3.52982%2C8.19234%20-11.66942%2C13.9375%20-21.15625%2C13.9375%20-9.48684%2C0%20-17.62648%2C-5.74516%20-21.15625%2C-13.9375%20-8.28945%2C3.29843%20-18.1036%2C1.584%20-24.8125%2C-5.125%20-1.70379%2C-1.70377%20-3.06662%2C-3.59607%20-4.125%2C-5.625%20-1.05838%2C2.02893%20-2.45246%2C3.92123%20-4.15625%2C5.625%20-6.70902%2C6.709%20-16.52305%2C8.42343%20-24.8125%2C5.125%20-3.52976%2C8.19234%20-11.66942%2C13.9375%20-21.15625%2C13.9375%20-9.48682%2C0%20-17.6265%2C-5.74516%20-21.15625%2C-13.9375%20-8.28942%2C3.29843%20-18.10361%2C1.584%20-24.8125%2C-5.125%20-1.7038%2C-1.70377%20-3.09787%2C-3.59607%20-4.15625%2C-5.625%20-1.05837%2C2.02893%20-2.42121%2C3.92123%20-4.125%2C5.625%20-6.70906%2C6.709%20-16.52303%2C8.42343%20-24.8125%2C5.125%20-3.52975%2C8.19234%20-11.66937%2C13.9375%20-21.15625%2C13.9375%20-9.48682%2C0%20-17.65774%2C-5.74516%20-21.1875%2C-13.9375%20-8.28947%2C3.29843%20-18.10362%2C1.584%20-24.8125%2C-5.125%20-1.70379%2C-1.70377%20-3.06663%2C-3.59607%20-4.125%2C-5.625%20-1.05837%2C2.02893%20-2.45246%2C3.92123%20-4.15625%2C5.625%20-6.70901%2C6.709%20-16.52308%2C8.42343%20-24.8125%2C5.125%20-3.52981%2C8.19234%20-11.66943%2C13.9375%20-21.15625%2C13.9375%20-9.48682%2C0%20-17.6265%2C-5.74516%20-21.15625%2C-13.9375%20-8.28941%2C3.29843%20-18.10362%2C1.584%20-24.8125%2C-5.125%20-1.70379%2C-1.70377%20-3.09788%2C-3.59607%20-4.15625%2C-5.625%20-1.05832%2C2.02865%20-2.42142%2C3.92144%20-4.125%2C5.625%20-6.70907%2C6.709%20-16.52302%2C8.42343%20-24.8125%2C5.125%20-3.52975%2C8.19234%20-11.66943%2C13.9375%20-21.15625%2C13.9375%20-9.48689%2C0%20-17.6265%2C-5.74516%20-21.15625%2C-13.9375%20-8.28947%2C3.29843%20-18.13481%2C1.584%20-24.84375%2C-5.125%20-1.70379%2C-1.70377%20-3.06663%2C-3.59607%20-4.125%2C-5.625%20-1.05837%2C2.02893%20-2.42121%2C3.92123%20-4.125%2C5.625%20-6.70901%2C6.709%20-16.55434%2C8.42343%20-24.84375%2C5.125%20-3.52981%2C8.19234%20-11.66942%2C13.9375%20-21.15625%2C13.9375%20z%20m%200%2C-13.78125%20c%205.11121%2C0%209.28125%2C-4.13867%209.28125%2C-9.25%200%2C-5.1113%20-9.28125%2C-17.6875%20-9.28125%2C-17.6875%20z%20m%20100.25%2C0%20c%205.1112%2C0%209.25%2C-4.13867%209.25%2C-9.25%200%2C-5.1113%20-9.25%2C-17.6875%20-9.25%2C-17.6875%200%2C0%20-9.25%2C12.5762%20-9.25%2C17.6875%200%2C5.11133%204.13861%2C9.25%209.25%2C9.25%20z%20m%20100.21875%2C0%20c%205.11127%2C0%209.25%2C-4.13867%209.25%2C-9.25%200%2C-5.1113%20-9.25%2C-17.6875%20-9.25%2C-17.6875%200%2C0%20-9.25%2C12.5762%20-9.25%2C17.6875%200%2C5.11133%204.13861%2C9.25%209.25%2C9.25%20z%20m%20100.25%2C0%20c%205.11127%2C0%209.25%2C-4.13867%209.25%2C-9.25%200%2C-5.1113%20-9.25%2C-17.6875%20-9.25%2C-17.6875%200%2C0%20-9.28125%2C12.5762%20-9.28125%2C17.6875%200%2C5.11133%204.16992%2C9.25%209.28125%2C9.25%20z%20m%20100.21875%2C0%20c%205.11124%2C0%209.25%2C-4.13867%209.25%2C-9.25%200%2C-5.1113%20-9.25%2C-17.6875%20-9.25%2C-17.6875%200%2C0%20-9.25%2C12.5762%20-9.25%2C17.6875%200%2C5.11133%204.13861%2C9.25%209.25%2C9.25%20z%20m%20100.21875%2C0%20c%205.11124%2C0%209.28125%2C-4.13867%209.28125%2C-9.25%200%2C-5.1113%20-9.28125%2C-17.6875%20-9.28125%2C-17.6875%200%2C0%20-9.25%2C12.5762%20-9.25%2C17.6875%200%2C5.11133%204.13863%2C9.25%209.25%2C9.25%20z%20m%20100.25%2C0%200%2C-26.9375%20c%200%2C0%20-9.25%2C12.5762%20-9.25%2C17.6875%200%2C5.11133%204.13863%2C9.25%209.25%2C9.25%20z%20M%20158.375%2C776.96875%20c%202.36848%2C0%204.75526%2C-0.91162%206.5625%2C-2.71875%203.61425%2C-3.6142%203.61425%2C-9.44825%200%2C-13.0625%20-3.6143%2C-3.61424%20-19.0625%2C-5.96875%20-19.0625%2C-5.96875%200%2C0%202.35444%2C15.41699%205.96875%2C19.03125%201.80718%2C1.80712%204.16271%2C2.71875%206.53125%2C2.71875%20z%20m%2040.875%2C0%20c%202.36861%2C0%204.72407%2C-0.91163%206.53125%2C-2.71875%203.61418%2C-3.61426%205.96875%2C-19.03125%205.96875%2C-19.03125%200%2C0%20-15.44826%2C2.35451%20-19.0625%2C5.96875%20-3.61431%2C3.61425%20-3.61431%2C9.4483%200%2C13.0625%201.80706%2C1.80713%204.19408%2C2.71875%206.5625%2C2.71875%20z%20m%2059.375%2C0%20c%202.36843%2C0%204.72406%2C-0.91162%206.53125%2C-2.71875%203.6143%2C-3.6142%203.6143%2C-9.44825%200%2C-13.0625%20-3.61425%2C-3.61424%20-19.03125%2C-5.96875%20-19.03125%2C-5.96875%200%2C0%202.3232%2C15.41699%205.9375%2C19.03125%201.80719%2C1.80712%204.1939%2C2.71875%206.5625%2C2.71875%20z%20m%2040.84375%2C0%20c%202.36861%2C0%204.72401%2C-0.91163%206.53125%2C-2.71875%203.61413%2C-3.61426%205.96875%2C-19.03125%205.96875%2C-19.03125%200%2C0%20-15.41694%2C2.35451%20-19.03125%2C5.96875%20-3.61424%2C3.61425%20-3.61424%2C9.4483%200%2C13.0625%201.80706%2C1.80713%204.16283%2C2.71875%206.53125%2C2.71875%20z%20m%2059.375%2C0%20c%202.36848%2C0%204.75525%2C-0.91162%206.5625%2C-2.71875%203.61424%2C-3.6142%203.61424%2C-9.44825%200%2C-13.0625%20-3.61431%2C-3.61424%20-19.0625%2C-5.96875%20-19.0625%2C-5.96875%200%2C0%202.35451%2C15.41699%205.96875%2C19.03125%201.80719%2C1.80712%204.1627%2C2.71875%206.53125%2C2.71875%20z%20m%2040.84375%2C0%20c%202.36855%2C0%204.75532%2C-0.91163%206.5625%2C-2.71875%203.61419%2C-3.61426%205.96875%2C-19.03125%205.96875%2C-19.03125%200%2C0%20-15.44825%2C2.35451%20-19.0625%2C5.96875%20-3.6143%2C3.61425%20-3.6143%2C9.4483%200%2C13.0625%201.80707%2C1.80713%204.16277%2C2.71875%206.53125%2C2.71875%20z%20m%2059.40625%2C0%20c%202.36842%2C0%204.72407%2C-0.91162%206.53125%2C-2.71875%203.61431%2C-3.6142%203.61431%2C-9.44825%200%2C-13.0625%20-3.61424%2C-3.61424%20-19.03125%2C-5.96875%20-19.03125%2C-5.96875%200%2C0%202.32319%2C15.41699%205.9375%2C19.03125%201.80718%2C1.80712%204.19389%2C2.71875%206.5625%2C2.71875%20z%20m%2040.84375%2C0%20c%202.36861%2C0%204.724%2C-0.91163%206.53125%2C-2.71875%203.61412%2C-3.61426%205.96875%2C-19.03125%205.96875%2C-19.03125%200%2C0%20-15.4482%2C2.35451%20-19.0625%2C5.96875%20-3.61425%2C3.61425%20-3.61425%2C9.4483%200%2C13.0625%201.80706%2C1.80713%204.19408%2C2.71875%206.5625%2C2.71875%20z%20m%2059.375%2C0%20c%202.36845%2C0%204.72405%2C-0.91162%206.53125%2C-2.71875%203.61428%2C-3.6142%203.61428%2C-9.44825%200%2C-13.0625%20-3.61427%2C-3.61424%20-19.03125%2C-5.96875%20-19.03125%2C-5.96875%200%2C0%202.35447%2C15.41699%205.96875%2C19.03125%201.8072%2C1.80712%204.16267%2C2.71875%206.53125%2C2.71875%20z%20m%2040.84375%2C0%20c%202.36859%2C0%204.7553%2C-0.91163%206.5625%2C-2.71875%203.61414%2C-3.61426%205.9375%2C-19.03125%205.9375%2C-19.03125%200%2C0%20-15.41697%2C2.35451%20-19.03125%2C5.96875%20-3.61427%2C3.61425%20-3.61427%2C9.4483%200%2C13.0625%201.80707%2C1.80713%204.1628%2C2.71875%206.53125%2C2.71875%20z%20m%2059.375%2C0%20c%202.36848%2C0%204.75525%2C-0.91162%206.5625%2C-2.71875%203.61424%2C-3.6142%203.61424%2C-9.44825%200%2C-13.0625%20-3.61431%2C-3.61424%20-19.0625%2C-5.96875%20-19.0625%2C-5.96875%200%2C0%202.35445%2C15.41699%205.96875%2C19.03125%201.80719%2C1.80712%204.1627%2C2.71875%206.53125%2C2.71875%20z%20m%2040.875%2C0%20c%202.36859%2C0%204.72405%2C-0.91163%206.53125%2C-2.71875%203.61414%2C-3.61426%205.96875%2C-19.03125%205.96875%2C-19.03125%200%2C0%20-15.44822%2C2.35451%20-19.0625%2C5.96875%20-3.61427%2C3.61425%20-3.61427%2C9.4483%200%2C13.0625%201.80707%2C1.80713%204.19405%2C2.71875%206.5625%2C2.71875%20z%22%2F%3E%3C%2Fsvg%3E") center bottom/185px 20px repeat-x;
  pointer-events:none;transform:scaleY(-1);filter:drop-shadow(0 1px 0 #b4a0d48c);
}
.sully-chat-input-wrap {border-color:#bda5db80 !important;background:#c1b0e00b !important;}
.sully-chat-header {
  width:100% !important;max-width:none !important;
  margin:0 !important;
  margin-bottom:24px !important;
  padding-top:calc(var(--chrome-top,var(--safe-top,0px)) + 10px) !important;
  border:0 !important;border-bottom:1px solid #c9bcf877 !important;
  border-radius:0 !important;overflow:visible !important;
  box-shadow:inset 0 -1px #e0d3ff33 !important;
}
.sully-chat-header .sully-chat-avatar {
  top:10px !important;right:44px !important;width:68px !important;height:58px !important;
  border-radius:8px !important;opacity:1 !important;z-index:0;
  mask-image:none !important;-webkit-mask-image:none !important;
  clip-path:polygon(14% 0,100% 0,86% 100%,0 100%);
  object-position:50% 30% !important;
}
.sully-chat-header {padding-right:122px !important;background:linear-gradient(105deg,#171e32f5,#333950ec 65%,#79729fbd) !important;}
.sully-chat-header::before {
  content:"" !important;position:absolute;top:8px;right:43px;left:auto;
  width:66px;height:62px;padding:0;border:1px solid #d9c5ff9c;border-radius:8px;
  transform:skewX(-9deg);background:#d3c2ff12;box-shadow:0 0 12px #c9b0ff24;
  pointer-events:none;
}
.sully-chat-header .sully-chat-trigger {
  top:25px !important;bottom:auto !important;right:7px !important;
  border-radius:8px !important;background:#cbb5ff12 !important;
}
.sully-chat-header .sully-chat-back {top:calc(var(--chrome-top,var(--safe-top,0px)) + 8px) !important;}
.sully-chat-header::after {
  content:"" !important;position:absolute;
  left:0 !important;right:0 !important;top:auto !important;bottom:-20px !important;
  width:auto !important;height:20px !important;
  transform:none !important;border:0 !important;box-shadow:none !important;
  background:url("data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22601.40625%22%20height%3D%2265.03125%22%20viewBox%3D%22128.6875%20738.03125%20601.40625%2065.03125%22%3E%3C!--%20Scallop2%20%E2%80%94%20CC0%20%2F%20Public%20Domain.%20Source%3A%20https%3A%2F%2Ffreesvg.org%2Fscallop2%20%3B%20supplied%20SVG%20preserved%20in%20scallop2-source.svg.%20--%3E%3Cpath%20fill%3D%22%23e9e0f2%22%20d%3D%22m%20128.6875%2C803.0625%200%2C-85.03125%20601.40625%2C0%200%2C85.03125%20c%20-9.48684%2C0%20-17.62648%2C-5.74516%20-21.15625%2C-13.9375%20-8.28945%2C3.29843%20-18.1036%2C1.584%20-24.8125%2C-5.125%20-1.70379%2C-1.70377%20-3.09787%2C-3.59607%20-4.15625%2C-5.625%20-1.05837%2C2.02893%20-2.42121%2C3.92123%20-4.125%2C5.625%20-6.70901%2C6.709%20-16.55434%2C8.42343%20-24.84375%2C5.125%20-3.52982%2C8.19234%20-11.66942%2C13.9375%20-21.15625%2C13.9375%20-9.48684%2C0%20-17.62648%2C-5.74516%20-21.15625%2C-13.9375%20-8.28945%2C3.29843%20-18.1036%2C1.584%20-24.8125%2C-5.125%20-1.70379%2C-1.70377%20-3.06662%2C-3.59607%20-4.125%2C-5.625%20-1.05838%2C2.02893%20-2.45246%2C3.92123%20-4.15625%2C5.625%20-6.70902%2C6.709%20-16.52305%2C8.42343%20-24.8125%2C5.125%20-3.52976%2C8.19234%20-11.66942%2C13.9375%20-21.15625%2C13.9375%20-9.48682%2C0%20-17.6265%2C-5.74516%20-21.15625%2C-13.9375%20-8.28942%2C3.29843%20-18.10361%2C1.584%20-24.8125%2C-5.125%20-1.7038%2C-1.70377%20-3.09787%2C-3.59607%20-4.15625%2C-5.625%20-1.05837%2C2.02893%20-2.42121%2C3.92123%20-4.125%2C5.625%20-6.70906%2C6.709%20-16.52303%2C8.42343%20-24.8125%2C5.125%20-3.52975%2C8.19234%20-11.66937%2C13.9375%20-21.15625%2C13.9375%20-9.48682%2C0%20-17.65774%2C-5.74516%20-21.1875%2C-13.9375%20-8.28947%2C3.29843%20-18.10362%2C1.584%20-24.8125%2C-5.125%20-1.70379%2C-1.70377%20-3.06663%2C-3.59607%20-4.125%2C-5.625%20-1.05837%2C2.02893%20-2.45246%2C3.92123%20-4.15625%2C5.625%20-6.70901%2C6.709%20-16.52308%2C8.42343%20-24.8125%2C5.125%20-3.52981%2C8.19234%20-11.66943%2C13.9375%20-21.15625%2C13.9375%20-9.48682%2C0%20-17.6265%2C-5.74516%20-21.15625%2C-13.9375%20-8.28941%2C3.29843%20-18.10362%2C1.584%20-24.8125%2C-5.125%20-1.70379%2C-1.70377%20-3.09788%2C-3.59607%20-4.15625%2C-5.625%20-1.05832%2C2.02865%20-2.42142%2C3.92144%20-4.125%2C5.625%20-6.70907%2C6.709%20-16.52302%2C8.42343%20-24.8125%2C5.125%20-3.52975%2C8.19234%20-11.66943%2C13.9375%20-21.15625%2C13.9375%20-9.48689%2C0%20-17.6265%2C-5.74516%20-21.15625%2C-13.9375%20-8.28947%2C3.29843%20-18.13481%2C1.584%20-24.84375%2C-5.125%20-1.70379%2C-1.70377%20-3.06663%2C-3.59607%20-4.125%2C-5.625%20-1.05837%2C2.02893%20-2.42121%2C3.92123%20-4.125%2C5.625%20-6.70901%2C6.709%20-16.55434%2C8.42343%20-24.84375%2C5.125%20-3.52981%2C8.19234%20-11.66942%2C13.9375%20-21.15625%2C13.9375%20z%20m%200%2C-13.78125%20c%205.11121%2C0%209.28125%2C-4.13867%209.28125%2C-9.25%200%2C-5.1113%20-9.28125%2C-17.6875%20-9.28125%2C-17.6875%20z%20m%20100.25%2C0%20c%205.1112%2C0%209.25%2C-4.13867%209.25%2C-9.25%200%2C-5.1113%20-9.25%2C-17.6875%20-9.25%2C-17.6875%200%2C0%20-9.25%2C12.5762%20-9.25%2C17.6875%200%2C5.11133%204.13861%2C9.25%209.25%2C9.25%20z%20m%20100.21875%2C0%20c%205.11127%2C0%209.25%2C-4.13867%209.25%2C-9.25%200%2C-5.1113%20-9.25%2C-17.6875%20-9.25%2C-17.6875%200%2C0%20-9.25%2C12.5762%20-9.25%2C17.6875%200%2C5.11133%204.13861%2C9.25%209.25%2C9.25%20z%20m%20100.25%2C0%20c%205.11127%2C0%209.25%2C-4.13867%209.25%2C-9.25%200%2C-5.1113%20-9.25%2C-17.6875%20-9.25%2C-17.6875%200%2C0%20-9.28125%2C12.5762%20-9.28125%2C17.6875%200%2C5.11133%204.16992%2C9.25%209.28125%2C9.25%20z%20m%20100.21875%2C0%20c%205.11124%2C0%209.25%2C-4.13867%209.25%2C-9.25%200%2C-5.1113%20-9.25%2C-17.6875%20-9.25%2C-17.6875%200%2C0%20-9.25%2C12.5762%20-9.25%2C17.6875%200%2C5.11133%204.13861%2C9.25%209.25%2C9.25%20z%20m%20100.21875%2C0%20c%205.11124%2C0%209.28125%2C-4.13867%209.28125%2C-9.25%200%2C-5.1113%20-9.28125%2C-17.6875%20-9.28125%2C-17.6875%200%2C0%20-9.25%2C12.5762%20-9.25%2C17.6875%200%2C5.11133%204.13863%2C9.25%209.25%2C9.25%20z%20m%20100.25%2C0%200%2C-26.9375%20c%200%2C0%20-9.25%2C12.5762%20-9.25%2C17.6875%200%2C5.11133%204.13863%2C9.25%209.25%2C9.25%20z%20M%20158.375%2C776.96875%20c%202.36848%2C0%204.75526%2C-0.91162%206.5625%2C-2.71875%203.61425%2C-3.6142%203.61425%2C-9.44825%200%2C-13.0625%20-3.6143%2C-3.61424%20-19.0625%2C-5.96875%20-19.0625%2C-5.96875%200%2C0%202.35444%2C15.41699%205.96875%2C19.03125%201.80718%2C1.80712%204.16271%2C2.71875%206.53125%2C2.71875%20z%20m%2040.875%2C0%20c%202.36861%2C0%204.72407%2C-0.91163%206.53125%2C-2.71875%203.61418%2C-3.61426%205.96875%2C-19.03125%205.96875%2C-19.03125%200%2C0%20-15.44826%2C2.35451%20-19.0625%2C5.96875%20-3.61431%2C3.61425%20-3.61431%2C9.4483%200%2C13.0625%201.80706%2C1.80713%204.19408%2C2.71875%206.5625%2C2.71875%20z%20m%2059.375%2C0%20c%202.36843%2C0%204.72406%2C-0.91162%206.53125%2C-2.71875%203.6143%2C-3.6142%203.6143%2C-9.44825%200%2C-13.0625%20-3.61425%2C-3.61424%20-19.03125%2C-5.96875%20-19.03125%2C-5.96875%200%2C0%202.3232%2C15.41699%205.9375%2C19.03125%201.80719%2C1.80712%204.1939%2C2.71875%206.5625%2C2.71875%20z%20m%2040.84375%2C0%20c%202.36861%2C0%204.72401%2C-0.91163%206.53125%2C-2.71875%203.61413%2C-3.61426%205.96875%2C-19.03125%205.96875%2C-19.03125%200%2C0%20-15.41694%2C2.35451%20-19.03125%2C5.96875%20-3.61424%2C3.61425%20-3.61424%2C9.4483%200%2C13.0625%201.80706%2C1.80713%204.16283%2C2.71875%206.53125%2C2.71875%20z%20m%2059.375%2C0%20c%202.36848%2C0%204.75525%2C-0.91162%206.5625%2C-2.71875%203.61424%2C-3.6142%203.61424%2C-9.44825%200%2C-13.0625%20-3.61431%2C-3.61424%20-19.0625%2C-5.96875%20-19.0625%2C-5.96875%200%2C0%202.35451%2C15.41699%205.96875%2C19.03125%201.80719%2C1.80712%204.1627%2C2.71875%206.53125%2C2.71875%20z%20m%2040.84375%2C0%20c%202.36855%2C0%204.75532%2C-0.91163%206.5625%2C-2.71875%203.61419%2C-3.61426%205.96875%2C-19.03125%205.96875%2C-19.03125%200%2C0%20-15.44825%2C2.35451%20-19.0625%2C5.96875%20-3.6143%2C3.61425%20-3.6143%2C9.4483%200%2C13.0625%201.80707%2C1.80713%204.16277%2C2.71875%206.53125%2C2.71875%20z%20m%2059.40625%2C0%20c%202.36842%2C0%204.72407%2C-0.91162%206.53125%2C-2.71875%203.61431%2C-3.6142%203.61431%2C-9.44825%200%2C-13.0625%20-3.61424%2C-3.61424%20-19.03125%2C-5.96875%20-19.03125%2C-5.96875%200%2C0%202.32319%2C15.41699%205.9375%2C19.03125%201.80718%2C1.80712%204.19389%2C2.71875%206.5625%2C2.71875%20z%20m%2040.84375%2C0%20c%202.36861%2C0%204.724%2C-0.91163%206.53125%2C-2.71875%203.61412%2C-3.61426%205.96875%2C-19.03125%205.96875%2C-19.03125%200%2C0%20-15.4482%2C2.35451%20-19.0625%2C5.96875%20-3.61425%2C3.61425%20-3.61425%2C9.4483%200%2C13.0625%201.80706%2C1.80713%204.19408%2C2.71875%206.5625%2C2.71875%20z%20m%2059.375%2C0%20c%202.36845%2C0%204.72405%2C-0.91162%206.53125%2C-2.71875%203.61428%2C-3.6142%203.61428%2C-9.44825%200%2C-13.0625%20-3.61427%2C-3.61424%20-19.03125%2C-5.96875%20-19.03125%2C-5.96875%200%2C0%202.35447%2C15.41699%205.96875%2C19.03125%201.8072%2C1.80712%204.16267%2C2.71875%206.53125%2C2.71875%20z%20m%2040.84375%2C0%20c%202.36859%2C0%204.7553%2C-0.91163%206.5625%2C-2.71875%203.61414%2C-3.61426%205.9375%2C-19.03125%205.9375%2C-19.03125%200%2C0%20-15.41697%2C2.35451%20-19.03125%2C5.96875%20-3.61427%2C3.61425%20-3.61427%2C9.4483%200%2C13.0625%201.80707%2C1.80713%204.1628%2C2.71875%206.53125%2C2.71875%20z%20m%2059.375%2C0%20c%202.36848%2C0%204.75525%2C-0.91162%206.5625%2C-2.71875%203.61424%2C-3.6142%203.61424%2C-9.44825%200%2C-13.0625%20-3.61431%2C-3.61424%20-19.0625%2C-5.96875%20-19.0625%2C-5.96875%200%2C0%202.35445%2C15.41699%205.96875%2C19.03125%201.80719%2C1.80712%204.1627%2C2.71875%206.53125%2C2.71875%20z%20m%2040.875%2C0%20c%202.36859%2C0%204.72405%2C-0.91163%206.53125%2C-2.71875%203.61414%2C-3.61426%205.96875%2C-19.03125%205.96875%2C-19.03125%200%2C0%20-15.44822%2C2.35451%20-19.0625%2C5.96875%20-3.61427%2C3.61425%20-3.61427%2C9.4483%200%2C13.0625%201.80707%2C1.80713%204.19405%2C2.71875%206.5625%2C2.71875%20z%22%2F%3E%3C%2Fsvg%3E") center bottom/185px 20px repeat-x !important;
  pointer-events:none;filter:drop-shadow(0 1px 0 #b4a0d48c);
}
.sully-chat-send-button {
  position:relative;border-radius:12px !important;
  background:linear-gradient(145deg,#e7dcfc,#b7a5d9) !important;
  border:1px solid #f2e8ffcc !important;color:#30283f !important;
  box-shadow:inset 0 1px #fff9,0 3px 8px #0f0d292e !important;
}
.sully-chat-send-button[aria-label="发送文字"] svg {visibility:hidden;}
.sully-chat-send-button[aria-label="发送文字"]::before {
  content:"";position:absolute;inset:10px;pointer-events:none;
  background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='%23765b8d' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6 18L18 6M7 6h11v11'/%3E%3C/svg%3E") center/24px 24px no-repeat;
}

/* Compact celestial chrome: flush panel, arched portrait, silver edge light. */
.sully-chat-header {
  padding:12px 116px 12px 40px !important;
  padding-top:calc(var(--chrome-top,var(--safe-top,0px)) + 12px) !important;
  background:linear-gradient(110deg,#171b30,#1c2036 70%,#34324d) !important;
  border-top:1px solid #b9abd34d !important;
  border-bottom:1px solid #b9abd363 !important;
  box-shadow:inset 0 1px 0 #e4d9ff0d !important;
}
.sully-chat-header .sully-chat-avatar {
  top:calc(var(--chrome-top,var(--safe-top,0px)) + 9px) !important;right:43px !important;
  width:54px !important;height:60px !important;
  border-radius:50% 50% 44% 44% !important;clip-path:none !important;
  border:1px solid #c8b5df9c !important;
  box-shadow:0 0 10px #cbb3ed1f !important;object-position:50% 35% !important;
}
.sully-chat-header::before {
  top:calc(var(--chrome-top,var(--safe-top,0px)) + 5px) !important;right:39px !important;
  width:62px !important;height:68px !important;box-sizing:border-box;
  border:1px solid #b8a2d363 !important;border-radius:50% 50% 44% 44% !important;
  transform:none !important;background:none !important;box-shadow:none !important;
}
.sully-chat-header .sully-chat-trigger {
  top:calc(var(--chrome-top,var(--safe-top,0px)) + 26px) !important;
  border-radius:50% !important;background:transparent !important;
  border:1px solid #b8a2d34d !important;box-shadow:none !important;
}
.sully-chat-header .sully-chat-back {border:0 !important;background:none !important;box-shadow:none !important;}
.sully-chat-header .sully-chat-name {font-size:16px !important;letter-spacing:.08em !important;}
.sully-chat-inputbar {background:#1c2036 !important;border:0 !important;box-shadow:none !important;}
.sully-chat-panel {border-top:0 !important;}
.sully-chat-transfer-card {
  width:218px !important;max-width:100% !important;padding:12px !important;
  border-radius:16px !important;background:linear-gradient(125deg,#252a44,#39344f) !important;
  border:1px solid #bda5da80 !important;box-shadow:inset 0 1px #e8d7ff17,0 0 8px #c5a5ed17 !important;
}
.sully-chat-transfer-header {padding-bottom:6px !important;margin-bottom:6px !important;gap:8px !important;}
.sully-chat-transfer-card .sully-chat-transfer-icon {padding:4px !important;width:28px !important;height:28px !important;}
.sully-chat-transfer-card .sully-chat-transfer-amount {font-size:24px !important;line-height:1.2 !important;margin:8px 0 6px !important;}
.sully-chat-transfer-note {font-size:11px !important;padding:0 !important;margin:0 0 7px !important;}

/* Integrated character portrait: compact edge-to-edge nameplate. */
.sully-chat-header {
  padding:12px 112px 11px 42px !important;
  padding-top:calc(var(--chrome-top,var(--safe-top,0px)) + 12px) !important;
  background:#1c2036 !important;border-top:0 !important;
  border-bottom:1px solid #bca8dd4d !important;box-shadow:none !important;
}
.sully-chat-header .sully-chat-avatar {
  top:0 !important;bottom:0 !important;right:0 !important;
  width:38% !important;height:100% !important;
  border:0 !important;border-radius:0 !important;box-shadow:none !important;
  object-fit:cover !important;object-position:50% 38% !important;
  opacity:.58 !important;clip-path:none !important;
  mask-image:linear-gradient(90deg,transparent 0%,#000 65%,#000 100%) !important;
  -webkit-mask-image:linear-gradient(90deg,transparent 0%,#000 65%,#000 100%) !important;
}
.sully-chat-header::before {
  content:"✦" !important;top:calc(var(--chrome-top,var(--safe-top,0px)) + 12px) !important;
  right:111px !important;width:14px !important;height:14px !important;
  border:0 !important;border-radius:0 !important;transform:none !important;
  color:#d5c3edb3;font:14px/1 serif;background:none !important;box-shadow:none !important;
}
.sully-chat-header .sully-chat-name {
  font-family:"Noto Serif SC","Songti SC","SimSun",serif !important;
  font-size:18px !important;font-weight:600 !important;letter-spacing:.1em !important;
  line-height:1.3 !important;margin-bottom:3px !important;
}
.sully-chat-header .sully-chat-status {color:#c0b6d4 !important;gap:7px !important;}
.sully-chat-header .sully-chat-back {
  top:calc(var(--chrome-top,var(--safe-top,0px)) + 13px) !important;left:6px !important;
  color:#d4c6e6 !important;
}
.sully-chat-header .sully-chat-trigger {
  top:calc(50% + var(--chrome-top,var(--safe-top,0px)) / 2) !important;right:8px !important;bottom:auto !important;
  transform:translateY(-50%) !important;width:36px !important;height:36px !important;
  display:flex !important;align-items:center !important;justify-content:center !important;padding:8px !important;
  background:#1c2036c9 !important;border:1px solid #c3aed866 !important;
  border-radius:50% !important;z-index:2;
}
.sully-chat-header .sully-chat-buffs {margin-top:6px !important;}
.sully-chat-header .sully-chat-buffs button {font-size:9px !important;line-height:1.4 !important;}

/* Preserve component geometry: the theme edge must not add an outer box. */
.sully-chat-card[data-card-kind]:not([data-card-kind="transfer"]) {
  --sully-card-border:0 solid transparent;
  --sully-card-shadow:inset 0 0 0 1px #d5cbff80,inset 0 0 16px #dfd4ff26,0 0 10px #baacf01a;
}
.sully-chat-card[data-card-kind]:not([data-card-kind="transfer"]) .sully-chat-card-surface {
  border:0 !important;padding:0 !important;
}

/* Unframed send glyph and one-line character identity / token count. */
.sully-chat-send-button {
  border:0 !important;background:transparent !important;box-shadow:none !important;
  border-radius:0 !important;color:#d9cbed !important;
}
.sully-chat-send-button:hover {box-shadow:none !important;}
.sully-chat-header .sully-chat-buffs button {
  color:#d3c5e7 !important;
  filter:grayscale(1) sepia(.3) hue-rotate(205deg) saturate(.7);
}
.sully-chat-header .sully-chat-info {
  display:grid !important;grid-template-columns:minmax(0,max-content) auto;justify-content:start;
  align-items:center !important;column-gap:10px;row-gap:0;
}
.sully-chat-header .sully-chat-info > .sully-chat-name {
  grid-column:1;grid-row:1;margin:0 !important;
  min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;
}
.sully-chat-header .sully-chat-info > .sully-chat-status {
  grid-column:2;grid-row:1;gap:4px !important;justify-self:start;
}
.sully-chat-header .sully-chat-status > .sully-chat-online-status {display:none !important;}
.sully-chat-header .sully-chat-token {
  border:0 !important;border-left:1px solid #b7a3cc66 !important;
  border-radius:0 !important;background:none !important;box-shadow:none !important;
  padding:0 0 0 9px !important;font-size:11px !important;line-height:17px !important;
  letter-spacing:.04em;color:#bbaece !important;font-variant-numeric:tabular-nums;
}
.sully-chat-header .sully-chat-info > :not(.sully-chat-name):not(.sully-chat-status) {
  grid-column:1/-1;
}
.sully-chat-header .sully-chat-buffs {margin-top:5px !important;}

/* Compact collaboration attachment and bare utility icons. */
.sully-chat-card[data-card-kind="collaboration_file"] {--sully-card-radius:14px;}
.sully-chat-actions-button,
.sully-chat-header .sully-chat-trigger {
  background:transparent !important;border:0 !important;box-shadow:none !important;
}
.sully-chat-actions-button:hover,
.sully-chat-header .sully-chat-trigger:hover {background:transparent !important;box-shadow:none !important;}
.sully-collaboration-file {
  width:236px !important;max-width:100% !important;
  border-radius:14px !important;box-shadow:none !important;
}
.sully-collaboration-file > span:first-child {padding:10px !important;gap:8px !important;}
.sully-collaboration-file-icon {width:30px !important;height:36px !important;border-radius:8px !important;}
.sully-collaboration-file-icon > svg {width:20px !important;height:20px !important;}
.sully-collaboration-file-name {font-size:12px !important;line-height:1.35 !important;font-weight:500 !important;}
.sully-collaboration-file-detail {font-size:10px !important;margin-top:4px !important;}
.sully-collaboration-file-action {width:24px !important;height:28px !important;border:0 !important;background:none !important;}
.sully-collaboration-file > span:last-child {padding:5px 10px !important;font-size:9px !important;letter-spacing:.04em !important;}
.sully-psyche-status {color:#fff !important;opacity:1 !important;}
.sully-chat-header .sully-chat-selection-cancel,.sully-chat-header .sully-chat-selection-count {color:#f0edff !important;}
.sully-chat-header .sully-chat-extra-action {color:#f0edff !important;background:#dbceff14 !important;border-color:#d8cbff40 !important;}
.sully-chat-switch-item {background:#303249 !important;border-color:transparent !important;box-shadow:none !important;}
.sully-chat-switch-item[data-active="true"] {background:#3b3c56 !important;border-color:#bca8dd66 !important;}
.sully-chat-switch-name {color:#eee5f7 !important;}
.sully-chat-switch-title,.sully-chat-switch-description {color:#b9adc9 !important;}
/* Keep the original icon tile / caption layout, with no rectangular button slab. */
.sully-chat-panel [role="group"] > button {background:transparent !important;border:0 !important;box-shadow:none !important;}
.sully-chat-panel [role="group"] > button > div:first-child {
  background:#d3c3ff12 !important;border-color:#d3c3ff26 !important;box-shadow:none !important;
}
/* HTML and custom-art event cards own their presentation; do not frame them with the theme shell. */
.sully-chat-card:is([data-card-kind="html_card"], [data-card-variant="qixi_event_card"], [data-card-variant="like520_card"]) .sully-chat-card-surface {
  background:transparent !important;border:0 !important;box-shadow:none !important;overflow:visible !important;
}

/* 星轨 · 雾紫：同版式的浅色配色 */
.sully-chat-root {
 color:#443653 !important;background-color:#eee8f6 !important;
 background-image:radial-gradient(ellipse at 5% 75%,#cfbfed88,transparent 55%),radial-gradient(ellipse at 96% 20%,#fffaffcc,transparent 52%),radial-gradient(circle at 30% 20%,#ffffffcc 0 1px,transparent 1.5px),linear-gradient(155deg,#f2edf8,#ded5ee) !important;
 background-size:auto,auto,113px 157px,auto !important;
}
.sully-chat-header {background:#e8e0f2 !important;border-bottom-color:#9c82b64d !important;}
.sully-chat-header .sully-chat-name {color:#40304f !important;}
.sully-chat-header .sully-chat-avatar {opacity:.36 !important;}
.sully-chat-header::before {color:#8e72a9 !important;}
.sully-chat-header .sully-chat-token {color:#826b97 !important;border-left-color:#ad98bd80 !important;}
.sully-chat-header .sully-chat-buffs button {color:#685277 !important;border-color:#ad98bd80 !important;}
.sully-chat-root .sully-chat-back,.sully-chat-root .sully-chat-trigger,.sully-chat-root .sully-chat-actions-button,.sully-chat-root .sully-chat-send-button {color:#6a5182 !important;}
.sully-chat-header .sully-chat-status,.sully-chat-header .sully-chat-selection-cancel,.sully-chat-header .sully-chat-selection-count {color:#6a5182 !important;}
.sully-chat-header .sully-chat-extra-action {color:#6a5182 !important;background:#faf7fd88 !important;border-color:#bca8d180 !important;}
.sully-chat-message,.sully-chat-message-sender {color:#81708f !important;}
.sully-bubble-ai,.sully-bubble-user {color:#493958 !important;border-color:#ffffffc9 !important;box-shadow:inset 0 1px #fff,0 3px 12px #9074ad16 !important;}
.sully-bubble-ai {background:linear-gradient(135deg,#fffcffed,#eee6f7ed) !important;}
.sully-bubble-user {background:linear-gradient(135deg,#e6d6f8,#d5c1ed) !important;}
.sully-chat-message-avatar-img {border-color:#fffbff !important;box-shadow:0 0 10px #9275ac24 !important;}
/* Match the specificity of the inherited dark shell. Decorative cards paint their own surfaces. */
.sully-chat-card[data-card-kind]:not([data-card-kind="transfer"]):not(:where([data-card-kind="html_card"], [data-card-variant="qixi_event_card"], [data-card-variant="like520_card"])) {
  --sully-card-background: linear-gradient(125deg, #fbf7ff, #e5d9f1);
  --sully-card-color: #493958;
  --sully-card-shadow: inset 0 0 0 1px #fff9, 0 3px 12px #9275ac1a;
}
.sully-chat-card[data-card-kind="friend_feed_card"] :is(.friend-feed-note summary > small, .friend-feed-note-detail p > span),
.sully-chat-card[data-card-kind="friend_feed_share_card"] :is(.ff-share-card-copy > small, .ff-share-card-copy > span, .ff-share-card-expanded small, .ff-share-card-expanded h4) {
  opacity: .9;
}
.sully-chat-card[data-card-kind]:not(:where([data-card-kind="transfer"], [data-card-kind="html_card"], [data-card-variant="qixi_event_card"], [data-card-variant="like520_card"])) .sully-chat-card-content :is(div,section,article,header,footer,button,a,p,span,h2,h3,h4,h5,small,strong,b,label,li,blockquote,details,summary,pre) {color:#584367 !important;border-color:#a991c03b !important;}
.sully-chat-card[data-card-kind]:not(:where([data-card-kind="transfer"], [data-card-kind="html_card"], [data-card-variant="qixi_event_card"], [data-card-variant="like520_card"])) .sully-chat-card-content .sully-chat-qr-surface {background-color:#ffffff !important;}
.sully-chat-card[data-card-kind]:not(:where([data-card-kind="transfer"], [data-card-kind="html_card"], [data-card-variant="qixi_event_card"], [data-card-variant="like520_card"])) .sully-chat-card-content .sully-chat-meter-fill {background-color:#c9b1bd !important;}
.sully-chat-card[data-card-kind]:not(:where([data-card-kind="transfer"], [data-card-kind="html_card"], [data-card-variant="qixi_event_card"], [data-card-variant="like520_card"])) .sully-chat-card-content :is(h2,h3,h4,h5,strong,b) {color:#493958 !important;}
.sully-chat-transfer-card,.sully-chat-transfer-receipt {color:#493958 !important;background:linear-gradient(125deg,#eee4f9,#d9c9ed) !important;border-color:#aa92c480 !important;box-shadow:inset 0 1px #fff9 !important;}
.sully-chat-transfer-card .sully-chat-transfer-amount,.sully-chat-transfer-brand,.sully-chat-transfer-icon,.sully-chat-transfer-note,.sully-chat-transfer-recipient,.sully-chat-transfer-status {color:#584367 !important;}
.sully-chat-transfer-status {background:#ffffff4d !important;border-color:#b6a1c780 !important;}
.sully-chat-transfer-header {border-bottom-color:#a38db93b !important;}
.sully-chat-transfer-card[data-status="returned"],.sully-chat-transfer-receipt[data-status="returned"] {background:linear-gradient(135deg,#e9e3ee,#d8d0e1) !important;}
.sully-chat-transfer-dialog {background:#f5effa !important;color:#493958 !important;border-color:#b9a3cc !important;}
.sully-chat-transfer-dialog button {background:#e2d5ef !important;color:#493958 !important;}
.sully-voice-bar {color:#584367 !important;background:linear-gradient(110deg,#f8f2ff,#e4d8f2) !important;border-color:#fff9 !important;box-shadow:inset 0 1px #fff !important;}
.sully-voice-bar-button {color:#fff !important;background:linear-gradient(140deg,#b39bcf,#967aaf) !important;box-shadow:none !important;}
.sully-voice-bar-wave-segment {background:#9478af !important;}
.sully-voice-bar-toggle,.sully-voice-bar-transcript {color:#604c73 !important;background:#e8ddf4 !important;}
.sully-psyche-card {background:linear-gradient(125deg,#f5effbed,#e6daf2ed) !important;color:#493958 !important;border-color:#bca6cf80 !important;box-shadow:inset 3px 0 #b49bcf60 !important;}
.sully-psyche-title,.sully-psyche-subtitle,.sully-psyche-preview,.sully-psyche-body,.sully-psyche-status {color:#68527a !important;}
.sully-chat-system,.sully-chat-interaction {color:#726080 !important;background:#f3ecf8b8 !important;border-color:#b9a3cd40 !important;}
.sully-schedule-change {background:#f3ecf9 !important;color:#493958 !important;border-color:#b9a3cd80 !important;}
.sully-schedule-change-kicker,.sully-schedule-change-count,.sully-schedule-change-time,.sully-schedule-change-after {color:#584367 !important;}
.sully-schedule-change-row {background:#e5d8f0 !important;border-color:#c7b3da !important;}
.sully-schedule-change-before {color:#97879f !important;}
.sully-chat-inputbar {background:#e8e0f2 !important;color:#584367 !important;border-color:#bba3cf66 !important;}
.sully-chat-input-wrap {background:#faf7fd88 !important;border-color:#bca8d180 !important;box-shadow:inset 0 1px #fff9 !important;}
.sully-chat-textarea {color:#493958 !important;caret-color:#8e6baa !important;}
.sully-chat-textarea::placeholder {color:#94839f !important;}
.sully-chat-composer button {color:#786089 !important;}
.sully-chat-root .sully-voice-bar-placeholder button {color:#8d6eaa !important;}
.sully-schedule-change {box-shadow:inset 3px 0 #b49bcd70,0 6px 18px #8e71a31c !important;}
.sully-schedule-change-arrow {color:#8a719f !important;}
.sully-chat-header::after,.sully-chat-inputbar::before {filter:drop-shadow(0 1px 1px #c9bcdf) !important;}
.sully-chat-panel,.sully-chat-emoji-suggestions,.sully-chat-auto-reply {background:#e8e0f2 !important;color:#584367 !important;border-color:#9c82b64d !important;}
.sully-chat-panel button:not(:where(.sully-chat-page-dot, .sully-chat-bubble-danger)) {color:#786089 !important;background:#faf7fd88 !important;border-color:#bca8d166 !important;}
.sully-chat-panel .sully-chat-bubble-search {color:#493958 !important;background:#faf7fdc8 !important;border-color:#bca8d180 !important;}
.sully-chat-panel .sully-chat-bubble-search::placeholder {color:#94839f !important;}
.sully-chat-panel .sully-chat-bubble-pill {background:#faf7fd88 !important;border-color:#bca8d166 !important;color:#584367 !important;}
.sully-chat-panel .sully-chat-bubble-pill button:not(:where(.sully-chat-bubble-danger)) {color:inherit !important;background:transparent !important;border-color:transparent !important;}
.sully-chat-panel .sully-chat-bubble-pill[data-active="true"],.sully-chat-panel .sully-chat-bubble-chip[data-active="true"] {background:#8c6fb0 !important;border-color:#745898 !important;color:#ffffff !important;}
.sully-chat-panel .sully-chat-bubble-danger {background:#dc2626 !important;color:#ffffff !important;border-color:#f87171 !important;}
.sully-chat-panel .sully-chat-page-dot {background:#bca8d180 !important;border:0 !important;padding:0 !important;}
.sully-chat-panel .sully-chat-page-dot[data-active="true"] {background:#6a5182 !important;}
.sully-chat-panel [role="group"] > button {background:transparent !important;border:0 !important;box-shadow:none !important;}
.sully-chat-panel [role="group"] > button > div:first-child {background:#faf7fd88 !important;border-color:#bca8d140 !important;}
.sully-chat-switch-item {background:#eee7f5 !important;border-color:transparent !important;}
.sully-chat-switch-item[data-active="true"] {background:#faf5ff !important;border-color:#b49bcf99 !important;}
.sully-chat-switch-name {color:#584367 !important;}
.sully-chat-switch-title,.sully-chat-switch-description {color:#8b759d !important;}
`},$n={format:In,version:Hn,name:Gn,parts:qn},Wn=`/* 银晕原稿为 941 × 1670。单位随聊天舞台缩放，预览、分屏和全屏共用同一比例。 */
.sully-chat-root, .sully-chat-transfer-compose {
    --halo-serif: "Times New Roman", "Noto Serif SC", "Songti SC", "SimSun", "STSong", serif;
    --halo-ink: #191f31;
    --halo-muted: #505368;
    font-family: var(--halo-serif);
}
.sully-chat-root {
    container-type: size;
    isolation: isolate;
    --halo-scale: 1.2;
    --halo-u: calc(min(100cqw / 941, .65px) * var(--halo-scale));
    --halo-v: clamp(.24px, calc(100cqh / 1670), .68px);
    --halo-message-gap: clamp(8px,calc(22 * var(--halo-v)),14px);
    --sully-chat-day-divider-display: grid;
    color: var(--halo-ink);
    background: radial-gradient(ellipse 17% 6% at 52% .6%,#999bb529,transparent),
        radial-gradient(ellipse 33% 3.4% at 48% 33.4%,#a3a2bd2a,transparent),
        radial-gradient(ellipse 35% 4% at 45% 85.5%,#9392ae29,transparent),
        radial-gradient(ellipse 19% 9% at 20% 90.1%,#fff6,transparent),
        radial-gradient(ellipse 14% 8% at 82% 1%,#a8a8c02c,transparent),
        var(--halo-orbits) center / 100% 100% no-repeat,
        radial-gradient(ellipse 24% 10% at 64% -1%,#c3c4d6bf,transparent),
        radial-gradient(ellipse 28% 17% at 98% 2%,#bcbdd1,transparent),
        radial-gradient(ellipse 42% 12% at 31% -3%,#d0cfdf 7%,transparent),
        radial-gradient(ellipse 22% 15% at 98% 83%,#d7d6e6,transparent),
        radial-gradient(ellipse 35% 9% at 18% 84%,#dddce9,transparent),
        radial-gradient(ellipse 40% 13% at 61% 69%,#e3e2ee,transparent),
        radial-gradient(ellipse 33% 12% at 96% 21%,#dddcea,transparent),
        linear-gradient(130deg,#e5e3ee,#efedf5 27%,#eae9f2 56%,#efedf5 80%,#eae9f2) !important;
}

/* 顶栏沿用系统状态区、会话切换、用量和闪电按钮。 */
.sully-chat-root .sully-chat-header {
    min-height: max(calc(228 * var(--halo-v)), calc(var(--chrome-top, var(--safe-top, 0px)) + 54px)) !important;
    padding: max(var(--chrome-top, var(--safe-top, 0px)), calc(55 * var(--halo-v))) 3.65% calc(26 * var(--halo-v));
    padding-top: max(var(--chrome-top, var(--safe-top, 0px)), calc(55 * var(--halo-v))) !important;
    background: transparent !important;
    border: 0; box-shadow: none; backdrop-filter: none;
}
.sully-chat-root .sully-chat-header :is(.sully-chat-back,.sully-chat-trigger,.sully-chat-extra-action) {
    display: grid; place-items: center; flex: none; padding: 0; margin: 0;
    width: 7.4cqw; min-height: 32px; background: none; color: #383b4d; box-shadow: none;
}
.sully-chat-root .sully-chat-header :is(.sully-chat-back,.sully-chat-trigger) svg { width: calc(31 * var(--halo-u)); }
.sully-chat-root .sully-chat-back svg { height: calc(42 * var(--halo-v)); }
.sully-chat-root .sully-chat-back svg { background: var(--halo-back) center / contain no-repeat; }
.sully-chat-root .sully-chat-trigger[data-icon="lightning"] svg { height: calc(49 * var(--halo-v)); background: var(--halo-lightning) center / contain no-repeat; }
.sully-chat-root :is(.sully-chat-back,.sully-chat-trigger[data-icon="lightning"]) svg > * { opacity: 0; }
.sully-chat-root .sully-chat-header :is(.sully-chat-header-row,.sully-chat-identity) { gap: 0; }
.sully-chat-root .sully-chat-identity { position: relative; }
.sully-chat-root .sully-chat-identity::after {
    content: "···"; margin-inline: auto 2cqw; color: var(--halo-ink);
    font: bold calc(33 * var(--halo-u))/1 var(--halo-serif);
}
.sully-chat-root .sully-chat-header-row:has(.sully-chat-extra-action) .sully-chat-identity::after { content: none; }
.sully-chat-root :is(.sully-chat-avatar,.sully-chat-message-avatar-img) {
    border-radius: 50%; border: 1px solid #ffffffe6; box-shadow: 0 0 5px 1px #ffffffb3; object-fit: cover;
}
.sully-chat-root .sully-chat-avatar { width: 10cqw; height: 10cqw; flex: none; margin-inline: .7cqw 2.4cqw; }
.sully-chat-root .sully-chat-name { font: 460 calc(32 * var(--halo-u))/1.25 var(--halo-serif); letter-spacing: .125em; overflow-wrap: anywhere; }
.sully-chat-root .sully-chat-status { gap: calc(10 * var(--halo-u)); }
.sully-chat-root .sully-chat-status :is(.sully-chat-online-status,.sully-chat-custom-status) {
    color: var(--halo-ink); background: transparent; border: 0;
    font: calc(17 * var(--halo-u))/1.25 var(--halo-serif); letter-spacing: .17em;
}
.sully-chat-root .sully-chat-online-status > span:empty { width: 3px; height: 3px; background: #55586a; }
.sully-chat-root .sully-chat-token {
    border: 0; background: var(--halo-pulse) center / contain no-repeat;
    width: calc(98 * var(--halo-u)); min-height: 16px; font-size: 0; padding: 0;
}
.sully-chat-root .sully-chat-buffs :is(button,[aria-hidden] span) {
    background: linear-gradient(#eeedf440,#e9e8f150) !important; border: 1px solid #cdcadb !important;
    color: var(--halo-ink) !important; border-radius: 99px; padding: 1px calc(9 * var(--halo-u));
    font: 550 calc(17 * var(--halo-u))/1.15 var(--halo-serif); letter-spacing: .11em;
}

.sully-chat-root .sully-chat-messages {
    --halo-v: calc(clamp(.24px, 100cqh / 1670, .68px) * var(--halo-scale));
    margin: 0; padding: var(--halo-message-gap) 0 max(16px,calc(36 * var(--halo-v)));
    border: 0; scrollbar-width: none;
}
.sully-chat-root .sully-chat-day-divider {
    position: relative; place-items: center; height: calc(79 * var(--halo-v)); margin-bottom: calc(25 * var(--halo-v));
    padding-top: calc(12 * var(--halo-v)); color: var(--halo-ink);
    font: calc(19 * var(--halo-u))/1.2 var(--halo-serif); letter-spacing: .22em;
}
.sully-chat-root .sully-chat-day-divider time { border-inline: 1px solid #b7b6cb; padding-inline: calc(23 * var(--halo-u)); }
.sully-chat-root .sully-chat-day-divider::before {
    content: ""; position: absolute; left: 5.9%; top: calc(55 * var(--halo-v)); width: calc(15 * var(--halo-u)); aspect-ratio: 1;
    transform: translate(-50%,-50%); border-radius: 50%; border: 1px solid #f7f6fb; box-shadow: 0 0 0 .5px #555a71; background: #5e6278;
}
.sully-chat-root .sully-chat-message:not(.sully-chat-message-module,[data-selecting]) {
    padding-inline: 0; align-items: flex-start;
    min-height: max(calc(90 * var(--halo-v)),calc(7.86cqw + 14px)) !important;
    margin-bottom: var(--halo-message-gap);
}
.sully-chat-root .sully-chat-message-ai:not(.sully-chat-message-module,[data-selecting])::before {
    content: ""; position: absolute; left: 5.90%; top: calc(24 * var(--halo-v));
    width: calc(7 * var(--halo-u)); aspect-ratio: 1; transform: translateX(-50%) rotate(45deg);
    border: max(.55px,calc(1.2 * var(--halo-u))) solid #53566a; background: #faf9ff; pointer-events: none;
}
.sully-chat-root .sully-chat-message-group-first:not(.sully-chat-message-group-last,[data-selecting]):has(.sully-bubble-ai) {
    min-height: max(calc(74 * var(--halo-v)),calc(7.01cqw + 10px)) !important;
}
.sully-chat-root .sully-chat-message-group-last:not(.sully-chat-message-group-first,[data-selecting]):has(.sully-bubble-ai) {
    margin-bottom: calc(40 * var(--halo-v));
}
.sully-chat-root .sully-chat-message-user:not([data-selecting]):has(.sully-bubble-user) {
    min-height: max(calc(78 * var(--halo-v)),calc(74 * var(--halo-u) + 14px)) !important;
}
.sully-chat-root .sully-chat-message-ai:not([data-selecting]) > .sully-chat-message-avatar-slot { left: 8.61%; }
.sully-chat-root .sully-chat-message-user:not([data-selecting]) > .sully-chat-message-avatar-slot { right: 5.59%; }
.sully-chat-root .sully-chat-message-avatar-slot .sully-chat-avatar-wrap { width: calc(66 * var(--halo-u)); height: calc(66 * var(--halo-u)); }
.sully-chat-root .sully-chat-message-user .sully-chat-message-avatar-slot .sully-chat-avatar-wrap { width: calc(74 * var(--halo-u)); height: calc(74 * var(--halo-u)); }
.sully-chat-root .sully-chat-avatar-timestamp { color: #282d42; font: calc(16 * var(--halo-u))/1.2 var(--halo-serif); letter-spacing: .105em; }
.sully-chat-root .sully-chat-message-content { overflow-wrap: anywhere; }
.sully-chat-root .sully-chat-message-ai:not([data-selecting]) > .sully-chat-message-content:not(.sully-html-wrap) { margin-left: calc(8.61% + 82 * var(--halo-u)); max-width: 74%; }
.sully-chat-root .sully-chat-message-user:not([data-selecting]) > .sully-chat-message-content:not(.sully-html-wrap) { margin-right: calc(5.59% + 90 * var(--halo-u)); max-width: 74%; }
.sully-chat-root .sully-chat-message:not([data-selecting]) > .sully-chat-message-content:not(.sully-html-wrap):has(.sully-bubble-ai,.sully-bubble-user) {
    max-width: calc(100% / 3 * 2);
}
.sully-chat-root .sully-chat-message-content > div > div { min-width: 0; max-width: 100%; }

/* 原稿为短句、连续消息、独立消息及语音各画了一张不同切角的纸面。 */
.sully-chat-root :is(.sully-bubble-ai,.sully-bubble-user,.sully-voice-bar) {
    border-width: 0 !important; border-radius: 0 !important; box-shadow: none !important;
}
.sully-chat-root :is(.sully-bubble-ai,.sully-bubble-user) {
    display: flex; flex-direction: column; justify-content: center;
    width: fit-content; max-width: 100%; box-sizing: border-box; background: none !important;
    /* 底图直接画在气泡上，伪元素留给尾巴开关。九宫格只拉伸切角之间的纸面。 */
    border-style: solid;
    border-image: var(--halo-face) var(--halo-bubble-slice) fill / var(--halo-bubble-edge) / 0 stretch;
    padding: .62em 1.2em;
    font: 460 max(12px,calc(26 * var(--halo-u)))/1.54 var(--halo-serif); letter-spacing: .055em;
}
.sully-chat-root :is(.sully-bubble-ai,.sully-bubble-user) > .select-text { font-size: inherit; line-height: inherit; }
.sully-chat-root .sully-bubble-ai {
    --halo-face: var(--halo-paper); --halo-bubble-slice: 26% 8%; --halo-bubble-edge: .73em .76em;
    color: var(--halo-ink);
    filter: drop-shadow(0 calc(9 * var(--halo-v)) calc(11 * var(--halo-u)) #66637e20);
}
.sully-chat-root .sully-chat-message-ai:not(.sully-chat-message-group-first) .sully-bubble-ai {
    --halo-face: var(--halo-long); --halo-bubble-slice: 44% 4% 18%; --halo-bubble-edge: 1.7em .88em .8em;
}
.sully-chat-root .sully-chat-message-group-first.sully-chat-message-group-last .sully-bubble-ai {
    --halo-face: var(--halo-plain); --halo-bubble-slice: 45% 11% 26%; --halo-bubble-edge: 1.2em .92em .73em;
}
.sully-chat-root .sully-bubble-user {
    --halo-face: var(--halo-night); --halo-bubble-slice: 32% 10%; --halo-bubble-edge: .96em 1.1em;
    min-width: min(4.5em,100%);
    color: #f8f7fc; font-weight: 400; letter-spacing: .085em;
    align-items: flex-end; filter: drop-shadow(0 calc(8 * var(--halo-v)) calc(12 * var(--halo-u)) #65637e29);
}
.sully-chat-root .sully-voice-bar {
    --halo-face: var(--halo-voice); width: min(46.76cqw,100%); min-width: min(46.76cqw,100%);
    background: var(--halo-face) center / 100% 100% no-repeat !important;
    min-height: calc(74 * var(--halo-v)); padding: calc(6 * var(--halo-v)) calc(22 * var(--halo-u));
    color: #33394e; gap: calc(20 * var(--halo-u));
    filter: drop-shadow(0 calc(7 * var(--halo-v)) calc(9 * var(--halo-u)) #69698415);
}
.sully-chat-root .sully-voice-bar-shell { width: 46.76cqw; max-width: 100%; }
.sully-chat-root .sully-voice-bar-button { width: calc(45 * var(--halo-u)); height: calc(45 * var(--halo-u)); color: #373c50 !important; background: #e6e5ee !important; }
.sully-chat-root .sully-voice-bar-button svg { fill: currentColor; }
.sully-chat-root .sully-voice-bar-wave { justify-content: space-between; gap: 1px; }
.sully-chat-root .sully-voice-bar-wave-segment { width: calc(2.5 * var(--halo-u)); background: #575b72 !important; }
.sully-chat-root .sully-voice-bar-toggle { color: #33394e !important; background: none !important; font: calc(20 * var(--halo-u))/1 var(--halo-serif); }
.sully-chat-root .sully-voice-bar-transcript { color: #43475e !important; background: #f2f1f7 !important; }

.sully-chat-root .sully-chat-psyche-row { justify-content: flex-start; padding-inline: 14.45% 0; margin-bottom: var(--halo-message-gap); }
.sully-chat-root .sully-chat-psyche-row > div { width: 71.94cqw; max-width: 100%; }
.sully-chat-root .sully-psyche-card {
    min-height: calc(155 * var(--halo-v)); padding: calc(23 * var(--halo-v)) calc(30 * var(--halo-u)) calc(28 * var(--halo-v));
    background: var(--halo-psyche) center / 100% 100% no-repeat !important;
    border: 0 !important; border-radius: 0 !important; box-shadow: none !important; color: #f7f5fa;
    filter: drop-shadow(0 calc(14 * var(--halo-v)) calc(21 * var(--halo-u)) #48496340);
}
.sully-chat-root .sully-psyche-card:has(.sully-psyche-body) { min-height: calc(302 * var(--halo-v)); }
.sully-chat-root .sully-psyche-card > div:has(> .sully-psyche-title) {
    padding-left: calc(24 * var(--halo-u)); gap: calc(34 * var(--halo-u)); min-height: calc(44 * var(--halo-v));
}
.sully-chat-root .sully-psyche-card :is(.sully-psyche-title,.sully-psyche-subtitle,.sully-psyche-status,button) {
    color: #efedf6 !important; font-family: var(--halo-serif) !important; text-shadow: none !important;
}
.sully-chat-root .sully-psyche-title { font-size: calc(28 * var(--halo-u)); letter-spacing: .19em; }
.sully-chat-root .sully-psyche-subtitle { font-size: calc(16 * var(--halo-u)); letter-spacing: .58em; }
.sully-chat-root .sully-psyche-status { font-size: calc(18 * var(--halo-u)); letter-spacing: .12em; }
.sully-chat-root .sully-psyche-card :is(.sully-psyche-preview,.sully-psyche-body) {
    margin: calc(48 * var(--halo-v)) calc(35 * var(--halo-u)) 0; padding: 0; border: 0;
    color: #faf7fc !important; font: italic calc(24 * var(--halo-u))/1.55 var(--halo-serif) !important;
    letter-spacing: .045em; text-shadow: none !important; mask-image: none !important;
}
.sully-chat-root .sully-psyche-translation-tools { color: #ece7f3 !important; }

.sully-chat-root .sully-chat-transfer-card {
    width: calc(48.57cqw * var(--halo-scale)); max-width: 100%; min-height: calc(110 * var(--halo-v));
    padding: calc(18 * var(--halo-v)) 8% calc(13 * var(--halo-v)) 27.6%;
    background: var(--halo-pay) center / 100% 100% no-repeat !important;
    border-radius: 0; color: #faf8fc; box-shadow: none;
    filter: drop-shadow(0 calc(18 * var(--halo-v)) calc(22 * var(--halo-u)) #52536b39);
}
.sully-chat-root .sully-chat-transfer-watermark { display: none; }
.sully-chat-root .sully-chat-transfer-header { margin: 0; }
.sully-chat-root .sully-chat-transfer-card .sully-chat-transfer-icon {
    position: absolute; left: 7.9%; top: 20.6%; width: 14.3%; height: 56.5%; display: grid; place-items: center; padding: 0;
    background: #e9e8f012; border: 1px solid #d1cedb94; border-radius: 2px; box-shadow: inset 0 0 0 2px #a4a6b41f;
}
.sully-chat-root .sully-chat-transfer-card .sully-chat-transfer-icon svg { width: 52%; height: 52%; }
.sully-chat-root .sully-chat-transfer-brand { color: #eeecf4; font: calc(19 * var(--halo-u))/1.15 Garamond,var(--halo-serif); letter-spacing: .2em; }
.sully-chat-root .sully-chat-transfer-card .sully-chat-transfer-amount { margin: 0; color: #fcfafd; font: calc(39 * var(--halo-u))/1.15 Garamond,var(--halo-serif); letter-spacing: .055em; overflow-wrap: anywhere; }
.sully-chat-root .sully-chat-transfer-card[data-status="pending"]::after {
    content: "↗"; position: absolute; right: 8%; top: 15%; display: grid; place-items: center;
    width: calc(27 * var(--halo-u)); aspect-ratio: 1; border: 1px solid #d8d8e3; border-radius: 50%;
    color: #e4e3ed; font: calc(16 * var(--halo-u))/1 var(--halo-serif); pointer-events: none;
}
.sully-chat-root .sully-chat-transfer-card :is(.sully-chat-transfer-note,.sully-chat-transfer-recipient,.sully-chat-transfer-status) { color: #eeedf5; font-size: max(8px,calc(16 * var(--halo-u))); }
.sully-chat-root .sully-chat-transfer-status { backdrop-filter: none; }
.sully-chat-root .sully-chat-transfer-receipt { border: 0; background: #f3f2f5; box-shadow: none; }
.sully-chat-root .sully-chat-transfer-receipt .sully-chat-transfer-icon { background: #e6e4e9; color: #66636e; }
.sully-chat-root .sully-chat-transfer-receipt .sully-chat-transfer-status { color: #524f59; }

/* 分享如银纸，剧场、彼方、跑团等沉浸记录沿用心象的深银。 */
.sully-chat-root {
    --halo-card-art: var(--halo-paper); --halo-card-slice: 24% 8%; --halo-card-edge: 6px 7px;
    --halo-card-width: calc(clamp(166px,52cqw,224px) * var(--halo-scale));
    --halo-card-text: #383b4b; --halo-card-title: #282c40; --halo-card-caption: #5b5d72;
    --halo-card-rule: #a5a2b542; --halo-card-inset: #b8b6c51a;
}
.sully-chat-root :is([data-card-kind="collaboration_file"],[data-card-kind="vr_card"],[data-card-kind="sim_card"],[data-card-kind="phone_card"],
    [data-card-kind="theater_card"],[data-card-kind="trpg_card"]), .sully-chat-root .sully-chat-packet {
    --halo-card-art: var(--halo-pay); --halo-card-slice: 40% 10%; --halo-card-edge: 10px 11px;
    --halo-card-width: calc(clamp(178px,56cqw,240px) * var(--halo-scale));
    --halo-card-text: #f2eff7; --halo-card-title: #fffaff; --halo-card-caption: #dddbea;
    --halo-card-rule: #dfd6dc36; --halo-card-inset: #e8e4f015;
}
.sully-chat-root [data-card-kind="collaboration_file"] { --halo-card-width: calc(clamp(164px,50cqw,216px) * var(--halo-scale)); }
.sully-chat-root :is([data-card-kind="vr_card"],[data-card-kind="trpg_card"],[data-card-kind="theater_card"])
    .sully-chat-card-face > .border-b { position: relative; }
.sully-chat-root :is([data-card-kind="vr_card"],[data-card-kind="trpg_card"],[data-card-kind="theater_card"])
    .sully-chat-card-face > .border-b::after {
    content: ""; position: absolute; bottom: -2px; left: 50%; width: 3px; height: 3px;
    background: #dac6a9; transform: rotate(45deg); pointer-events: none;
}
/* 收窄中间的定宽容器，否则跑团和笔友会仍会把卡面撑出头像栏。 */
.sully-chat-root .sully-chat-card-content > :has(> .sully-chat-card-face) { max-width: min(100%,var(--halo-card-width)); }
.sully-chat-root .sully-chat-card-face {
    position: relative; isolation: isolate; max-width: min(100%,var(--halo-card-width)); min-width: 0; box-sizing: border-box;
    border: 0 !important; border-radius: 0 !important; background: none !important; box-shadow: none !important;
    padding: 4px 5px;
    color: var(--halo-card-text) !important; font-family: var(--halo-serif) !important;
}
/* 九宫格只拉伸纸面中间，长卡片仍保留原作角线的尺寸。 */
.sully-chat-root .sully-chat-card-face::before {
    content: ""; position: absolute; inset: 0; z-index: -1; pointer-events: none;
    border-image: var(--halo-card-art) var(--halo-card-slice) fill / var(--halo-card-edge) / 0 stretch;
}
.sully-chat-root .sully-chat-card-face > :where(div,span,summary):is([class*="px-"],[class*="p-3"],[class*="p-4"]) {
    padding-inline: 8px; padding-block: 4px;
}
.sully-chat-root .sully-chat-card-face > .border-t { padding-block: 3px; font-size: 9px; }
.sully-chat-root .sully-chat-card-face :is(.text-sm,.text-base) { font-size: calc(clamp(11px,3.05cqw,13px) * var(--halo-scale)); line-height: 1.4; }
.sully-chat-root .sully-chat-card-face :is(.font-bold,.font-semibold) { font-weight: 500; }
.sully-chat-root .sully-chat-card-face .min-w-0:has(> .uppercase + .truncate) {
    display: flex; align-items: baseline; gap: 6px; flex-wrap: wrap;
}
.sully-chat-root .sully-chat-card-face .uppercase:has(+ .truncate) {
    order: 1; font-size: 8px; line-height: 1.2; letter-spacing: .09em;
}
.sully-chat-root .sully-chat-card-face blockquote { margin-top: 5px; padding-left: 6px; border-left-width: 1px; }
.sully-chat-root .sully-chat-card-face > :is(.sully-chat-card-banner,.sully-chat-card-media) {
    max-height: clamp(52px,17cqw,76px);
}
.sully-chat-root .sully-chat-card-face :where(div,span,p,small,strong,h4,blockquote,button,summary,svg):not(:where(.sully-chat-card-media *, .sully-chat-qr-surface *)) {
    color: inherit !important; font-family: inherit !important; border-color: var(--halo-card-rule) !important;
}
.sully-chat-root .sully-chat-card-face :is(.font-bold,.font-semibold,.font-black,strong,h4):not(:where(.sully-chat-card-media *)) {
    color: var(--halo-card-title) !important;
}
.sully-chat-root .sully-chat-card-face :is(small,.uppercase,.italic,.border-t):not(:where(.sully-chat-card-media *)) {
    color: var(--halo-card-caption) !important;
}
.sully-chat-root :is([data-card-kind="chat_forward"],[data-card-kind="collaboration_file"],[data-card-kind="friend_feed_share_card"],
    [data-card-kind="friend_feed_card"],[data-card-kind="music_card"],[data-card-kind="webpage_card"],[data-card-kind="xhs_card"],
    [data-card-kind="social_card"],[data-card-kind="news_card"],[data-card-kind="world_card"],[data-card-kind="room_card"],
    [data-card-kind="novel_card"],[data-card-kind="mcd_card"],[data-card-kind="luckin_card"],[data-card-kind="life_card"],
    [data-card-kind="group_topic_card"],[data-card-kind="sully_help_card"],[data-card-kind="score_card"])
    .sully-chat-card-face :is(.border-t,small) { letter-spacing: .035em; }
.sully-chat-root .sully-chat-card-face :where(div,span,blockquote,button):is([class*="bg-"],[style*="background"]):not(:where(
    .sully-chat-card-media,.sully-chat-card-media *,[style*="url("],.sully-chat-qr-surface,.sully-chat-qr-surface *,
    .sully-chat-swatch-dot,.sully-chat-badge-dot,.sully-chat-page-dot,.sully-chat-meter-fill)) {
    background: var(--halo-card-inset) !important;
}
.sully-chat-root .sully-chat-card-face .absolute.pointer-events-none[style*="radial-gradient"] {
    background: none !important; box-shadow: none !important;
}
.sully-chat-root .sully-chat-card-face :is(button:focus-visible,summary:focus-visible),
.sully-chat-root .sully-chat-card-face:focus-visible { outline: 2px solid var(--halo-card-caption); outline-offset: -3px; }
.sully-chat-root .sully-chat-card-face button:not(:disabled):active { box-shadow: inset 0 0 0 1px var(--halo-card-caption); }
.sully-chat-root .sully-chat-card-face .sully-chat-card-banner {
    --halo-card-inset: transparent; --halo-card-title: #fffaff;
    background: linear-gradient(125deg,#494d60,#626579 72%,#76798b) !important; color: #faf8fc !important;
}
.sully-chat-root [data-card-kind="music_card"] .sully-chat-card-face .rounded-full:has(> img) {
    box-shadow: 0 0 0 1px #fff,0 0 5px 2px #fff9 !important;
}
.sully-chat-root [data-card-kind="collaboration_file"] .sully-collaboration-file-icon,
.sully-chat-root [data-card-kind="collaboration_file"] .sully-collaboration-file-action {
    border: 1px solid var(--halo-card-rule); border-radius: 3px;
}
.sully-chat-root .sully-collaboration-file > span:first-child { gap: 7px; padding-block: 6px; }
.sully-chat-root .sully-collaboration-file-icon { width: 28px; height: 32px; }
.sully-chat-root .sully-collaboration-file-icon > svg { width: 17px; height: 17px; }
.sully-chat-root .sully-collaboration-file-icon > span { padding: 0 2px; white-space: nowrap; line-height: 1.1; }
.sully-chat-root .sully-collaboration-file-action { position: absolute; bottom: 5px; right: 12px; width: 16px; height: 16px; }
.sully-chat-root .sully-collaboration-file-action > svg { width: 10px; height: 10px; }
.sully-chat-root .sully-collaboration-file > .border-t { padding-right: 32px; }
.sully-chat-root .sully-collaboration-file-detail { margin-top: 2px; font-size: 9px; line-height: 1.25; }
.sully-chat-root .sully-collaboration-file-name { font-size: 12px; }
.sully-chat-root .sully-chat-card-face:where(.sully-chat-packet,.friend-feed-note) { padding: 8px 12px; }
.sully-chat-root .sully-chat-card-face.friend-feed-share-card { padding-inline: 12px; }
.sully-chat-root .sully-chat-card-face :is(.text-red-600,.text-red-700) { color: #924456 !important; }
.sully-chat-root [data-card-kind="html_card"] .sully-html-source-bar { font-family: var(--halo-serif); color: #494c60; }
.sully-chat-root [data-card-kind="html_card"] .sully-html-source-bar:has([aria-expanded="true"]) { background: #eeedf4; }

.sully-chat-root .sully-chat-inputbar { background: transparent; box-shadow: none; border: 0; backdrop-filter: none; }
.sully-chat-root .sully-chat-composer {
    display: grid; grid-template-columns: 8% minmax(0,1fr) 12.3%; align-items: start; gap: 0;
    min-height: calc(148 * var(--halo-v)); padding: calc(25 * var(--halo-v)) 3.5% calc(20 * var(--halo-v)) 5.3%;
}
.sully-chat-root :is(.sully-chat-actions-button,.sully-chat-input-wrap,.sully-chat-send-button) {
    width: 100%; min-height: calc(71 * var(--halo-v)); border: 0; border-radius: 0; box-shadow: none;
}
.sully-chat-root :is(.sully-chat-actions-button,.sully-chat-send-button) { height: calc(71 * var(--halo-v)); padding: 0; }
.sully-chat-root .sully-chat-actions-button { background: transparent; color: #191f31; }
.sully-chat-root .sully-chat-actions-button svg { width: calc(40 * var(--halo-u)); }
.sully-chat-root .sully-chat-input-wrap { --halo-input-icon: #33394f; padding: 0; background: var(--halo-input) center / 100% 100% no-repeat; }
.sully-chat-root .sully-chat-textarea { min-height: calc(71 * var(--halo-v)); padding: 2px 0 2px 6%; align-content: center; color: var(--halo-ink); font-family: var(--halo-serif); }
.sully-chat-root .sully-chat-textarea::placeholder { font: italic calc(23 * var(--halo-u))/1.3 var(--halo-serif); letter-spacing: .24em; color: #30364c; }
.sully-chat-root .sully-chat-input-wrap button { padding: 0; width: 13.5%; align-self: stretch; display: grid; place-items: center; color: var(--halo-input-icon); }
.sully-chat-root .sully-chat-input-wrap button svg { width: calc(32 * var(--halo-u)); }
.sully-chat-root .sully-chat-send-button { background: var(--halo-send) center / 100% 100% no-repeat; color: #f8f8fc; }
.sully-chat-root .sully-chat-send-button svg { width: calc(33 * var(--halo-u)); }
.sully-chat-root .sully-chat-send-button:disabled { opacity: .65; }


/* 加号保留完整的触控区域，星影仅在图标下面。 */
.sully-chat-root .sully-chat-panel:has(.sully-chat-action-page) { background: #f1f0f5; border: 0; box-shadow: none; }
.sully-chat-root .sully-chat-action-page { grid-template-rows: repeat(2,minmax(68px,auto)); gap: 7px 3px; padding: 12px 10px 8px; }
.sully-chat-root .sully-chat-action-page > button { gap: 2px; color: #514f58; }
.sully-chat-root .sully-chat-action-page > button > :first-child {
    position: relative; isolation: isolate; display: grid; place-items: center;
    width: 46px; height: 43px; background: transparent; color: #555361; border: 0; border-radius: 0; box-shadow: none;
}
.sully-chat-root .sully-chat-action-page > button > :first-child::before {
    content: ""; position: absolute; z-index: -1; pointer-events: none; inset: 5px 6px;
    background: var(--halo-star) center / contain no-repeat; opacity: .18; filter: blur(1.4px);
}
.sully-chat-root .sully-chat-action-page > button > :first-child > div {
    display: grid; place-items: center; width: 100%; height: 100%; background: none; color: inherit; border: 0; box-shadow: none;
}
.sully-chat-root .sully-chat-action-page :is(svg,img) { width: 19px; height: 19px; }
/* 用本地线描图标呈现戳一戳，离线时也能辨认。 */
.sully-chat-root .sully-chat-action-page img[alt="poke"] {
    content: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23555361' stroke-width='1.6' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M8.5 20.5h5.8c2.1 0 3.4-1.5 3.7-3.4l.6-4.4c.2-1.1-.8-2-1.8-1.7l-1.1.4c-.4-1.4-2-1.6-2.9-.7-.5-1.2-1.8-1.3-2.6-.6l-.5-5.7c-.2-1.9-3-1.7-2.9.3l.7 9.2-1.9-1.7c-1.4-1.2-3 .5-2 1.8l3.4 4.7c.4.6 1 1.3 1.5 1.8Z'/%3E%3C/svg%3E");
}
.sully-chat-root .sully-chat-action-page > button > span:last-child { color: #514f58; font: 400 12px/1.4 var(--halo-serif); }
.sully-chat-root .sully-chat-action-page .sully-chat-badge-dot { top: 6px; right: 6px; width: 5px; height: 5px; border: 0; background: #8b8596; }
.sully-chat-root .sully-chat-page-dot { background: #d1ced6; }
.sully-chat-root .sully-chat-page-dot[data-active="true"] { background: #85818f; }

/* 收款详情在聊天舞台内，发起转账只匹配它自己的表单。 */
.sully-chat-transfer-overlay, .sully-chat-transfer-compose > :first-child {
    background: #302e373b; backdrop-filter: blur(2px); -webkit-backdrop-filter: blur(2px);
}
.sully-chat-transfer-dialog, .sully-chat-transfer-compose > div:nth-child(2) {
    width: min(100%,330px); max-width: 100%; max-height: 100%; overflow-y: auto;
    border: 0; border-radius: 16px; background: #fcfbfc; color: #37363d; box-shadow: 0 8px 32px #2d2a341a;
    font-family: var(--halo-serif);
}
.sully-chat-transfer-detail-header { margin: 0 22px; padding: 21px 0 15px; border-bottom: 1px solid #e6e4e8; background: none; color: #37363d; }
.sully-chat-transfer-detail-header > :first-child { display: none; }
.sully-chat-transfer-detail-header > div { color: #69686e; }
.sully-chat-transfer-detail-header > div:nth-child(2) { gap: 6px; margin-bottom: 13px; }
.sully-chat-transfer-detail-header > div:nth-child(2) > * { background: none; padding: 0; color: #57555e; }
.sully-chat-transfer-detail-header .sully-chat-transfer-detail-amount { color: #323138; font: 400 32px/1.2 var(--halo-serif); overflow-wrap: anywhere; }
.sully-chat-transfer-detail-body { padding: 14px 22px 18px; }
.sully-chat-transfer-detail-body > div:not(:has(button)) {
    display: flex; align-items: baseline; justify-content: space-between; gap: 12px;
    margin: 0; padding: 5px 0; background: transparent; font: 400 13px/1.55 var(--halo-serif);
}
.sully-chat-transfer-detail-body > div:not(:has(button)) > :first-child { flex: none; color: #69686e; font: inherit; }
.sully-chat-transfer-detail-body > div:not(:has(button)) > :last-child { color: #37363d; font: inherit; text-align: right; overflow-wrap: anywhere; }
.sully-chat-transfer-dialog button, .sully-chat-transfer-compose button {
    min-height: 42px; border: 0; border-radius: 8px; background: #efedf1;
    color: #48464e; font: 400 14px/1.4 var(--halo-serif); box-shadow: none;
}
.sully-chat-transfer-dialog .sully-chat-transfer-accept, .sully-chat-transfer-compose button:last-child { background: #65636f; color: #fff; }
.sully-chat-transfer-compose h3 { text-align: left; font: 500 17px/1.5 var(--halo-serif); color: #37363d; }
.sully-chat-transfer-compose input { border-radius: 7px; color: #37363d; background: #f1f0f3; font: 400 16px/1.5 var(--halo-serif); }
.sully-chat-transfer-compose input::placeholder { color: #706e75; }


/* 内嵌 SVG 使预设可离线应用及单独导出。 */
.sully-chat-root {
    --halo-orbits: url("data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 941 1670%22 preserveAspectRatio=%22none%22%3E%3Cdefs%3E%3ClinearGradient id=%22g%22 x1=%220%22 y1=%220%22 x2=%22.95%22 y2=%22.94%22%3E%3Cstop offset=%220%22 stop-color=%22%23ffffff%22 stop-opacity=%220.58%22/%3E%3Cstop offset=%220.3%22 stop-color=%22%23fff9eb%22 stop-opacity=%221%22/%3E%3Cstop offset=%220.6%22 stop-color=%22%23ffe9c2%22 stop-opacity=%220.95%22/%3E%3Cstop offset=%221%22 stop-color=%22%23fff%22 stop-opacity=%220.04%22/%3E%3C/linearGradient%3E%3ClinearGradient id=%22q%22 x1=%220%22 y1=%22.88%22 x2=%221%22 y2=%22.15%22%3E%3Cstop offset=%220%22 stop-color=%22%23fff9eb%22 stop-opacity=%220.35%22/%3E%3Cstop offset=%220.45%22 stop-color=%22%23f4d6ad%22 stop-opacity=%220.92%22/%3E%3Cstop offset=%220.88%22 stop-color=%22%23fff%22 stop-opacity=%220.98%22/%3E%3Cstop offset=%221%22 stop-color=%22%23fff%22 stop-opacity=%220.24%22/%3E%3C/linearGradient%3E%3ClinearGradient id=%22c%22 x1=%22.12%22 y1=%220%22 x2=%22.78%22 y2=%22.97%22%3E%3Cstop offset=%220%22 stop-color=%22%23ffe7bc%22 stop-opacity=%221%22/%3E%3Cstop offset=%220.32%22 stop-color=%22%23cfab85%22 stop-opacity=%221%22/%3E%3Cstop offset=%220.55%22 stop-color=%22%23fff%22 stop-opacity=%221%22/%3E%3Cstop offset=%221%22 stop-color=%22%23f7e4ce%22 stop-opacity=%220.9%22/%3E%3C/linearGradient%3E%3ClinearGradient id=%22f%22 x2=%221%22 y2=%22.26%22%3E%3Cstop offset=%220%22 stop-color=%22%23aba9c1%22 stop-opacity=%220.82%22/%3E%3Cstop offset=%220.52%22 stop-color=%22%23aaa8bd%22 stop-opacity=%220.87%22/%3E%3Cstop offset=%221%22 stop-color=%22%23b9b8cb%22 stop-opacity=%220.53%22/%3E%3C/linearGradient%3E%3C/defs%3E%3Cpath d=%22M208 -9Q394 20 521 132%22 fill=%22none%22 stroke=%22%23fff7%22 stroke-width=%220.75%22/%3E%3Cpath d=%22M410 -6C639 96 785 273 870 550%22 fill=%22none%22 stroke=%22url%28%23g%29%22 stroke-width=%221.45%22/%3E%3Cpath d=%22M958 149C776 124 613 271 565 440%22 fill=%22none%22 stroke=%22url%28%23q%29%22 stroke-width=%221.25%22/%3E%3Cpath d=%22M396 727Q459 650 532 580%22 fill=%22none%22 stroke=%22%23ffffff%22 stroke-width=%221.35%22/%3E%3Cpath d=%22M-20 1362Q76 1466 220 1550%22 fill=%22none%22 stroke=%22%23ffffff%22 stroke-width=%221.05%22/%3E%3Cpath d=%22M486 1670Q705 1494 958 1281%22 fill=%22none%22 stroke=%22%23ffffff%22 stroke-width=%221.2%22/%3E%3Cellipse cx=%22854%22 cy=%221325%22 rx=%22162%22 ry=%22162%22 fill=%22none%22 stroke=%22url%28%23c%29%22 stroke-width=%221.35%22/%3E%3Cpath d=%22M55.5 228H888V1522.4H55.5ZM822.6 96V155%22 fill=%22none%22 stroke=%22url%28%23f%29%22 stroke-width=%221%22/%3E%3Cpath fill=%22%2373768c%22 d=%22M55.5 224.6l3.4 3.4-3.4 3.4-3.4-3.4z%22/%3E%3Cpath fill=%22%2373768c%22 d=%22M888 224.6l3.4 3.4-3.4 3.4-3.4-3.4z%22/%3E%3Cpath fill=%22%2373768c%22 d=%22M55.5 1519.0l3.4 3.4-3.4 3.4-3.4-3.4z%22/%3E%3Cpath fill=%22%2373768c%22 d=%22M888 1519.0l3.4 3.4-3.4 3.4-3.4-3.4z%22/%3E%3Cpath fill=%22%238c8999%22 d=%22M709 223.5l4 4-4 4-4-4z%22/%3E%3Cpath fill=%22%2373768c%22 d=%22M888 1161.6l3.9 3.9-3.9 3.9-3.9-3.9z%22/%3E%3Cpath fill=%22%2373768c%22 d=%22M888 1483.7l2.3 2.3-2.3 2.3-2.3-2.3z%22/%3E%3Cpath fill=%22%2373768c%22 d=%22M822.6 154.5l1.5 1.5-1.5 1.5-1.5-1.5z%22/%3E%3C/svg%3E");
    --halo-paper: url("data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 246 74%22 preserveAspectRatio=%22none%22%3E%3Cdefs%3E%3ClinearGradient id=%22p%22 x1=%220%22 y1=%22.7%22 x2=%221%22 y2=%22.15%22%3E%3Cstop offset=%220%22 stop-color=%22%23eeedf3%22 stop-opacity=%221%22/%3E%3Cstop offset=%220.32%22 stop-color=%22%23f4f3f8%22 stop-opacity=%221%22/%3E%3Cstop offset=%220.7%22 stop-color=%22%23f6f5f9%22 stop-opacity=%221%22/%3E%3Cstop offset=%221%22 stop-color=%22%23eae9f1%22 stop-opacity=%221%22/%3E%3C/linearGradient%3E%3CradialGradient id=%22h%22 cx=%22.83%22 cy=%22-.2%22 r=%22.93%22%3E%3Cstop offset=%220%22 stop-color=%22%23fff%22 stop-opacity=%220.58%22/%3E%3Cstop offset=%220.55%22 stop-color=%22%23fff%22 stop-opacity=%220.2%22/%3E%3Cstop offset=%221%22 stop-color=%22%23fff%22 stop-opacity=%220%22/%3E%3C/radialGradient%3E%3ClinearGradient id=%22e%22 x2=%221%22 y2=%22.75%22%3E%3Cstop offset=%220%22 stop-color=%22%23cfccd8%22 stop-opacity=%220.9%22/%3E%3Cstop offset=%220.3%22 stop-color=%22%23e2e0e9%22 stop-opacity=%220.84%22/%3E%3Cstop offset=%220.55%22 stop-color=%22%23fff%22 stop-opacity=%221%22/%3E%3Cstop offset=%220.78%22 stop-color=%22%23d9d6e2%22 stop-opacity=%220.94%22/%3E%3Cstop offset=%221%22 stop-color=%22%23ddd8e2%22 stop-opacity=%221%22/%3E%3C/linearGradient%3E%3C/defs%3E%3Cpath d=%22M.8 14L14 .8H245L245.5 59L231 73.2H1Z%22 fill=%22url%28%23p%29%22 stroke=%22url%28%23e%29%22 stroke-width=%221.25%22/%3E%3Cpath d=%22M.8 14L14 .8H245L245.5 59L231 73.2H1Z%22 fill=%22url%28%23h%29%22 stroke=%22none%22 stroke-width=%221%22/%3E%3Cpath d=%22M.8 14L14 .8%22 fill=%22none%22 stroke=%22%23d4bb9e%22 stroke-width=%220.8%22/%3E%3Cpath d=%22M231 73.2l14 -14%22 fill=%22none%22 stroke=%22%23d5b28a%22 stroke-width=%220.95%22/%3E%3Cpath d=%22M233 4h7l2 3v4M4 62v6l3 3h5%22 fill=%22none%22 stroke=%22%23d3cfdd%22 stroke-width=%221.25%22/%3E%3Cpath d=%22M16 2h179%22 fill=%22none%22 stroke=%22%23fff%22 stroke-width=%220.65%22/%3E%3C/svg%3E");
    --halo-night: url("data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 290 78%22 preserveAspectRatio=%22none%22%3E%3Cdefs%3E%3ClinearGradient id=%22n%22 x2=%221%22 y2=%22.012%22%3E%3Cstop offset=%220%22 stop-color=%22%23484c5d%22 stop-opacity=%221%22/%3E%3Cstop offset=%220.22%22 stop-color=%22%23434757%22 stop-opacity=%221%22/%3E%3Cstop offset=%220.55%22 stop-color=%22%23464a5b%22 stop-opacity=%221%22/%3E%3Cstop offset=%220.85%22 stop-color=%22%23585c6d%22 stop-opacity=%221%22/%3E%3Cstop offset=%221%22 stop-color=%22%236c6e7f%22 stop-opacity=%221%22/%3E%3C/linearGradient%3E%3CradialGradient id=%22w%22 cx=%221.04%22 cy=%221.05%22 r=%220.34%22%3E%3Cstop offset=%220%22 stop-color=%22%23f3eef3%22 stop-opacity=%220.96%22/%3E%3Cstop offset=%220.25%22 stop-color=%22%23dcd8e0%22 stop-opacity=%220.78%22/%3E%3Cstop offset=%220.56%22 stop-color=%22%23b6b6c5%22 stop-opacity=%220.49%22/%3E%3Cstop offset=%220.84%22 stop-color=%22%239b9bab%22 stop-opacity=%220.17%22/%3E%3Cstop offset=%221%22 stop-color=%22%23858294%22 stop-opacity=%220%22/%3E%3C/radialGradient%3E%3CradialGradient id=%22l%22 cx=%22.01%22 cy=%221.05%22 r=%220.47%22%3E%3Cstop offset=%220%22 stop-color=%22%23aaa8b5%22 stop-opacity=%220.92%22/%3E%3Cstop offset=%220.4%22 stop-color=%22%239796a6%22 stop-opacity=%220.6%22/%3E%3Cstop offset=%220.78%22 stop-color=%22%23838396%22 stop-opacity=%220.2%22/%3E%3Cstop offset=%221%22 stop-color=%22%2377798a%22 stop-opacity=%220%22/%3E%3C/radialGradient%3E%3ClinearGradient id=%22b%22 x1=%220%22 y1=%22.1%22 x2=%221%22 y2=%22.96%22%3E%3Cstop offset=%220%22 stop-color=%22%23ffe5bd%22 stop-opacity=%220.99%22/%3E%3Cstop offset=%220.2%22 stop-color=%22%23fff%22 stop-opacity=%220.99%22/%3E%3Cstop offset=%220.56%22 stop-color=%22%23a4a4b4%22 stop-opacity=%220.4%22/%3E%3Cstop offset=%220.85%22 stop-color=%22%23fff4e0%22 stop-opacity=%220.93%22/%3E%3Cstop offset=%221%22 stop-color=%22%23e4caa4%22 stop-opacity=%221%22/%3E%3C/linearGradient%3E%3C/defs%3E%3Cpath d=%22M1 24V5l4-4h21M270 77h14l5-5V57%22 fill=%22none%22 stroke=%22%23fdf1dd%22 stroke-width=%221.4%22/%3E%3Cpath d=%22M1 21L21 .7H289V61l-17 16H1Z%22 fill=%22url%28%23n%29%22 stroke=%22none%22 stroke-width=%221%22/%3E%3Cpath d=%22M1 21L21 .7H289V61l-17 16H1Z%22 fill=%22url%28%23l%29%22 stroke=%22none%22 stroke-width=%221%22/%3E%3Cpath d=%22M1 21L21 .7H289V61l-17 16H1Z%22 fill=%22url%28%23w%29%22 stroke=%22none%22 stroke-width=%221%22/%3E%3Cpath d=%22M1 21L21 .7H289V61l-17 16H1Z%22 fill=%22none%22 stroke=%22url%28%23b%29%22 stroke-width=%221.15%22/%3E%3Cdefs%3E%3Cfilter id=%22silk%22 x=%220%22 y=%220%22 width=%22100%25%22 height=%22100%25%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%22.015 .024%22 numOctaves=%223%22 seed=%2218%22 stitchTiles=%22stitch%22/%3E%3CfeColorMatrix type=%22matrix%22 values=%22.19 .64 .17 0 0 .19 .64 .17 0 0 .19 .64 .17 0 0 0 0 0 .16 0%22/%3E%3C/filter%3E%3CclipPath id=%22mask%22%3E%3Cpath d=%22M1 21L21 .7H289V61l-17 16H1Z%22 fill=%22%23fff%22 stroke=%22none%22 stroke-width=%221%22/%3E%3C/clipPath%3E%3C/defs%3E%3Cg clip-path=%22url%28%23mask%29%22%3E%3Crect width=%22290%22 height=%2278%22 filter=%22url%28%23silk%29%22 opacity=%22.65%22/%3E%3C/g%3E%3Cpath d=%22M5 15v-10h10M275 5h10v10M5 63v10h10M285 63v10h-10%22 fill=%22none%22 stroke=%22%23e5c595%22 stroke-width=%220.72%22/%3E%3C/svg%3E");
    --halo-psyche: url("data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 677 302%22 preserveAspectRatio=%22none%22%3E%3Cdefs%3E%3ClinearGradient id=%22n%22 x2=%221%22 y2=%22.012%22%3E%3Cstop offset=%220%22 stop-color=%22%23484c5d%22 stop-opacity=%221%22/%3E%3Cstop offset=%220.22%22 stop-color=%22%23434757%22 stop-opacity=%221%22/%3E%3Cstop offset=%220.55%22 stop-color=%22%23464a5b%22 stop-opacity=%221%22/%3E%3Cstop offset=%220.85%22 stop-color=%22%23585c6d%22 stop-opacity=%221%22/%3E%3Cstop offset=%221%22 stop-color=%22%236c6e7f%22 stop-opacity=%221%22/%3E%3C/linearGradient%3E%3CradialGradient id=%22w%22 cx=%221.04%22 cy=%221.05%22 r=%220.69%22%3E%3Cstop offset=%220%22 stop-color=%22%23f3eef3%22 stop-opacity=%220.96%22/%3E%3Cstop offset=%220.25%22 stop-color=%22%23dcd8e0%22 stop-opacity=%220.78%22/%3E%3Cstop offset=%220.56%22 stop-color=%22%23b6b6c5%22 stop-opacity=%220.49%22/%3E%3Cstop offset=%220.84%22 stop-color=%22%239b9bab%22 stop-opacity=%220.17%22/%3E%3Cstop offset=%221%22 stop-color=%22%23858294%22 stop-opacity=%220%22/%3E%3C/radialGradient%3E%3CradialGradient id=%22l%22 cx=%22.01%22 cy=%221.05%22 r=%220.47%22%3E%3Cstop offset=%220%22 stop-color=%22%23aaa8b5%22 stop-opacity=%220.92%22/%3E%3Cstop offset=%220.4%22 stop-color=%22%239796a6%22 stop-opacity=%220.6%22/%3E%3Cstop offset=%220.78%22 stop-color=%22%23838396%22 stop-opacity=%220.2%22/%3E%3Cstop offset=%221%22 stop-color=%22%2377798a%22 stop-opacity=%220%22/%3E%3C/radialGradient%3E%3ClinearGradient id=%22b%22 x1=%220%22 y1=%22.1%22 x2=%221%22 y2=%22.96%22%3E%3Cstop offset=%220%22 stop-color=%22%23ffe5bd%22 stop-opacity=%220.99%22/%3E%3Cstop offset=%220.2%22 stop-color=%22%23fff%22 stop-opacity=%220.99%22/%3E%3Cstop offset=%220.56%22 stop-color=%22%23a4a4b4%22 stop-opacity=%220.4%22/%3E%3Cstop offset=%220.85%22 stop-color=%22%23fff4e0%22 stop-opacity=%220.93%22/%3E%3Cstop offset=%221%22 stop-color=%22%23e4caa4%22 stop-opacity=%221%22/%3E%3C/linearGradient%3E%3C/defs%3E%3Cpath d=%22M1 28V5l4-4h25M652 301h19l5-5V276%22 fill=%22none%22 stroke=%22%23fdf1dd%22 stroke-width=%221.4%22/%3E%3Cpath d=%22M2 279L24 300H2ZM655 301L676 280V301Z%22 fill=%22%23c5c1c9%22 stroke=%22%23f7ead6%22 stroke-width=%220.8%22/%3E%3Cpath d=%22M1 21L25 .7H676V280l-22 21H23L1 280Z%22 fill=%22url%28%23n%29%22 stroke=%22none%22 stroke-width=%221%22/%3E%3Cpath d=%22M1 21L25 .7H676V280l-22 21H23L1 280Z%22 fill=%22url%28%23l%29%22 stroke=%22none%22 stroke-width=%221%22/%3E%3Cpath d=%22M1 21L25 .7H676V280l-22 21H23L1 280Z%22 fill=%22url%28%23w%29%22 stroke=%22none%22 stroke-width=%221%22/%3E%3Cpath d=%22M1 21L25 .7H676V280l-22 21H23L1 280Z%22 fill=%22none%22 stroke=%22url%28%23b%29%22 stroke-width=%221.15%22/%3E%3Cdefs%3E%3Cfilter id=%22silk%22 x=%220%22 y=%220%22 width=%22100%25%22 height=%22100%25%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%22.015 .024%22 numOctaves=%223%22 seed=%2218%22 stitchTiles=%22stitch%22/%3E%3CfeColorMatrix type=%22matrix%22 values=%22.19 .64 .17 0 0 .19 .64 .17 0 0 .19 .64 .17 0 0 0 0 0 .16 0%22/%3E%3C/filter%3E%3CclipPath id=%22mask%22%3E%3Cpath d=%22M1 21L25 .7H676V280l-22 21H23L1 280Z%22 fill=%22%23fff%22 stroke=%22none%22 stroke-width=%221%22/%3E%3C/clipPath%3E%3C/defs%3E%3Cg clip-path=%22url%28%23mask%29%22%3E%3Crect width=%22677%22 height=%22302%22 filter=%22url%28%23silk%29%22 opacity=%22.65%22/%3E%3C/g%3E%3Cpath d=%22M1 278l1 21h22M655 301l21 -21%22 fill=%22none%22 stroke=%22%23fff3df%22 stroke-width=%221.2%22/%3E%3Cpath d=%22M20 35v-15h15M642 20h15v15M20 267v15h15M657 267v15h-15%22 fill=%22none%22 stroke=%22%23e5c595%22 stroke-width=%221%22/%3E%3Cdefs%3E%3ClinearGradient id=%22r%22 gradientUnits=%22userSpaceOnUse%22 x1=%2230%22 x2=%22643%22 y1=%2285%22 y2=%2285%22%3E%3Cstop offset=%220%22 stop-color=%22%23d2b68e%22 stop-opacity=%220.58%22/%3E%3Cstop offset=%220.48%22 stop-color=%22%23f6e0bb%22 stop-opacity=%221%22/%3E%3Cstop offset=%221%22 stop-color=%22%23e4c9a3%22 stop-opacity=%220.15%22/%3E%3C/linearGradient%3E%3ClinearGradient id=%22s%22 gradientUnits=%22userSpaceOnUse%22 x1=%2230%22 x2=%2230%22 y1=%22102%22 y2=%22276%22%3E%3Cstop offset=%220%22 stop-color=%22%23d6bd97%22 stop-opacity=%220%22/%3E%3Cstop offset=%220.24%22 stop-color=%22%23d6bd97%22 stop-opacity=%220.73%22/%3E%3Cstop offset=%220.85%22 stop-color=%22%23dcc19d%22 stop-opacity=%220.6%22/%3E%3Cstop offset=%221%22 stop-color=%22%23dcc19d%22 stop-opacity=%220%22/%3E%3C/linearGradient%3E%3C/defs%3E%3Cpath d=%22M30 85.5H318M343 85.5H643%22 fill=%22none%22 stroke=%22url%28%23r%29%22 stroke-width=%221.25%22/%3E%3Cpath fill=%22%23f0d5aa%22 d=%22M330.5 80.7l4.8 4.8-4.8 4.8-4.8-4.8z%22/%3E%3Cpath fill=%22%23a09488%22 d=%22M330.5 83.3l2.2 2.2-2.2 2.2-2.2-2.2z%22/%3E%3Cpath fill=%22%23fbe3c4%22 d=%22M330.5 84.5l1 1-1 1-1-1z%22/%3E%3Cpath d=%22M30 102v174%22 fill=%22none%22 stroke=%22url%28%23s%29%22 stroke-width=%221%22/%3E%3Cpath d=%22M517 302Q573 207 677 145%22 fill=%22none%22 stroke=%22%23e4d2ba%22 stroke-width=%221%22/%3E%3C/svg%3E");
    --halo-pay: url("data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 457 110%22 preserveAspectRatio=%22none%22%3E%3Cdefs%3E%3ClinearGradient id=%22n%22 x2=%221%22 y2=%22.012%22%3E%3Cstop offset=%220%22 stop-color=%22%23575b6b%22 stop-opacity=%221%22/%3E%3Cstop offset=%220.22%22 stop-color=%22%23494d5f%22 stop-opacity=%221%22/%3E%3Cstop offset=%220.55%22 stop-color=%22%23484c5d%22 stop-opacity=%221%22/%3E%3Cstop offset=%220.85%22 stop-color=%22%23626578%22 stop-opacity=%221%22/%3E%3Cstop offset=%221%22 stop-color=%22%237c7d91%22 stop-opacity=%221%22/%3E%3C/linearGradient%3E%3CradialGradient id=%22w%22 cx=%221.04%22 cy=%221.05%22 r=%220.69%22%3E%3Cstop offset=%220%22 stop-color=%22%23f3eef3%22 stop-opacity=%220.96%22/%3E%3Cstop offset=%220.25%22 stop-color=%22%23dcd8e0%22 stop-opacity=%220.78%22/%3E%3Cstop offset=%220.56%22 stop-color=%22%23b6b6c5%22 stop-opacity=%220.49%22/%3E%3Cstop offset=%220.84%22 stop-color=%22%239b9bab%22 stop-opacity=%220.17%22/%3E%3Cstop offset=%221%22 stop-color=%22%23858294%22 stop-opacity=%220%22/%3E%3C/radialGradient%3E%3CradialGradient id=%22l%22 cx=%22.01%22 cy=%221.05%22 r=%220.69%22%3E%3Cstop offset=%220%22 stop-color=%22%23aaa8b5%22 stop-opacity=%220.92%22/%3E%3Cstop offset=%220.4%22 stop-color=%22%239796a6%22 stop-opacity=%220.6%22/%3E%3Cstop offset=%220.78%22 stop-color=%22%23838396%22 stop-opacity=%220.2%22/%3E%3Cstop offset=%221%22 stop-color=%22%2377798a%22 stop-opacity=%220%22/%3E%3C/radialGradient%3E%3ClinearGradient id=%22b%22 x1=%220%22 y1=%22.1%22 x2=%221%22 y2=%22.96%22%3E%3Cstop offset=%220%22 stop-color=%22%23ffe5bd%22 stop-opacity=%220.99%22/%3E%3Cstop offset=%220.2%22 stop-color=%22%23fff%22 stop-opacity=%220.99%22/%3E%3Cstop offset=%220.56%22 stop-color=%22%23a4a4b4%22 stop-opacity=%220.4%22/%3E%3Cstop offset=%220.85%22 stop-color=%22%23fff4e0%22 stop-opacity=%220.93%22/%3E%3Cstop offset=%221%22 stop-color=%22%23e4caa4%22 stop-opacity=%221%22/%3E%3C/linearGradient%3E%3C/defs%3E%3Cpath d=%22M1 24V5l4-4h21M413 109h38l5-5V65%22 fill=%22none%22 stroke=%22%23fdf1dd%22 stroke-width=%221.4%22/%3E%3Cpath d=%22M2 87L24 108H2ZM416 109L456 69V109Z%22 fill=%22%23c5c1c9%22 stroke=%22%23f7ead6%22 stroke-width=%220.8%22/%3E%3Cpath d=%22M1 21L21 .7H456V69l-41 40H1Z%22 fill=%22url%28%23n%29%22 stroke=%22none%22 stroke-width=%221%22/%3E%3Cpath d=%22M1 21L21 .7H456V69l-41 40H1Z%22 fill=%22url%28%23l%29%22 stroke=%22none%22 stroke-width=%221%22/%3E%3Cpath d=%22M1 21L21 .7H456V69l-41 40H1Z%22 fill=%22url%28%23w%29%22 stroke=%22none%22 stroke-width=%221%22/%3E%3Cpath d=%22M1 21L21 .7H456V69l-41 40H1Z%22 fill=%22none%22 stroke=%22url%28%23b%29%22 stroke-width=%221.15%22/%3E%3Cdefs%3E%3Cfilter id=%22silk%22 x=%220%22 y=%220%22 width=%22100%25%22 height=%22100%25%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%22.015 .024%22 numOctaves=%223%22 seed=%2218%22 stitchTiles=%22stitch%22/%3E%3CfeColorMatrix type=%22matrix%22 values=%22.19 .64 .17 0 0 .19 .64 .17 0 0 .19 .64 .17 0 0 0 0 0 .16 0%22/%3E%3C/filter%3E%3CclipPath id=%22mask%22%3E%3Cpath d=%22M1 21L21 .7H456V69l-41 40H1Z%22 fill=%22%23fff%22 stroke=%22none%22 stroke-width=%221%22/%3E%3C/clipPath%3E%3C/defs%3E%3Cg clip-path=%22url%28%23mask%29%22%3E%3Crect width=%22457%22 height=%22110%22 filter=%22url%28%23silk%29%22 opacity=%22.65%22/%3E%3C/g%3E%3Cpath d=%22M1 86l1 21h22M416 109l40 -40%22 fill=%22none%22 stroke=%22%23fff3df%22 stroke-width=%221.2%22/%3E%3Cpath d=%22M5 15v-10h10M442 5h10v10M5 95v10h10M452 95v10h-10%22 fill=%22none%22 stroke=%22%23e5c595%22 stroke-width=%220.72%22/%3E%3C/svg%3E");
    --halo-input: url("data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 684 71%22 preserveAspectRatio=%22none%22%3E%3Cdefs%3E%3ClinearGradient id=%22g%22 x2=%221%22 y2=%22.3%22%3E%3Cstop offset=%220%22 stop-color=%22%23f4f3f9%22 stop-opacity=%220.42%22/%3E%3Cstop offset=%220.45%22 stop-color=%22%23f7f6fb%22 stop-opacity=%220.72%22/%3E%3Cstop offset=%221%22 stop-color=%22%23efeef6%22 stop-opacity=%220.62%22/%3E%3C/linearGradient%3E%3C/defs%3E%3Cpath d=%22M1 .8H683V53L666 70H1Z%22 fill=%22url%28%23g%29%22 stroke=%22%23c8c6d6%22 stroke-width=%221.1%22/%3E%3Cpath d=%22M4 10V4h8M671 4h9v8M4 59v8h10%22 fill=%22none%22 stroke=%22%23d5d1dd%22 stroke-width=%221%22/%3E%3Cpath d=%22M667 70l15-15%22 fill=%22none%22 stroke=%22%23dfc7a7%22 stroke-width=%220.85%22/%3E%3C/svg%3E");
    --halo-send: url("data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 108 71%22 preserveAspectRatio=%22none%22%3E%3Cdefs%3E%3ClinearGradient id=%22g%22 x1=%220%22 y1=%221%22 x2=%221%22 y2=%22.3%22%3E%3Cstop offset=%220%22 stop-color=%22%239695a6%22 stop-opacity=%221%22/%3E%3Cstop offset=%220.45%22 stop-color=%22%23626779%22 stop-opacity=%221%22/%3E%3Cstop offset=%220.78%22 stop-color=%22%23797c8f%22 stop-opacity=%221%22/%3E%3Cstop offset=%221%22 stop-color=%22%23b7b5c0%22 stop-opacity=%221%22/%3E%3C/linearGradient%3E%3C/defs%3E%3Cpath d=%22M1 70 27 22 59 1H107L81 70Z%22 fill=%22url%28%23g%29%22 stroke=%22%23e6dfdf%22 stroke-width=%220.8%22/%3E%3Cpath d=%22M26 25 38 2h18M81 70l6-16-17 16%22 fill=%22none%22 stroke=%22%23efd7b2%22 stroke-width=%220.85%22/%3E%3C/svg%3E");
    --halo-pulse: url("data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 18%22 preserveAspectRatio=%22none%22%3E%3Ccircle cx=%222%22 cy=%229%22 r=%221.1%22 fill=%22%2377778a%22/%3E%3Cpath d=%22M14.0 8.0v2%22 fill=%22none%22 stroke=%22%2367697f%22 stroke-width=%221.3%22/%3E%3Cpath d=%22M17.3 8.0v2%22 fill=%22none%22 stroke=%22%2367697f%22 stroke-width=%221.3%22/%3E%3Cpath d=%22M20.6 7.0v4%22 fill=%22none%22 stroke=%22%2367697f%22 stroke-width=%221.3%22/%3E%3Cpath d=%22M23.9 7.5v3%22 fill=%22none%22 stroke=%22%2367697f%22 stroke-width=%221.3%22/%3E%3Cpath d=%22M27.2 5.0v8%22 fill=%22none%22 stroke=%22%2367697f%22 stroke-width=%221.3%22/%3E%3Cpath d=%22M30.5 7.0v4%22 fill=%22none%22 stroke=%22%2367697f%22 stroke-width=%221.3%22/%3E%3Cpath d=%22M33.8 1.5v15%22 fill=%22none%22 stroke=%22%2367697f%22 stroke-width=%221.3%22/%3E%3Cpath d=%22M37.1 6.0v6%22 fill=%22none%22 stroke=%22%2367697f%22 stroke-width=%221.3%22/%3E%3Cpath d=%22M40.4 3.5v11%22 fill=%22none%22 stroke=%22%2367697f%22 stroke-width=%221.3%22/%3E%3Cpath d=%22M43.7 7.0v4%22 fill=%22none%22 stroke=%22%2367697f%22 stroke-width=%221.3%22/%3E%3Cpath d=%22M47.0 5.5v7%22 fill=%22none%22 stroke=%22%2367697f%22 stroke-width=%221.3%22/%3E%3Cpath d=%22M50.3 7.5v3%22 fill=%22none%22 stroke=%22%2367697f%22 stroke-width=%221.3%22/%3E%3Cpath d=%22M53.6 7.5v3%22 fill=%22none%22 stroke=%22%2367697f%22 stroke-width=%221.3%22/%3E%3Cpath d=%22M56.9 7.5v3%22 fill=%22none%22 stroke=%22%2367697f%22 stroke-width=%221.3%22/%3E%3Cpath d=%22M60.2 3.5v11%22 fill=%22none%22 stroke=%22%2367697f%22 stroke-width=%221.3%22/%3E%3Cpath d=%22M63.5 6.0v6%22 fill=%22none%22 stroke=%22%2367697f%22 stroke-width=%221.3%22/%3E%3Cpath d=%22M66.8 2.5v13%22 fill=%22none%22 stroke=%22%2367697f%22 stroke-width=%221.3%22/%3E%3Cpath d=%22M70.1 6.5v5%22 fill=%22none%22 stroke=%22%2367697f%22 stroke-width=%221.3%22/%3E%3Cpath d=%22M73.4 6.0v6%22 fill=%22none%22 stroke=%22%2367697f%22 stroke-width=%221.3%22/%3E%3Cpath d=%22M76.7 2.0v14%22 fill=%22none%22 stroke=%22%2367697f%22 stroke-width=%221.3%22/%3E%3Cpath d=%22M80.0 6.5v5%22 fill=%22none%22 stroke=%22%2367697f%22 stroke-width=%221.3%22/%3E%3Cpath d=%22M83.3 7.5v3%22 fill=%22none%22 stroke=%22%2367697f%22 stroke-width=%221.3%22/%3E%3Cpath d=%22M86.6 7.0v4%22 fill=%22none%22 stroke=%22%2367697f%22 stroke-width=%221.3%22/%3E%3Cpath d=%22M89.9 7.5v3%22 fill=%22none%22 stroke=%22%2367697f%22 stroke-width=%221.3%22/%3E%3Cpath d=%22M93.2 8.0v2%22 fill=%22none%22 stroke=%22%2367697f%22 stroke-width=%221.3%22/%3E%3Cpath d=%22M96.5 8.0v2%22 fill=%22none%22 stroke=%22%2367697f%22 stroke-width=%221.3%22/%3E%3C/svg%3E");
    --halo-long: url("data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 578 116%22 preserveAspectRatio=%22none%22%3E%3Cdefs%3E%3ClinearGradient id=%22p%22 x1=%220%22 y1=%22.7%22 x2=%221%22 y2=%22.15%22%3E%3Cstop offset=%220%22 stop-color=%22%23eeedf3%22 stop-opacity=%221%22/%3E%3Cstop offset=%220.32%22 stop-color=%22%23f4f3f8%22 stop-opacity=%221%22/%3E%3Cstop offset=%220.7%22 stop-color=%22%23f6f5f9%22 stop-opacity=%221%22/%3E%3Cstop offset=%221%22 stop-color=%22%23eae9f1%22 stop-opacity=%221%22/%3E%3C/linearGradient%3E%3CradialGradient id=%22h%22 cx=%22.83%22 cy=%22-.2%22 r=%22.93%22%3E%3Cstop offset=%220%22 stop-color=%22%23fff%22 stop-opacity=%220.58%22/%3E%3Cstop offset=%220.55%22 stop-color=%22%23fff%22 stop-opacity=%220.2%22/%3E%3Cstop offset=%221%22 stop-color=%22%23fff%22 stop-opacity=%220%22/%3E%3C/radialGradient%3E%3ClinearGradient id=%22e%22 x2=%221%22 y2=%22.75%22%3E%3Cstop offset=%220%22 stop-color=%22%23cfccd8%22 stop-opacity=%220.9%22/%3E%3Cstop offset=%220.3%22 stop-color=%22%23e2e0e9%22 stop-opacity=%220.84%22/%3E%3Cstop offset=%220.55%22 stop-color=%22%23fff%22 stop-opacity=%221%22/%3E%3Cstop offset=%220.78%22 stop-color=%22%23d9d6e2%22 stop-opacity=%220.94%22/%3E%3Cstop offset=%221%22 stop-color=%22%23ddd8e2%22 stop-opacity=%221%22/%3E%3C/linearGradient%3E%3C/defs%3E%3Cpath d=%22M.8 49.88Q7 24 20 .8H577L577.5 101L563 115.2H1Z%22 fill=%22url%28%23p%29%22 stroke=%22url%28%23e%29%22 stroke-width=%221.25%22/%3E%3Cpath d=%22M.8 49.88Q7 24 20 .8H577L577.5 101L563 115.2H1Z%22 fill=%22url%28%23h%29%22 stroke=%22none%22 stroke-width=%221%22/%3E%3Cpath d=%22M.8 49.88Q7 24 20 .8%22 fill=%22none%22 stroke=%22%23dfc9ac%22 stroke-width=%220.8%22/%3E%3Cpath d=%22M563 115.2l14 -14%22 fill=%22none%22 stroke=%22%23d5b28a%22 stroke-width=%220.95%22/%3E%3Cpath d=%22M565 4h7l2 3v4M4 104v6l3 3h5%22 fill=%22none%22 stroke=%22%23d3cfdd%22 stroke-width=%221.25%22/%3E%3Cpath d=%22M22 2h421%22 fill=%22none%22 stroke=%22%23fff%22 stroke-width=%220.65%22/%3E%3C/svg%3E");
    --halo-plain: url("data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 217 74%22 preserveAspectRatio=%22none%22%3E%3Cdefs%3E%3ClinearGradient id=%22p%22 x1=%220%22 y1=%22.7%22 x2=%221%22 y2=%22.15%22%3E%3Cstop offset=%220%22 stop-color=%22%23eeedf3%22 stop-opacity=%221%22/%3E%3Cstop offset=%220.32%22 stop-color=%22%23f4f3f8%22 stop-opacity=%221%22/%3E%3Cstop offset=%220.7%22 stop-color=%22%23f6f5f9%22 stop-opacity=%221%22/%3E%3Cstop offset=%221%22 stop-color=%22%23eae9f1%22 stop-opacity=%221%22/%3E%3C/linearGradient%3E%3CradialGradient id=%22h%22 cx=%22.83%22 cy=%22-.2%22 r=%22.93%22%3E%3Cstop offset=%220%22 stop-color=%22%23fff%22 stop-opacity=%220.58%22/%3E%3Cstop offset=%220.55%22 stop-color=%22%23fff%22 stop-opacity=%220.2%22/%3E%3Cstop offset=%221%22 stop-color=%22%23fff%22 stop-opacity=%220%22/%3E%3C/radialGradient%3E%3ClinearGradient id=%22e%22 x2=%221%22 y2=%22.75%22%3E%3Cstop offset=%220%22 stop-color=%22%23cfccd8%22 stop-opacity=%220.9%22/%3E%3Cstop offset=%220.3%22 stop-color=%22%23e2e0e9%22 stop-opacity=%220.84%22/%3E%3Cstop offset=%220.55%22 stop-color=%22%23fff%22 stop-opacity=%221%22/%3E%3Cstop offset=%220.78%22 stop-color=%22%23d9d6e2%22 stop-opacity=%220.94%22/%3E%3Cstop offset=%221%22 stop-color=%22%23ddd8e2%22 stop-opacity=%221%22/%3E%3C/linearGradient%3E%3C/defs%3E%3Cpath d=%22M.8 31.82Q7 24 20 .8H216L216.5 59L202 73.2H1Z%22 fill=%22url%28%23p%29%22 stroke=%22url%28%23e%29%22 stroke-width=%221.25%22/%3E%3Cpath d=%22M.8 31.82Q7 24 20 .8H216L216.5 59L202 73.2H1Z%22 fill=%22url%28%23h%29%22 stroke=%22none%22 stroke-width=%221%22/%3E%3Cpath d=%22M.8 31.82Q7 24 20 .8%22 fill=%22none%22 stroke=%22%23dfc9ac%22 stroke-width=%220.8%22/%3E%3Cpath d=%22M202 73.2l14 -14%22 fill=%22none%22 stroke=%22%23d5b28a%22 stroke-width=%220.95%22/%3E%3Cpath d=%22M204 4h7l2 3v4M4 62v6l3 3h5%22 fill=%22none%22 stroke=%22%23d3cfdd%22 stroke-width=%221.25%22/%3E%3Cpath d=%22M22 2h158%22 fill=%22none%22 stroke=%22%23fff%22 stroke-width=%220.65%22/%3E%3C/svg%3E");
    --halo-voice: url("data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 440 74%22 preserveAspectRatio=%22none%22%3E%3Cdefs%3E%3ClinearGradient id=%22p%22 x1=%220%22 y1=%22.7%22 x2=%221%22 y2=%22.15%22%3E%3Cstop offset=%220%22 stop-color=%22%23eeedf3%22 stop-opacity=%221%22/%3E%3Cstop offset=%220.32%22 stop-color=%22%23f4f3f8%22 stop-opacity=%221%22/%3E%3Cstop offset=%220.7%22 stop-color=%22%23f6f5f9%22 stop-opacity=%221%22/%3E%3Cstop offset=%221%22 stop-color=%22%23eae9f1%22 stop-opacity=%221%22/%3E%3C/linearGradient%3E%3CradialGradient id=%22h%22 cx=%22.83%22 cy=%22-.2%22 r=%22.93%22%3E%3Cstop offset=%220%22 stop-color=%22%23fff%22 stop-opacity=%220.58%22/%3E%3Cstop offset=%220.55%22 stop-color=%22%23fff%22 stop-opacity=%220.2%22/%3E%3Cstop offset=%221%22 stop-color=%22%23fff%22 stop-opacity=%220%22/%3E%3C/radialGradient%3E%3ClinearGradient id=%22e%22 x2=%221%22 y2=%22.75%22%3E%3Cstop offset=%220%22 stop-color=%22%23cfccd8%22 stop-opacity=%220.9%22/%3E%3Cstop offset=%220.3%22 stop-color=%22%23e2e0e9%22 stop-opacity=%220.84%22/%3E%3Cstop offset=%220.55%22 stop-color=%22%23fff%22 stop-opacity=%221%22/%3E%3Cstop offset=%220.78%22 stop-color=%22%23d9d6e2%22 stop-opacity=%220.94%22/%3E%3Cstop offset=%221%22 stop-color=%22%23ddd8e2%22 stop-opacity=%221%22/%3E%3C/linearGradient%3E%3C/defs%3E%3Cpath d=%22M.8 14L14 .8H439L439.5 59L425 73.2H1Z%22 fill=%22url%28%23p%29%22 stroke=%22url%28%23e%29%22 stroke-width=%221.25%22/%3E%3Cpath d=%22M.8 14L14 .8H439L439.5 59L425 73.2H1Z%22 fill=%22url%28%23h%29%22 stroke=%22none%22 stroke-width=%221%22/%3E%3Cpath d=%22M.8 14L14 .8%22 fill=%22none%22 stroke=%22%23d4bb9e%22 stroke-width=%220.8%22/%3E%3Cpath d=%22M425 73.2l14 -14%22 fill=%22none%22 stroke=%22%23d5b28a%22 stroke-width=%220.95%22/%3E%3Cpath d=%22M427 4h7l2 3v4M4 62v6l3 3h5%22 fill=%22none%22 stroke=%22%23d3cfdd%22 stroke-width=%221.25%22/%3E%3Cpath d=%22M16 2h321%22 fill=%22none%22 stroke=%22%23fff%22 stroke-width=%220.65%22/%3E%3C/svg%3E");
    --halo-back: url("data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2020%2032%22%20aria-hidden%3D%22true%22%3E%3Cpath%20d%3D%22m17%201-7%2015%206%2014L2%2017l6-2Z%22%20fill%3D%22%23363b4b%22%2F%3E%3Cpath%20d%3D%22m11%2015-9%202%207%201z%22%20fill%3D%22%239297a8%22%2F%3E%3C%2Fsvg%3E");
    --halo-lightning: url("data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2020%2032%22%20aria-hidden%3D%22true%22%3E%3Cpath%20d%3D%22m19%201-4%209-4%204%204%202L2%2030l6-13-5-1%208-8Z%22%20fill%3D%22%23424653%22%2F%3E%3Cpath%20d%3D%22m11%208%203%202-6%207-5-1z%22%20fill%3D%22%23838496%22%2F%3E%3C%2Fsvg%3E");
    --halo-star: url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 40 40%27%3E%3Cpath fill=%27%23968fa4%27 d=%27M20 1Q22 17 39 20Q22 23 20 39Q17 23 1 20Q17 17 20 1Z%27/%3E%3C/svg%3E");
}
`,Gr={voiceBarBg:"#f4f3f8",voiceBarActiveBg:"#e7e6ef",voiceBarBtnColor:"#d8d6e3",voiceBarWaveColor:"#686c82",voiceBarTextColor:"#34394e"},qr={format:"sullyos-chat-decoration",version:1,name:"银晕",parts:{layout:{chatAvatarMode:"every_message",chatAvatarShape:"circle",chatAvatarSize:"small",chatAvatarVisibility:"both",chatAvatarPlacement:"beside",chatAvatarAlign:"top",chatAvatarOffsetY:8,chatSnapToEdge:!1,chatBubbleIndent:0,chatBubbleFontSize:0,chatBubbleLineHeight:0,chatBubbleStyle:"flat",chatMessageSpacing:"default",chatShowTimestamp:"always",chatTimestampPosition:"below_avatar",chatHeaderStyle:"default",chatChromeStyle:"soft",chatHeaderAlign:"left",chatHeaderDensity:"compact",chatHideHeaderBuffs:!1,chatStatusStyle:"dot",chatInputStyle:"rounded",chatSendButtonStyle:"circle",chatModuleAlign:"center"},bubbles:{id:"silver-halo",name:"银晕",type:"custom",ai:{...Gr,textColor:"#202536",backgroundColor:"#f4f3f8",borderRadius:0,opacity:1,tailMode:"none"},user:{...Gr,textColor:"#f8f7fb",backgroundColor:"#4a4e60",borderRadius:0,opacity:1,tailMode:"none"}},background:{image:null,style:"plain"},psyche:{styleId:"minimal"},css:Wn}},$r=[{id:"builtin-acid-orbit",name:"星轨 · 深空",read:()=>Mt(structuredClone(Fn))},{id:"builtin-acid-orbit-lavender",name:"星轨 · 雾紫",read:()=>Mt(structuredClone($n))},{id:"builtin-silver-halo",name:qr.name,read:()=>Mt(structuredClone(qr))}],Wr=[["collection","你的聊天装扮，都在这里","这里展示你制作和导入的白框、气泡、头像框、聊天背景、心象与提示音。按分类挑选，点开就能预览。","下一步"],["mine","看看当前角色穿了什么","点右上角「我的」，进入这个角色的搭配。",""],["outfit","这是当前聊天角色的搭配","搭配栏里可以自由组合已收藏的作品。「保存当前搭配」只存入搭配栏，不会混进外面的作品预设。这里的预览使用示例聊天。","知道了"],["outfit-back","回到你的作品收藏","点左上角「返回」，再认识一下导入和分享。",""],["import","把喜欢的装扮带回来","点击「导入装扮」。分享码、CSS、文件和分享图片，都从同一个入口导入。",""],["import-page","一种入口，多种导入方式","分享码会自动识别类型；旧 CSS 没有署名时，先确认自制或外部导入。文件与相册也可以分别选择。","看看分享"],["share","把自己的创作分享出去","点击「分享装扮」，进入统一的作者页面。",""],sr()?["share-page","文件、图片，或一枚分享码","文件分享和图片分享可直接导出。码分享需要投稿审核，通过后获得专属码；所有分类的作品和提交都在同一个作者页面。","完成引导"]:["share-page","文件，或一张分享图片","文件分享和图片分享可直接导出，对方从「导入装扮」带回去。","完成引导"]];function Vn({step:e,onNext:n,onSkip:i}){const s=Wr[e],[g,h]=o.useState(()=>!!document.querySelector("dialog[open]"));o.useEffect(()=>{const f=()=>h(!!document.querySelector("dialog[open]")),y=new MutationObserver(f);return y.observe(document.body,{subtree:!0,childList:!0,attributes:!0,attributeFilter:["open"]}),f(),()=>y.disconnect()},[]);const[S,_]=o.useState(null);return o.useEffect(()=>{var A;if(_(null),!s||g)return;const f=document.querySelector(`[data-dress-guide="${s[0]}"]`);if(!f)return;(A=f.scrollIntoView)==null||A.call(f,{block:"nearest",inline:"nearest"});const y=()=>{const j=f.getBoundingClientRect();_({left:j.left,top:j.top,width:j.width,height:j.height})},k=new ResizeObserver(y);return k.observe(f),y(),window.addEventListener("resize",y),document.addEventListener("scroll",y,!0),()=>{k.disconnect(),window.removeEventListener("resize",y),document.removeEventListener("scroll",y,!0)}},[e,s,g]),!s||g?null:Qa.createPortal(t.jsxs("div",{className:"dress-guide-layer",children:[S&&t.jsx("div",{"aria-hidden":"true",className:"dress-guide-focus",style:S}),t.jsxs("section",{role:"region","aria-label":"聊天装扮使用引导","aria-live":"polite",className:"dress-guide-note",children:[t.jsxs("header",{children:[t.jsxs("small",{children:["认识聊天装扮 · ",e+1,"/",Wr.length]}),t.jsx("button",{onClick:i,children:"跳过引导"})]}),t.jsx("h3",{children:s[1]}),t.jsx("p",{children:s[2]}),s[3]?t.jsxs("button",{className:"dress-guide-next",onClick:n,children:[s[3]," →"]}):t.jsx("small",{className:"dress-guide-wait",children:"轻点高亮的按钮，继续体验"})]})]}),document.body)}const bo="sullyos_chat_wardrobe_guide_v2_done";let tr=!1;function Un(){try{return!tr&&!localStorage.getItem(bo)}catch{return!tr}}function Qn(){tr=!0;try{localStorage.setItem(bo,"1")}catch{}}function Zn({codePanel:e,busy:n,onFile:i,onCss:s,onCssBatch:g,initialCss:h,initialCategory:S="whitebox"}){var I;const[_,f]=o.useState(h?"css":"code"),y=o.useRef(null),k=o.useRef(null),[A,j]=o.useState(S),[m,p]=o.useState((h==null?void 0:h.text)||""),[l,c]=o.useState((h==null?void 0:h.name)||"导入的"+(((I=je.find(([O])=>O===S))==null?void 0:I[1])||"装扮")),[b,M]=o.useState(""),[J,G]=o.useState(""),[lt,D]=o.useState(""),[R,E]=o.useState(!1),[N,Y]=o.useState(null),q=o.useMemo(()=>{try{return co(m)}catch{return null}},[m]);Ia(()=>n||R?!0:N?(Y(null),!0):!1,35);const et=o.useMemo(()=>{if(!m.trim())return null;try{return Ie(m,l,A)}catch{return null}},[m,l,A]),X=()=>{var $,x;const O=Ie((($=q==null?void 0:q[0])==null?void 0:$.code)||m,((x=q==null?void 0:q[0])==null?void 0:x.name)||l.trim()||"导入的装扮",A);if(!O.origin&&!b)throw Error("请选择这份 CSS 是自制还是外部导入");return{...O,origin:O.origin||{kind:b,credit:J.trim()||void 0}}},F=O=>{var x;const $=(x=O.target.files)==null?void 0:x[0];O.target.value="",$&&i($)};return t.jsxs("section",{className:"beauty-import-hub",children:[t.jsx("nav",{"aria-label":"导入方式",children:[["code","用码领取"],["css","直接 CSS"],["file","文件 / 图片"]].map(([O,$])=>t.jsx("button",{disabled:n||R,"aria-pressed":_===O,onClick:()=>f(O),children:$},O))}),_==="code"&&e,_==="file"&&t.jsxs("div",{className:"beauty-import-files",children:[t.jsx("h3",{children:"把装扮带进来"}),t.jsx("p",{children:"选择预设原文件，或带有装扮信息的分享原图。普通图片会作为聊天背景导入。"}),t.jsx("input",{hidden:!0,ref:y,type:"file",accept:"*/*","aria-label":"装扮文件",onChange:F}),t.jsx("input",{hidden:!0,ref:k,type:"file",accept:"image/*","aria-label":"装扮相册图片",onChange:F}),t.jsxs("button",{disabled:n,onClick:()=>{var O;return(O=y.current)==null?void 0:O.click()},children:["从文件选择 ",t.jsx("span",{children:"JSON / ZIP / CSS / TXT"})]}),t.jsxs("button",{disabled:n,onClick:()=>{var O;return(O=k.current)==null?void 0:O.click()},children:["从相册选择 ",t.jsx("span",{children:"分享原图 / 聊天背景"})]})]}),_==="css"&&t.jsxs("div",{className:"beauty-import-css",children:[q&&t.jsxs("p",{role:"status",children:["识别到旧版白框合集，共 ",q.length," 份。确认来源后一起导入，预览展示第一份。"]}),!q&&t.jsxs("label",{children:["装扮名称",t.jsx("input",{value:l,maxLength:60,onChange:O=>{c(O.target.value),Y(null)}})]}),t.jsxs("label",{children:["粘贴 CSS / 旧版白框码",t.jsx("textarea",{"aria-label":"待导入 CSS",spellCheck:!1,value:m,onChange:O=>{p(O.target.value),M(""),Y(null),D("")},placeholder:"粘贴作者分享的完整 CSS，保留开头署名"})]}),et!=null&&et.origin?t.jsxs("div",{className:"beauty-import-credit",children:["署名：",et.origin.credit,t.jsxs("p",{children:[et.origin.allowRemix===!1?"禁止二改":et.origin.allowRemix===!0?"允许二改":"未注明二改规则"," · ",et.origin.allowRedistribute===!1?"禁止二次传播":et.origin.allowRedistribute===!0?"允许二次传播":"未注明传播规则"]})]}):t.jsxs("fieldset",{children:[t.jsx("legend",{children:"未识别到作者署名，请确认来源"}),!q&&t.jsxs("label",{children:["CSS 类型",t.jsx("select",{"aria-label":"CSS 类型",value:A,onChange:O=>{j(O.target.value),Y(null)},children:je.filter(([O])=>O!=="sound").map(([O,$])=>t.jsx("option",{value:O,children:$},O))})]}),t.jsxs("label",{children:[t.jsx("input",{type:"radio",name:"css-origin",checked:b==="self",onChange:()=>M("self")}),"这是我自制的"]}),t.jsxs("label",{children:[t.jsx("input",{type:"radio",name:"css-origin",checked:b==="imported",onChange:()=>M("imported")}),"外部导入"]}),t.jsxs("label",{children:["作者署名（选填）",t.jsx("input",{value:J,maxLength:60,onChange:O=>G(O.target.value)})]})]}),lt&&t.jsx("p",{role:"alert",children:lt}),t.jsxs("div",{className:"beauty-import-actions",children:[t.jsx("button",{disabled:n||R||!m.trim(),onClick:()=>{try{Y(X().preset),D("")}catch(O){D(O.message)}},children:"查看预览"}),t.jsx("button",{disabled:n||R||!m.trim(),onClick:async()=>{if(!R){E(!0),D("");try{if(q){if(!g)throw Error("请从统一导入入口导入合集");const O=q.map($=>{const x=Ie($.code,$.name);if(!x.origin&&!b)throw Error("请选择这份 CSS 是自制还是外部导入");return{preset:x.preset,origin:x.origin||{kind:b,credit:J.trim()||void 0}}});await g(O)}else{const O=X();await s(O.preset,O.origin)}p(""),Y(null)}catch(O){D(O.message)}finally{E(!1)}}},children:R?"导入中…":"保存到装扮库"})]}),N&&t.jsx(Aa,{data:N})]})]})}const Kn=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 360" preserveAspectRatio="none">
  <defs>
    <linearGradient id="evening" x2=".85" y2="1" gradientUnits="objectBoundingBox">
      <stop stop-color="#a2a8cb"/><stop offset=".29" stop-color="#d3d4e8"/><stop offset=".67" stop-color="#f2eef7"/><stop offset="1" stop-color="#ced0e4"/>
    </linearGradient>
    <radialGradient id="mist"><stop stop-color="#fffafa" stop-opacity=".88"/><stop offset="1" stop-color="#fbf7ff" stop-opacity="0"/></radialGradient>
    <radialGradient id="halo"><stop stop-color="#fff4cd" stop-opacity=".7"/><stop offset="1" stop-color="#fff4cd" stop-opacity="0"/></radialGradient>
    <linearGradient id="fan" x2="1" y2=".35"><stop stop-color="#666880"/><stop offset=".6" stop-color="#9292a9"/><stop offset="1" stop-color="#c7c3d7"/></linearGradient>
    <g id="leaf"><path d="M0 0Q-9-7-10-14Q-11-18-7-17Q-4-21-1-17Q2-21 4-18Q9-19 9-14Q8-7 0 0Z" fill="url(#fan)"/><path d="M0 0-6-14M0 0 3-15M0 0-1-15" stroke="#eeeaf4" stroke-width=".45" opacity=".66"/></g>
    <path id="star" d="M0-4Q.5-.5 3 0Q.5.4 0 4Q-.5.4-3 0Q-.5-.5 0-4Z" fill="#fff8e5"/>
  </defs>
  <path fill="url(#evening)" d="M0 0h360v360H0z"/>
  <ellipse cx="200" cy="181" rx="183" ry="146" fill="url(#mist)"/>
  <ellipse cx="300" cy="69" rx="83" ry="19" fill="url(#mist)" transform="rotate(-12 300 69)"/>
  <ellipse cx="82" cy="30" rx="32" ry="31" fill="url(#halo)"/>
  <path d="M84 10a20 20 0 1 0 19 31A21 21 0 0 1 84 10Z" fill="#fff7df"/>
  <g fill="none" stroke-width=".55"><path d="M-8 128C92 119 60 20 201-3M-15 67Q47 42 78-9" stroke="#fff0ca"/><path d="M100 210C43 98 126-30 278 9S325 211 227 221" stroke="#fff" opacity=".48"/><path d="M-3 319c70-7 111 37 199 42M1 353c76-64 170 38 287-3s48-57 83-72" stroke="#ffefd0"/></g>
  <g fill="#fff7e4"><circle cx="49" cy="40" r=".8"/><circle cx="59" cy="13" r=".75"/><circle cx="104" cy="20" r=".6"/><circle cx="115" cy="36" r="1"/><circle cx="124" cy="16" r=".7"/><circle cx="56" cy="84" r=".7"/><circle cx="72" cy="67" r=".9"/><circle cx="122" cy="61" r=".7"/><circle cx="285" cy="52" r=".7"/><circle cx="320" cy="67" r="1"/><circle cx="316" cy="110" r=".7"/><circle cx="303" cy="83" r=".75"/><circle cx="247" cy="32" r=".65"/><circle cx="80" cy="334" r=".9"/></g>
  <use href="#star" x="116" y="14"/><use href="#star" x="73" y="84"/><use href="#star" x="275" y="40"/><use href="#star" transform="translate(58 323) scale(.6)"/>
  <g opacity=".64"><path d="M362 330q-27 13-72 29m56-23q-9-5-12-18m-10 24q-18 1-27-8m52 1q2-12 8-19m-36 29q-3 9-12 15" fill="none" stroke="#797992" stroke-width="1.65"/>
  <use href="#leaf" transform="translate(334 319) rotate(-19)"/><use href="#leaf" transform="translate(299 335) rotate(-64) scale(.82)"/><use href="#leaf" transform="translate(353 317) rotate(21) scale(1.15)"/><use href="#leaf" transform="translate(312 353) rotate(-112) scale(.73)"/></g>
</svg>
`,Jn=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 360" preserveAspectRatio="none">
  <defs>
    <linearGradient id="sky" x2=".65" y2="1"><stop stop-color="#8eafa4"/><stop offset=".32" stop-color="#c5d9d3"/><stop offset=".65" stop-color="#edf3ef"/><stop offset="1" stop-color="#b5cfca"/></linearGradient>
    <radialGradient id="fog"><stop stop-color="#f9f9ef"/><stop offset="1" stop-color="#f4f8f3" stop-opacity="0"/></radialGradient>
    <linearGradient id="green" x2="1" y2=".65"><stop stop-color="#415c50"/><stop offset=".49" stop-color="#749581"/><stop offset=".52" stop-color="#9bae8c"/><stop offset="1" stop-color="#c0ca99"/></linearGradient>
    <linearGradient id="drop" x2=".65" y2="1"><stop stop-color="#91afa5" stop-opacity=".15"/><stop offset=".58" stop-color="#94b7ad" stop-opacity=".65"/><stop offset="1" stop-color="#fbfff6"/></linearGradient>
    <g id="leaf"><path d="M0 0Q-8-12 2-26Q7-31 10-35Q13-22 7-9Q4-3 0 0Z" fill="url(#green)"/><path d="M0 0Q4-14 10-34" fill="none" stroke="#d1d6ab" stroke-width=".5"/></g>
    <g id="bead"><path d="M0-8Q-.4-4-2 .2C-4 5 4 5 2 0Q.7-3 0-8Z" fill="url(#drop)" stroke="#e2f4eb" stroke-width=".45"/><circle cx=".7" cy="1.6" r=".8" fill="white"/></g>
  </defs>
  <path fill="url(#sky)" d="M0 0h360v360H0z"/><ellipse cx="196" cy="175" rx="145" ry="146" fill="url(#fog)"/>
  <g fill="none" stroke-linecap="round"><path d="M22-8q40 20 109 1M43 0q9 19 11 49M64 7q21 10 31 33M89 5q14 1 32 15" stroke="#596e5a" stroke-width="2.4"/><path d="M51 28 37 48m15-16 17 13M83 24l-5 22M85 24l21 6M111 14l8 11" stroke="#657d66" stroke-width="1.3"/></g>
  <g><use href="#leaf" transform="translate(48 20) rotate(201) scale(.86)"/><use href="#leaf" transform="translate(53 33) rotate(142) scale(.8)"/><use href="#leaf" transform="translate(55 46) rotate(176) scale(.7)"/><use href="#leaf" transform="translate(61 3) rotate(112) scale(.92)"/><use href="#leaf" transform="translate(79 16) rotate(132) scale(.9)"/><use href="#leaf" transform="translate(80 24) rotate(188) scale(.7)"/><use href="#leaf" transform="translate(91 30) rotate(142) scale(.71)"/><use href="#leaf" transform="translate(102 11) rotate(96) scale(.93)"/><use href="#leaf" transform="translate(115 16) rotate(128) scale(.55)"/></g>
  <g fill="none" stroke="#e8f5eb" opacity=".64" stroke-width=".7"><path d="M216 0v23m1 5v5m22-35v56m12-48v12m19-21v81m15-77v36m19-39v104m9-96v42m22-53v73m14-61v20"/></g>
  <use href="#bead" x="304" y="102"/><use href="#bead" x="270" y="82"/><use href="#bead" x="239" y="57"/><use href="#bead" x="335" y="73"/><use href="#bead" x="54" y="74"/><use href="#bead" x="91" y="59"/><use href="#bead" transform="translate(130 33) scale(.75)"/>
  <g fill="none" stroke="#f8fbec" stroke-width=".75" opacity=".85"><ellipse cx="276" cy="344" rx="15" ry="2.1"/><ellipse cx="276" cy="345" rx="35" ry="4.9"/><ellipse cx="276" cy="347" rx="60" ry="8.1"/><ellipse cx="276" cy="350" rx="81" ry="10.8"/><ellipse cx="186" cy="329" rx="17" ry="2"/><ellipse cx="186" cy="330" rx="27" ry="3.6"/><ellipse cx="338" cy="330" rx="12" ry="1.8"/></g>
  <path d="M0 351q47-31 115-6t127 9" fill="none" stroke="#fcf5d7" stroke-width=".9"/><use href="#bead" x="276" y="340"/><use href="#bead" transform="translate(281 321) scale(.6)"/>
</svg>
`,Yn=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 360" preserveAspectRatio="none">
  <defs>
    <linearGradient id="page" x2=".77" y2="1"><stop stop-color="#ebd8cd"/><stop offset=".35" stop-color="#f9efea"/><stop offset=".71" stop-color="#fff8ed"/><stop offset="1" stop-color="#f1deca"/></linearGradient>
    <linearGradient id="petal" x2=".7" y2="1"><stop stop-color="#fff7dc"/><stop offset=".7" stop-color="#eccca1"/><stop offset="1" stop-color="#ca9a75"/></linearGradient>
    <linearGradient id="flap" x2=".6" y2="1"><stop stop-color="#fdf3dc"/><stop offset=".68" stop-color="#f0d9ce"/><stop offset="1" stop-color="#d6b5a7"/></linearGradient>
    <radialGradient id="wax" cx=".35" cy=".27" r=".9"><stop stop-color="#d6a98c"/><stop offset=".5" stop-color="#bb8667"/><stop offset=".8" stop-color="#9c674c"/><stop offset="1" stop-color="#d6ae84"/></radialGradient>
    <pattern id="grid" width="9" height="9" patternUnits="userSpaceOnUse"><path d="M9 0H0v9" fill="none" stroke="#bf9e70" opacity=".38" stroke-width=".6"/></pattern>
    <g id="bloom"><g id="one"><path d="M0 0Q-5-2-4-6Q-2-8 0-6Q3-8 4-5Q4-2 0 0Z" fill="url(#petal)" stroke="#edc89e" stroke-width=".3"/></g><use href="#one" transform="rotate(72)"/><use href="#one" transform="rotate(144)"/><use href="#one" transform="rotate(216)"/><use href="#one" transform="rotate(288)"/><circle r="1.4" fill="#b68751"/></g>
    <g id="branch"><g fill="none" stroke="#aa7854" stroke-linecap="round"><path d="M368-5Q326 28 273 30" stroke-width="2.2"/><path d="M335 15q-3 14-16 26m-14-15q-7-4-15-4m31-1q-5-10-13-13m43-2q-5 17-2 23" stroke-width="1.2"/></g><g fill="#cfa970"><path d="M285 29q-13-3-18 3 12 5 18-3m39-14q2-11 10-13-2 9-10 13m-8 24q-9 0-16 8 13 0 16-8"/></g><use href="#bloom" x="332" y="17"/><use href="#bloom" x="307" y="26"/><use href="#bloom" transform="translate(293 22) scale(.68)"/><use href="#bloom" transform="translate(319 38) rotate(26) scale(.77)"/><use href="#bloom" transform="translate(348 26) scale(.61)"/></g>
    <filter id="soft"><feGaussianBlur stdDeviation="1.7"/></filter>
  </defs>
  <path fill="url(#page)" d="M0 0h360v360H0z"/>
  <g fill="none" stroke="#fff9de"><path d="M1 163C65 77 31 2 112-12M-8 65Q40 41 52-10" stroke-width=".75"/><path d="M3 304q71 28 144 53" stroke-width=".5"/></g>
  <use href="#branch" transform="translate(17 15) rotate(5 340 0)" opacity=".18" filter="url(#soft)"/><use href="#branch"/>
  <g transform="rotate(10 30 350)"><path d="M-5 322H105v48H-5z" fill="#f8edda" stroke="#cdb898" stroke-width=".75"/><path d="M-5 326H101v40H-5z" fill="url(#grid)"/></g>
  <g transform="rotate(-12 293 347)"><rect x="206" y="310" width="161" height="75" rx="1.6" fill="#f9edde" stroke="#caa88e" stroke-width=".8"/><path d="m207 311 73 48 86-47" fill="url(#flap)" stroke="#c2a08a" stroke-width=".9"/><path d="m209 380 52-34m51 0 53 34" fill="none" stroke="#d0b59f" stroke-width=".8"/><path d="m205 342 164 2" stroke="#b5895d" stroke-width="1.8"/><path d="m205 341 164 2" stroke="#f8d397" stroke-width=".72"/>
  <g transform="translate(283 345)"><path d="M-12-3Q-12-12-5-12Q1-16 7-11Q13-10 13-3Q16 4 9 10Q4 16-3 12Q-13 13-13 5Z" fill="url(#wax)" stroke="#ae795d" stroke-width="1"/><circle r="9.3" fill="none" stroke="#e6bd97" stroke-width=".8"/><g fill="none" stroke="#f0caa8" stroke-width=".8"><path id="pet" d="M0 0C-6-2-3-9 0-5Q3-8 3-5Q3-2 0 0Z"/><use href="#pet" transform="rotate(72)"/><use href="#pet" transform="rotate(144)"/><use href="#pet" transform="rotate(216)"/><use href="#pet" transform="rotate(288)"/></g></g></g>
</svg>
`;function He(e){return`.chat-profile-sky { background: url("data:image/svg+xml;base64,${btoa(Array.from(new TextEncoder().encode(e.trim()),i=>String.fromCharCode(i)).join(""))}") center / 100% 100% no-repeat var(--paper); }
.chat-profile-sky i, .chat-profile-sky::before, .chat-profile-sky::after { display: none; }
.chat-profile-dialog:not([data-section="当前"]) .chat-profile-sky { opacity: .62; }`}const Xn=[{id:"silver",name:"月影银笺",customCss:`.chat-profile-dialog { --paper:#f2f0f8; --wash:#d4d3e2; --ink:#34334b; --muted:#55566c; --gold:#ccb68c; --tab-ink:#454559; }
${He(Kn)}`},{id:"tea",name:"雨后青瓷",customCss:`.chat-profile-dialog { --paper:#eef4ed; --wash:#c5d8cd; --ink:#283e3b; --muted:#415c56; --gold:#cfbf8b; --tab-ink:#36534d; }
${He(Jn)}`},{id:"linen",name:"杏茶手札",customCss:`.chat-profile-dialog { --paper:#fff6e9; --wash:#ead7c3; --ink:#4b3b34; --muted:#705a4c; --gold:#cba57e; --tab-ink:#745843; }
.chat-profile-identity { display:grid; grid-template-columns:52px minmax(0,1fr); align-content:center; align-items:center; gap:4px 14px; text-align:left; }
.chat-profile-identity .chat-profile-portrait { grid-row:span 2; width:48px; margin:0; border-radius:7px; }
.chat-profile-identity h2 { margin:0; align-self:end; }
.chat-profile-identity .chat-profile-remark { margin:0; align-self:start; }
.chat-profile-identity .chat-profile-divider { grid-column:1/-1; margin-top:15px; }
${He(Yn)}`}],t2=[{id:"echo",name:"心象",sub:"暗紫 × 暖金，二次元卡牌"},{id:"whisper",name:"心声",sub:"羊皮纸暖色，私密日记"},{id:"minimal",name:"极简",sub:"纯白单色，OOC 调试视图"},{id:"ink",name:"墨迹",sub:"宣纸朱印，水墨卷轴"},{id:"neon",name:"脑域",sub:"赛博青光，神经接驳"},{id:"terminal",name:"内核",sub:"黑底绿字，终端日志"},{id:"stellar",name:"星语",sub:"深空夜蓝，缀星独白"},{id:"tama",name:"心宠",sub:"拓麻歌子，液晶点阵屏"},{id:"pixel",name:"像素",sub:"JRPG 对话框，硬影粗框"},{id:"muji",name:"素净",sub:"性冷淡暖灰，大片留白"},{id:"ins",name:"ins",sub:"白卡软影，feed 碎碎念"},{id:"custom",name:"自定",sub:"三色调教，配你自己的味"}];function a2(e,n,i,s,g){var y;const h={};let S;if(e==="background"){const k=i.chatWhiteboxBackground&&i.chatWhiteboxBackground.image===i.chatBackground;return{character:qo(n,"character",k?void 0:"",g),bubble:S}}const _=te([ir(i,n).chatChromeCustomCss,n.chromeCustomCss].filter(Boolean).join(`
`));if(e==="avatar"){h.chatSound=we(n.chromeCustomCss,n.chatSound,i.chatChromeCustomCss,i.chatSound)||{src:"none"},h.chatSoundBound=!1,S=structuredClone(s),S.id="decoration-reset-"+crypto.randomUUID(),S.name+="（无头像框）",S.type="custom";for(const k of["user","ai"])delete S[k].avatarDecoration,delete S[k].avatarDecorationX,delete S[k].avatarDecorationY,delete S[k].avatarDecorationScale,delete S[k].avatarDecorationRotate;h.bubbleStyle=S.id,h.chromeCustomCss=We(_,"avatar",""),h.chatDecorationCssIsolated=!0}else e==="bubbles"?h.bubbleStyle="default":e==="sound"?(h.chromeCustomCss=te(n.chromeCustomCss||""),h.chatSound={src:"none"},h.chatSoundBound=!1):e==="profile"?h.chatProfileAppearance={customCss:""}:e==="psyche"?(h.thinkingChainStyle="echo",h.thinkingChainCustomCss="",h.thinkingChainCustomColors=void 0):e==="whitebox"&&(h.chatWhiteboxBackground=null,h.chromeCustomCss="",h.chatDecorationCssIsolated=!0,h.chatAppearance={...Xa,chatBackgroundStyle:(y=n.chatAppearance)==null?void 0:y.chatBackgroundStyle},h.chatFineTune={enabled:!0},h.chatSound=we(n.chromeCustomCss,n.chatSound,i.chatChromeCustomCss,i.chatSound)||{src:"none"},h.chatSoundBound=!1);const f=e==="avatar"?["avatar:user","avatar:ai"]:["bubbles","profile","psyche"].includes(e)?[e]:[];return{character:$o(n,h,"character",f,""),bubble:S}}const ar=e=>Array.isArray(e)?e.map(ar):e&&typeof e=="object"?Object.fromEntries(Object.keys(e).sort().map(n=>[n,ar(e[n])])):e,Vr=e=>JSON.stringify(ar(e)),Ur=e=>JSON.stringify(Uo(e));async function e2(e,n,i,s,g,h,S,_="apply"){const f=Mt(e),y=[],k=new Map,A=[],j=new Map,m=new Map,p=new Map,l=new Map,c=new Map,b=E=>(c.has(E)||c.set(E,S(E)),c.get(E)),M=E=>(p.has(E.id)||p.set(E.id,Ue(E).then(N=>N.parts.bubbles)),p.get(E.id)),J=Vr(h),G=!f.parts.css&&!f.parts.layout,lt=Ua(n.includes("css")&&f.parts.css||""),D=n.includes("css")&&Ce(f)?ce(f.parts.css||""):null,R=["user","ai"].filter(E=>lt.has(E==="ai"?"avatar:ai":"avatar:user")||!!(D!=null&&D.shared||D!=null&&D[E]));for(const E of i){const N=await Wo(f,n,"character",E,s,_,!1),Y=g.find(F=>F.id===(E.bubbleStyle||s.chatDefaultBubbleStyle)),q=N.character.bubbleStyle==="default",et=q&&Y&&["user","ai"].some(F=>!R.includes(F)&&Y[F].avatarDecoration),X=n.includes("bubbles")&&f.parts.bubbles||(et?Ut.default:void 0);if(X){let F=structuredClone(X);const I=["user","ai"].filter(x=>!!F[x].avatarDecoration);if(Y&&["user","ai"].some(x=>!F[x].avatarDecoration&&Y[x].avatarDecoration)&&(F=Ve(F,Y,R),l.has(Y.id)||l.set(Y.id,Ue(F).then(x=>x.parts.bubbles)),F=await l.get(Y.id)),G&&I.length>0){const x=[ir(s,E).chatChromeCustomCss,E.chromeCustomCss].filter(Boolean).join(`
`),H=ce(x),nt=Ua(x);if(I.some(ot=>nt.has(ot==="ai"?"avatar:ai":"avatar:user")||!!(H.shared||H[ot]))){let ot=Wa(te(x),["bubbles",...I.map(ct=>ct==="user"?"avatar:user":"avatar:ai")]);for(const ct of I)ot=Qe(ot,ct,"");N.character.chromeCustomCss=ot,N.character.chatDecorationCssIsolated=!0,N.character.chatSound=we(E.chromeCustomCss,E.chatSound,s.chatChromeCustomCss,s.chatSound)||{src:"none"},N.character.chatSoundBound=!1}}const O=Ur(F);let $=j.get(O);if(!$){for(const x of g)if(x.name===F.name)try{if(Ur(await M(x))!==O||Vr(await b(x.id))!==J)continue;$=x;break}catch{}$||($={...F,id:"decoration-"+crypto.randomUUID(),type:"custom"},_==="apply"&&($=await wr($)),y.push($),k.set($.id,h)),j.set(O,$)}N.character.bubbleStyle=$.id}else if(!n.includes("bubbles")&&!q&&Y&&R.some(F=>!!Y[F].avatarDecoration)){const F=`${Y.id}:${R.join(",")}`;let I=m.get(F);if(!I){const O=structuredClone(Y);for(const $ of R)for(const x of Vo)delete O[$][x];I={...O,id:"decoration-"+crypto.randomUUID(),type:"custom"},_==="apply"&&(I=await wr(I)),m.set(F,I),y.push(I),k.set(I.id,Fa(await b(Y.id)))}N.character.bubbleStyle=I.id}A.push({character:E,changes:N})}return{prepared:A,bubbles:y,bubbleOrigins:k}}function r2({label:e,confirm:n,children:i,disabled:s,onConfirm:g}){const[h,S]=o.useState(!1),[_,f]=o.useState(!1),[y,k]=o.useState(""),A=o.useRef(!1),j=()=>{A.current||S(!1)};Ia(()=>(j(),!0),65,h);const m=async()=>{if(!A.current){A.current=!0,f(!0),k("");try{await g(),S(!1)}catch(p){k(p instanceof Error?p.message:"操作失败，请重试")}finally{A.current=!1,f(!1)}}};return h?t.jsxs("div",{className:"wardrobe-inline-confirm",role:"group","aria-label":n,children:[t.jsx("p",{children:i}),y&&t.jsx("p",{role:"alert",children:y}),t.jsx("button",{type:"button",disabled:_,onClick:j,children:"取消"}),t.jsx("button",{type:"button",className:"is-danger",disabled:_||s,onClick:m,children:_?"处理中…":n})]}):t.jsx("button",{type:"button",className:"is-danger",disabled:s,onClick:()=>{k(""),S(!0)},children:e})}function o2({token:e}){const[n,i]=o.useState({offset:0}),[s,g]=o.useState(null),[h,S]=o.useState(!0),[_,f]=o.useState("");return o.useEffect(()=>{let y=!0;return S(!0),f(""),na(`/repo-inbox?offset=${n.offset}`,{token:e}).then(k=>{y&&(g(k),Xe("success"))}).catch(k=>{y&&(g(null),f(k instanceof Error?k.message:"收件箱拉取失败，请重试"),Xe("failure"))}).finally(()=>{y&&S(!1)}),()=>{y=!1}},[e,n]),t.jsxs("section",{"aria-label":"作者收件箱","aria-busy":h,children:[t.jsxs("div",{className:"beauty-share-actions",children:[t.jsx("button",{disabled:h,onClick:()=>i({offset:0}),children:h?"正在拉取…":"刷新收件箱"}),s&&t.jsxs("span",{className:"beauty-list-count",children:["共 ",s.total," 份 Repo"]})]}),_&&t.jsx("p",{role:"alert",className:"beauty-share-error",children:_}),(s==null?void 0:s.total)===0&&t.jsx("p",{className:"beauty-empty",children:"还没有收到 Repo。读者给你作品的小纸条会在管理员审核通过后出现在这里。"}),s==null?void 0:s.repos.map(y=>t.jsxs("article",{className:"beauty-inbox-letter",children:[t.jsx("strong",{children:y.workName}),t.jsx("p",{className:"beauty-share-message",children:y.message}),t.jsxs("footer",{children:[y.signature," · ",new Date(y.writtenAt).toLocaleString()]})]},y.id)),s&&s.total>s.pageSize&&t.jsxs("div",{className:"beauty-pagination","aria-label":"收件箱分页",children:[t.jsx("button",{disabled:h||!s.offset,onClick:()=>i({offset:Math.max(0,s.offset-s.pageSize)}),children:"上一页"}),t.jsxs("span",{children:["第 ",Math.floor(s.offset/s.pageSize)+1," / ",Math.ceil(s.total/s.pageSize)," 页"]}),t.jsx("button",{disabled:h||s.nextOffset===null,onClick:()=>{s.nextOffset!==null&&i({offset:s.nextOffset})},children:"下一页"})]})]})}const mo=(e,n)=>"beauty_binding_"+e+"_"+n;function er(e){return Array.isArray(e)?e.map(er):e&&typeof e=="object"?Object.fromEntries(Object.keys(e).sort().filter(n=>e[n]!==void 0).map(n=>[n,er(e[n])])):e}async function Ge(e,n){const i=ie(e,n),{exportedAt:s,createdAt:g,id:h,...S}=i,_=new TextEncoder().encode(JSON.stringify(er(S)));return[...new Uint8Array(await crypto.subtle.digest("SHA-256",_))].map(f=>f.toString(16).padStart(2,"0")).join("")}async function xo(e,n){const i=await Nt.getAsset(mo(e,n));return i?JSON.parse(i):null}async function rr(e,n,i){await Nt.saveAsset(mo(e,n),JSON.stringify(i))}function go({sources:e,source:n,file:i,kind:s,onSource:g,onFile:h,allowFile:S=!0,onPreview:_}){const f=o.useRef(null),y=o.useRef(null),[k,A]=o.useState("all"),[j,m]=o.useState(""),[p,l]=o.useState(0),c=x=>x.categories||[x.kind==="appearance"||!x.kind&&s==="appearance"?"appearance":"chat"],b=Ja.filter(([x])=>x==="all"||e.some(H=>c(H).includes(x))),M=e.filter(x=>(k==="all"||c(x).includes(k))&&x.name.toLocaleLowerCase().includes(j.trim().toLocaleLowerCase())),J=Math.max(1,Math.ceil(M.length/12)),G=Math.min(p,J-1),lt=()=>{var x,H;(x=f.current)==null||x.close(),(H=y.current)==null||H.focus()};Ia(()=>{var x;return(x=f.current)!=null&&x.open?(lt(),!0):!1},60);const D=x=>{g(x),lt()},[R,E]=o.useState(null),[N,Y]=o.useState(""),[q,et]=o.useState(!1),X=e.find(x=>x.id===n),F=o.useRef(X==null?void 0:X.read);F.current=X==null?void 0:X.read;const I=o.useRef(_);I.current=_;const[O,$]=o.useState(0);return o.useEffect(()=>{var ot;let x=!0;if(E(null),Y(""),(ot=I.current)==null||ot.call(I,null),n==="file"&&!i||n!=="file"&&!F.current){et(!1);return}et(!0);const H=F.current;return(n==="file"?ro(i,s):Promise.resolve().then(()=>H())).then(ct=>{var dt;if(x){const P=ie(ct,s);E(P),(dt=I.current)==null||dt.call(I,P)}}).catch(ct=>{x&&Y(ct instanceof Error?ct.message:"预览读取失败")}).finally(()=>{x&&et(!1)}),()=>{x=!1}},[n,i,s,X==null?void 0:X.id,X==null?void 0:X.revision,O]),t.jsxs("section",{children:[t.jsxs("div",{className:"beauty-preset-source",children:[t.jsx("span",{children:"分享的作品"}),t.jsxs("button",{ref:y,type:"button",onClick:()=>{var x;return(x=f.current)==null?void 0:x.showModal()},children:[t.jsx("span",{children:(X==null?void 0:X.name)||"选择已保存的预设"}),t.jsx("span",{"aria-hidden":"true",children:"›"})]}),S&&t.jsx("button",{type:"button",onClick:()=>g("file"),children:"上传预设文件"})]}),t.jsxs("dialog",{ref:f,className:"beauty-preset-dialog","aria-labelledby":"beauty-preset-dialog-title",onCancel:x=>{x.preventDefault(),lt()},children:[t.jsxs("header",{children:[t.jsxs("div",{children:[t.jsx("h2",{id:"beauty-preset-dialog-title",children:"选择预设"}),t.jsx("p",{children:"从本机收藏中选一份作品"})]}),t.jsx("button",{className:"beauty-preset-close",type:"button","aria-label":"关闭预设选择",onClick:lt,children:t.jsx("svg",{width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round","aria-hidden":"true",children:t.jsx("path",{d:"m6 6 12 12M18 6 6 18"})})})]}),t.jsx("input",{className:"beauty-preset-search",autoFocus:!0,type:"search","aria-label":"搜索已保存的预设",placeholder:"搜索预设名称",value:j,onChange:x=>{m(x.target.value),l(0)}}),t.jsx(oo,{role:"navigation",className:"beauty-preset-categories",wrapperClassName:"shrink-0","aria-label":"预设分类",children:b.map(([x,H])=>t.jsx("button",{type:"button","aria-pressed":k===x,onClick:()=>{A(x),l(0)},children:H},x))}),t.jsxs("div",{className:"beauty-preset-results",children:[t.jsxs("p",{className:"beauty-preset-count",children:["共 ",M.length," 份预设 · 选择后查看完整预览"]}),M.slice(G*12,G*12+12).map(x=>t.jsxs("button",{type:"button",className:"beauty-preset-row",onClick:()=>D(x.id),children:[t.jsx("span",{className:"beauty-preset-symbol","aria-hidden":"true",children:c(x).includes("appearance")?"◈":"◇"}),t.jsxs("span",{children:[t.jsx("strong",{children:x.name}),t.jsx("small",{children:c(x).filter(H=>H!=="chat"||c(x).length===1).map(H=>{var nt;return(nt=Ja.find(([ot])=>ot===H))==null?void 0:nt[1]}).filter(Boolean).join(" · ")})]}),t.jsx("span",{className:"beauty-preset-select",children:x.id===n?"已选":"选择"})]},x.id)),!M.length&&t.jsx("p",{className:"beauty-preset-empty",children:j?"没有找到这个名字，试试其他关键词。":"这里还没有保存的预设。"})]}),t.jsxs("footer",{children:[t.jsx("button",{type:"button",disabled:G===0,onClick:()=>l(G-1),children:"上一页"}),t.jsxs("span",{"aria-live":"polite",children:[G+1," / ",J]}),t.jsx("button",{type:"button",disabled:G+1>=J,onClick:()=>l(G+1),children:"下一页"})]})]}),n==="file"&&t.jsxs("label",{children:["预设文件（JSON / ZIP / PNG）",t.jsx("input",{type:"file",accept:".json,.zip,.png",onChange:x=>{var H;return h(((H=x.target.files)==null?void 0:H[0])||null)}})]}),X&&t.jsx("button",{type:"button",disabled:q,onClick:()=>$(x=>x+1),children:"刷新预览"}),q&&t.jsx("p",{role:"status",children:"正在载入预设预览…"}),N&&t.jsx("p",{role:"alert",children:N}),!!R&&t.jsx(Aa,{data:R})]})}const Qr=256*1024;function or(e){if(typeof e!="string"||e.length>Qr*1.4)throw Error("装扮库封面最多 256 KB");const n=/^data:image\/(png|webp);base64,([A-Za-z0-9+/]+={0,2})$/.exec(e);if(!n)throw Error("请生成 PNG 或 WebP 装扮库封面");let i;try{i=atob(n[2])}catch{throw Error("封面数据无效")}if(i.length>Qr||(n[1]==="png"?!i.startsWith(`PNG\r

`):!(i.startsWith("RIFF")&&i.slice(8,12)==="WEBP")))throw Error("封面数据无效");return e}function _2(e){if(!kr(e)||e.version!==1||!Number.isFinite(e.generatedAt)||!Array.isArray(e.entries)||e.entries.length>1e4)throw Error("装扮库目录格式无效");const n=new Set,i=e.entries.map(s=>{if(!kr(s)||!/^S-[A-F0-9]{12}$/.test(s.code)||!/^[a-f0-9]{32}$/.test(s.revision)||!/^[a-f0-9]{64}$/.test(s.sha256)||!["appearance","chat-decoration"].includes(s.kind)||!Number.isInteger(s.bytes)||s.bytes<=0||s.bytes>20*1024*1024||!Array.isArray(s.categories)||s.categories.some(S=>typeof S!="string"))throw Error("装扮库条目无效");const g=Xr(s.metadata);if(!g.allowPublicListing||n.has(s.code))throw Error("装扮库条目无效");n.add(s.code);const h=`items/${s.code}/${s.revision}`;if(s.file!==h+".json"||![h+".png",h+".webp"].includes(s.cover))throw Error("装扮库资源地址无效");return{code:s.code,revision:s.revision,sha256:s.sha256,bytes:s.bytes,kind:s.kind,metadata:g,categories:s.categories,cover:s.cover,file:s.file}});return{version:1,generatedAt:e.generatedAt,entries:i}}function z2(e,n=Math.random){const i=[...e];for(let s=i.length-1;s>0;s--){const g=Math.floor(n()*(s+1));[i[s],i[g]]=[i[g],i[s]]}return i}function yo(e,n,i){if(!n||!i)throw Error("封面图片尺寸无效");const s=Math.min(1,360/n,600/i),g=document.createElement("canvas");g.width=Math.max(1,Math.round(n*s)),g.height=Math.max(1,Math.round(i*s));const h=g.getContext("2d");if(!h)throw Error("当前设备无法生成封面");return h.drawImage(e,0,0,g.width,g.height),or(g.toDataURL("image/webp",.75))}async function n2(e){if(!["image/png","image/jpeg","image/webp"].includes(e.type))throw Error("请选择 PNG、JPG 或 WebP 预览截图");if(e.size>10*1024*1024)throw Error("预览截图最多 10 MB，请先裁剪或缩小");const n=URL.createObjectURL(e),i=new AbortController,s=setTimeout(()=>i.abort(Error("封面图片读取超时，请换一张截图")),15e3);try{const g=new Image;if(g.src=n,await kn(g.decode(),i.signal),g.naturalWidth*g.naturalHeight>4e7)throw Error("预览截图尺寸过大，请先裁剪或缩小");return yo(g,g.naturalWidth,g.naturalHeight)}finally{clearTimeout(s),URL.revokeObjectURL(n)}}function Zr({pack:e,cover:n,onCover:i}){const s=o.useRef(e);s.current=e;const g=o.useRef(!0);o.useEffect(()=>(g.current=!0,()=>{g.current=!1}),[]);const h=o.useRef(null),S=o.useRef(null),[_,f]=o.useState(!1),[y,k]=o.useState("");return t.jsxs("div",{className:"beauty-catalog-consent",children:[t.jsx("p",{children:"审核通过后，作品、署名、联系说明、留言及预览素材会在装扮库公开，可被下载。取消公开后缓存可能短暂保留，已下载的副本无法收回。"}),t.jsx(Aa,{ref:h,data:e}),t.jsx("button",{type:"button",disabled:_,onClick:async()=>{const A=e;f(!0),k(""),i("");try{if(!h.current)throw Error("请等待预览载入");const j=await h.current.capture();g.current&&s.current===A&&i(yo(j,j.width,j.height))}catch(j){k(j instanceof Error?j.message:"封面生成失败，请重试")}finally{f(!1)}},children:_?"正在生成封面…":n?"重新生成封面":"生成装扮库封面"}),t.jsx("p",{children:"图床限制导致生成失败时，可截取上方示例预览，再上传为封面。请只保留作品预览，不要包含真实聊天或个人信息；封面将随作品一起审核。"}),t.jsx("input",{ref:S,type:"file",accept:"image/png,image/jpeg,image/webp",hidden:!0,onChange:async A=>{var p;const j=(p=A.target.files)==null?void 0:p[0];if(A.target.value="",!j||_)return;const m=e;f(!0),k(""),i("");try{const l=await n2(j);g.current&&s.current===m&&i(l)}catch(l){k(l instanceof Error?l.message:"截图读取失败，请换一张图片")}finally{f(!1)}}}),t.jsx("button",{type:"button",disabled:_,onClick:()=>{var A;return(A=S.current)==null?void 0:A.click()},children:"上传预览截图"}),n&&t.jsxs("div",{children:[t.jsx("img",{src:n,alt:"即将公开的装扮库封面",style:{maxWidth:120,maxHeight:200,objectFit:"contain"}}),t.jsx("p",{children:"封面已就绪，将随作品一起审核。"})]}),y&&t.jsx("p",{role:"alert",children:y})]})}function s2({items:e,session:n,onClose:i,onDone:s}){const g=e.length===1,h=e[0].metadata,[S,_]=o.useState(g?String(h.allowRemix):"keep"),[f,y]=o.useState(g?String(h.allowRedistribute):"keep"),[k,A]=o.useState(g?h.bugFeedback:"keep"),[j,m]=o.useState(g),[p,l]=o.useState(g?h.message:""),[c,b]=o.useState({}),[M,J]=o.useState(!1),[G,lt]=o.useState(""),D=o.useRef(null),R=o.useRef(!1);o.useEffect(()=>{var N;return(N=D.current)==null||N.showModal(),()=>{var Y;return(Y=D.current)==null?void 0:Y.close()}},[]);const E=e.every(N=>{var Y;return(Y=c[N.id])==null?void 0:Y.ok});return Qa.createPortal(t.jsxs("dialog",{ref:D,className:"beauty-confirm-dialog beauty-terms-editor","aria-label":"修改使用协议",onCancel:N=>{N.preventDefault(),R.current||i()},children:[t.jsx("h3",{children:g?"修改使用协议":`批量修改协议 · ${e.length} 份`}),t.jsxs("div",{className:"beauty-confirm-body",children:[t.jsx("p",{children:"沿用各作品已审核的文件和分享码，只修改下方约定。新协议仍需人工审核，通常 1–2 天；通过前继续使用旧协议。"}),t.jsxs("fieldset",{disabled:M||Object.keys(c).length>0,children:[t.jsxs("label",{children:["二改许可",t.jsxs("select",{value:S,onChange:N=>_(N.target.value),children:[t.jsx("option",{value:"keep",children:"保持各作品原设置"}),t.jsx("option",{value:"true",children:"允许二改"}),t.jsx("option",{value:"false",children:"禁止二改"})]})]}),t.jsxs("label",{children:["二次传播",t.jsxs("select",{value:f,onChange:N=>y(N.target.value),children:[t.jsx("option",{value:"keep",children:"保持各作品原设置"}),t.jsx("option",{value:"true",children:"允许二次传播"}),t.jsx("option",{value:"false",children:"禁止二次传播"})]})]}),t.jsxs("label",{children:["Bug 反馈",t.jsxs("select",{value:k,onChange:N=>A(N.target.value),children:[t.jsx("option",{value:"keep",children:"保持各作品原设置"}),t.jsx("option",{value:"welcome",children:"欢迎反馈"}),t.jsx("option",{value:"self-fix",children:"请自行修复处理"})]})]}),t.jsxs("label",{className:"beauty-share-check",children:[t.jsx(fa,{className:ba,checked:j,onChange:N=>m(N)}),g?"修改作者留言 / 补充约定":"统一替换作者留言 / 补充约定"]}),j&&t.jsx("textarea",{"aria-label":"作者留言与补充约定",rows:4,maxLength:2e3,value:p,onChange:N=>l(N.target.value)})]}),t.jsx("p",{children:"公开展示授权保持各作品原设置。已领取的用户需要检查更新并确认新协议，本机旧副本不会被远程改写。"}),t.jsx("ul",{children:e.map(N=>t.jsxs("li",{children:[N.metadata.name,c[N.id]&&t.jsxs("span",{role:"status",children:[" · ",c[N.id].message]})]},N.id))}),G&&t.jsx("p",{role:"alert",children:G})]}),t.jsxs("footer",{children:[t.jsx("button",{disabled:M,onClick:i,children:E?"完成":"关闭"}),t.jsx("button",{disabled:M||E,onClick:async()=>{var Y;if(R.current)return;const N={};if(S!=="keep"&&(N.allowRemix=S==="true"),f!=="keep"&&(N.allowRedistribute=f==="true"),k!=="keep"&&(N.bugFeedback=k),j&&(N.message=p),!Object.keys(N).length){lt("请至少选择一项需要修改的约定");return}R.current=!0,J(!0),lt("");try{for(const q of e)if(!((Y=c[q.id])!=null&&Y.ok))try{const et=await na(`/submissions/${q.id}/terms`,{method:"POST",token:n.token,body:{terms:N,expectedRevision:q.latestRevision}});let X=!1;if(!et.unchanged)try{const F=await xo(n.authorCode,q.id);(F==null?void 0:F.revision)===q.latestRevision&&q.latestRevision===q.publishedRevision&&await rr(n.authorCode,q.id,{...F,revision:et.revision})}catch{X=!0}b(F=>({...F,[q.id]:{ok:!0,message:et.unchanged?"协议未变化，无需提交":X?"已送审；本机关联更新失败，请勿重复提交":"已送交人工审核"}}))}catch(et){b(X=>({...X,[q.id]:{ok:!1,message:et instanceof Error?et.message:"提交失败，可重试"}}))}try{await s()}catch{lt("提交结果已列出，列表刷新失败，请稍后手动刷新。")}}finally{R.current=!1,J(!1)}},children:M?"正在提交…":E?"已处理":Object.keys(c).length?"重试未成功的作品":"提交协议修改"})]})]}),document.body)}const Co="sully-beauty-author-defaults-v1";function Kr(){let e={};try{e=JSON.parse(localStorage.getItem(Co)||"{}")}catch{}return{name:"",allowPublicListing:!1,credit:typeof e.credit=="string"?e.credit:"",platforms:Array.isArray(e.platforms)?e.platforms.filter(n=>to.includes(n)):[],contact:e.contact||"",allowRemix:e.allowRemix===!0,allowRedistribute:e.allowRedistribute===!0,exportVersion:ne,bugFeedback:e.bugFeedback==="self-fix"?"self-fix":"welcome",message:e.message||""}}function i2({metadata:e}){return t.jsxs("div",{className:"beauty-share-terms",children:[t.jsx("strong",{children:e.name}),t.jsxs("p",{children:["署名：",e.credit]}),t.jsxs("p",{children:["Repo 平台：",e.platforms.join("、"),e.contact&&` · ${e.contact}`]}),t.jsxs("p",{children:[e.allowRemix?"允许二改":"不允许二改"," · ",e.allowRedistribute?"允许二次传播":"不允许二次传播"]}),t.jsxs("p",{children:["导出版本：",e.exportVersion]}),t.jsx("p",{children:e.bugFeedback==="welcome"?"欢迎反馈 Bug":"Bug 请自行修复处理"}),e.message&&t.jsx("p",{className:"beauty-share-message",children:e.message})]})}function Jr(e){return sr()?t.jsx(Yr,{...e}):e.surface==="author"?null:t.jsx(Yr,{...e,surface:"receive",initialTab:"receive"})}function Yr({kind:e,sources:n,onReceive:i,onBusyChange:s,defaultOpen:g=!1,initialTab:h="receive",receivedMessage:S,embedded:_=!1,unified:f=!1,onOpenReceiver:y,surface:k,initialSource:A}){var Gt,yt;const[j,m]=o.useState(g),[p,l]=o.useState(h),[c,b]=o.useState(Qo),[M,J]=o.useState(Be),[G,lt]=o.useState(!!M),[D,R]=o.useState(""),[E,N]=o.useState(!!M),[Y,q]=o.useState((M==null?void 0:M.authorCode)||""),[et,X]=o.useState((M==null?void 0:M.password)||""),[F,I]=o.useState(""),[O,$]=o.useState(!1),[x,H]=o.useState(!1),[nt,ot]=o.useState(""),[ct,dt]=o.useState(""),[P,St]=o.useState(()=>{var r,C;return{...Kr(),name:((r=n.find(B=>B.id===A))==null?void 0:r.name)||((C=n[0])==null?void 0:C.name)||""}}),[Rt,W]=o.useState(A||((Gt=n[0])==null?void 0:Gt.id)||"file"),[tt,ht]=o.useState(e),Yt=f?((yt=n.find(r=>r.id===Rt))==null?void 0:yt.kind)||tt:e,[xa,Ot]=o.useState(null),[da,pa]=o.useState(null),[jt,It]=o.useState(null),[Lt,$t]=o.useState([]),[ga,Qt]=o.useState([]),[z,it]=o.useState(null),[Xt,ua]=o.useState(!1),[mt,Ha]=o.useState({offset:0,total:0,pageSize:12,nextOffset:null}),[Ht,Pt]=o.useState("all"),[Tt,Zt]=o.useState(""),[Za,La]=o.useState(""),[wt,ia]=o.useState(null),[ha,Kt]=o.useState(null),[ya,Na]=o.useState(""),[Jt,Ca]=o.useState(null),[_a,ta]=o.useState(!1),[ft,Dt]=o.useState(null),[va,aa]=o.useState(null),[st,ea]=o.useState(null),gt=o.useMemo(()=>st?le(st.pack,st.selection):null,[st]),Ct=o.useMemo(()=>wt?le(wt.pack,wt.selection):null,[wt]);Ia(()=>{if(x||O)return!0;if(ha)Kt(null);else if(wt)ia(null);else if(z)it(null);else if(st)ea(null);else if(jt)It(null);else if(ft)Dt(null);else return!1;return!0},30,j);const[Da,Et]=o.useState(""),[Oa,zt]=o.useState("");o.useEffect(()=>Et(""),[st]),o.useEffect(()=>zt(""),[wt]);const za=o.useRef(null);o.useEffect(()=>{var r,C,B;p==="submit"&&st&&((C=(r=za.current)==null?void 0:r.scrollIntoView)==null||C.call(r,{block:"start"}),(B=za.current)==null||B.focus({preventScroll:!0}))},[st,p]);const u=()=>{var C;if(!va)return;const r=((C=n.find(B=>B.id===Rt))==null?void 0:C.name)||(xa==null?void 0:xa.name)||"我的美化";ea({pack:structuredClone(va),kind:Yt,name:r,source:Rt,selection:{...Sr}}),ot(""),dt("")},v=(r,C)=>St(B=>({...B,[r]:C})),V=async r=>{H(!0),s==null||s(!0),ot(""),dt("");try{await r()}catch(C){ot(C instanceof Error?C.message:"操作失败，请重试")}finally{H(!1),s==null||s(!1)}},rt=async(r=c,C=mt.offset,B=Ht,Q=Za)=>{if(!r)return;const at=await na(`/submissions?offset=${C}&status=${B}&q=${encodeURIComponent(Q)}`,{token:r.token});$t(at.submissions),Ha(at),ua(!0),Kt(null)},pt=()=>V(async()=>{if(jr(et),!E&&et!==F)throw Error("两次输入的密码不一致");const r=await na(E?"/auth/login":"/auth/register",{method:"POST",body:E?{authorCode:Y,password:et}:{password:et}});G?Er(r.authorCode,et):Re(),J(Be()),Le(r),b(r),X(""),I(""),$(!E),await rt(r,0)}),U=()=>V(async()=>{var kt;if(!c||O)throw Error("请先保存作者码和密码");if(!st)throw Error("请先确认要分享的作品");const r=Xr({...P,exportVersion:ne}),C=n.find(vt=>vt.id===st.source);st.source!=="file"&&await((kt=C==null?void 0:C.beforeSubmit)==null?void 0:kt.call(C));const B=ie(gt,st.kind);if(!await Lr(B))return;const Q=await Ge(B,st.kind),at=await na(jt?`/submissions/${jt.id}`:"/submissions",{method:"POST",token:c.token,body:{metadata:r,package:B,...r.allowPublicListing?{catalogCover:or(Da)}:{},...jt?{expectedRevision:jt.latestRevision}:{}}});if(C!=null&&C.bindingId&&(at!=null&&at.id))try{await rr(c.authorCode,at.id,{sourceId:C.bindingId,kind:st.kind,fingerprint:Q,revision:at.revision,selection:st.selection})}catch{ot("投稿已成功，但本机关联未保存。请在我的提交中手动选择作品更新。")}_t("submit",jt?"revision":"new"),localStorage.setItem(Co,JSON.stringify({...r,name:""})),St(vt=>({...vt,allowPublicListing:!1})),It(null),ea(null),l("mine"),Pt("all"),Zt(""),La(""),dt("作品已送达，感谢你的分享。人工审核通常需要 1–2 天，通过后就能把专属美化码带给大家了。"),await rt(c,0,"all","")}),bt=r=>V(async()=>{var vt;if(!c||r.pendingRevision)throw Error("请等待当前版本审核完成");const C=await xo(c.authorCode,r.id),B=C&&n.find(ra=>ra.bindingId===C.sourceId&&ra.kind===C.kind);if(!C||!B)throw Error("本机没有关联的原始装扮，请用「选择文件更新」重新选择并关联作品。");if(C.revision!==r.latestRevision)throw Error("此作品已在其他地方更新，请用「选择文件更新」确认并重新关联。");await((vt=B.beforeSubmit)==null?void 0:vt.call(B));const Q=ie(await(B.readCurrent||B.read)(),r.kind),at=C.selection||{...Sr};if(await Ge(le(Q,at),r.kind)===C.fingerprint&&r.status!=="withdrawn"){dt("原始装扮没有变化，无需重复提交。");return}ia({item:r,source:B,pack:structuredClone(Q),selection:at})});return o.useEffect(()=>{j&&c&&k!=="receive"&&V(()=>rt(c,0))},[j]),t.jsxs("section",{className:"beauty-share-panel",children:[!_&&t.jsxs("button",{type:"button",className:"beauty-share-heading",disabled:x,"aria-expanded":j,onClick:()=>m(r=>!r),children:["美化分享码 ",t.jsx("span",{children:j?"收起":k==="receive"?"用码领取":"导出 / 领取 / 我的提交"})]}),j&&t.jsxs(t.Fragment,{children:[k!=="receive"&&t.jsxs("nav",{"aria-label":"美化分享",children:[k!=="author"&&t.jsx("button",{disabled:x,"aria-pressed":p==="receive",onClick:()=>y?y():l("receive"),children:"用码领取"}),t.jsx("button",{disabled:x,"aria-pressed":p==="submit",onClick:()=>l("submit"),children:"投稿获取分享码"}),t.jsx("button",{disabled:x,"aria-pressed":p==="mine",onClick:()=>{l("mine"),V(()=>rt())},children:"我的提交"}),t.jsx("button",{disabled:x,"aria-pressed":p==="inbox",onClick:()=>{p!=="inbox"&&(ot(""),dt(""),l("inbox"),c||N(!0),Xe("open"))},children:"作者收件箱"})]}),nt&&t.jsx("p",{role:"alert",className:"beauty-share-error",children:nt}),ct&&t.jsx("p",{role:"status",children:ct}),t.jsxs("fieldset",{disabled:x,children:[p==="submit"&&t.jsxs("div",{className:"beauty-submit-flow",ref:za,tabIndex:-1,children:[t.jsxs("ol",{className:"beauty-submit-steps","aria-label":"投稿进度",children:[t.jsxs("li",{"aria-current":st?void 0:"step",children:[t.jsx("span",{children:st?"✓":"01"}),"确认作品"]}),t.jsxs("li",{"aria-current":st?"step":void 0,children:[t.jsx("span",{children:"02"}),"署名与规范"]})]}),t.jsxs("div",{className:"beauty-submit-intro",children:[t.jsx("small",{children:jt?"更新作品":"分享你的创作"}),t.jsx("h3",{children:st?"为这份美化，留下你的名字":`先看看，是这份${Yt==="appearance"?"桌面主题":"美化作品"}吗？`}),t.jsx("p",{children:st?"写好署名与使用规范，让收到它的人知道如何珍惜。":"确认预览和作品名称，再把它送到大家手中。"})]}),st?t.jsxs("div",{className:"beauty-confirmed-work",children:[t.jsxs("div",{children:[t.jsxs("small",{children:["已确认 · ",st.kind==="appearance"?"桌面主题":"美化作品"]}),t.jsx("strong",{children:st.name})]}),t.jsx("button",{onClick:()=>{ea(null),aa(null)},children:"重新选择"}),t.jsx(Ee,{pack:st.pack,selection:st.selection,onChange:r=>ea({...st,selection:r})}),t.jsxs("details",{children:[t.jsx("summary",{children:"再看一眼预览"}),t.jsx(Aa,{data:gt})]})]}):t.jsxs(t.Fragment,{children:[f&&Rt==="file"&&t.jsxs("label",{children:["投稿文件类型",t.jsxs("select",{value:tt,onChange:r=>ht(r.target.value),children:[t.jsx("option",{value:"appearance",children:"桌面主题"}),t.jsx("option",{value:"chat-decoration",children:"聊天 / App 美化"})]})]}),t.jsx(go,{kind:Yt,sources:n,source:Rt,file:xa,onPreview:aa,onFile:Ot,onSource:r=>{W(r),aa(null);const C=n.find(B=>B.id===r);C&&!jt&&v("name",C.name)}}),t.jsxs("div",{className:"beauty-submit-next",children:[t.jsx("p",{children:"这一步只确认作品，还不会上传。"}),t.jsxs("button",{className:"beauty-submit-primary",disabled:!va,onClick:u,children:["就是这份，继续 ",t.jsx("span",{"aria-hidden":"true",children:"→"})]})]})]})]}),p==="receive"?t.jsxs(t.Fragment,{children:[f&&t.jsx("p",{children:"桌面主题、气泡、头像框、白框等美化码都在这里领取，自动识别，无需选择分类。"}),t.jsxs("label",{children:["美化码",t.jsx("input",{value:ya,maxLength:20,placeholder:"S-…",autoCapitalize:"characters",onChange:r=>{Na(r.target.value),Ca(null),ta(!1),Dt(null)}})]}),t.jsx("button",{onClick:()=>V(async()=>{const r=ya.trim().toUpperCase();if(!/^S-[A-F0-9]{12}$/.test(r))throw Error("请输入完整的美化码（S- 开头）");Ca(null),ta(!1),Dt(null);const C=await na(`/shares/${r}`);if(!f&&C.kind!==e)throw Error(e==="appearance"?"这是聊天装扮，请到外观 App 的统一用码领取入口领取":"这是桌面主题，请到外观 App 的统一用码领取入口领取");Ca(C)}),children:"查看说明"}),Jt&&t.jsxs(t.Fragment,{children:[t.jsx(i2,{metadata:Jt.metadata}),ft?t.jsx(Aa,{data:ft}):t.jsx("button",{onClick:()=>V(async()=>{Dt(await Ze(Jt,f?Jt.kind:e))}),children:"预览效果"}),t.jsxs("label",{className:"beauty-share-check",children:[t.jsx(fa,{className:ba,checked:_a,onChange:r=>ta(r)}),"我已阅读作者的使用规范"]}),t.jsx("button",{disabled:!_a,onClick:()=>V(async()=>{const r=await Ze(Jt,f?Jt.kind:e);await i(r,Jt),_t("import","code"),dt(S||(e==="appearance"?"已存入外观预设，可在预设列表中选择应用。":"已载入，请在装扮确认区选择需要应用的部分。"))}),children:"领取并载入预设"})]})]}):(p!=="submit"||st)&&t.jsx(t.Fragment,{children:c?t.jsxs(t.Fragment,{children:[t.jsxs("p",{children:["作者码：",t.jsx("strong",{className:"beauty-share-code",children:c.authorCode})]}),t.jsxs("div",{className:"beauty-share-actions",children:[t.jsx("button",{onClick:()=>V(async()=>{await Mr({content:`糯米机美化作者码：${c.authorCode}
请另行妥善保存您设置的密码。恢复身份需要作者码和密码；本文件不是美化分享码。`,fileName:"糯米机-作者码.txt",mimeType:"text/plain"})}),children:"保存作者码"}),t.jsx("button",{onClick:()=>V(async()=>{await na("/auth/logout",{method:"POST",token:c.token}),Le(null),Re(),J(null),lt(!1),X(""),q(""),b(null),p==="inbox"&&N(!0),$t([]),ua(!1),$(!1)}),children:"退出登录"})]}),t.jsxs("details",{className:"beauty-author-backup",children:[t.jsx("summary",{children:"作者身份与搬家"}),(M==null?void 0:M.authorCode)===c.authorCode?t.jsxs(t.Fragment,{children:[t.jsx("p",{children:"已记住作者身份。个人完整备份会携带作者码和密码，导入后可直接登录，原投稿绑定也会保留。"}),t.jsx("button",{onClick:()=>{Re(),J(null),lt(!1)},children:"不再随备份保存身份"})]}):t.jsxs(t.Fragment,{children:[t.jsx("p",{children:"首次开启请验证一次密码。仅写入本机及个人完整备份，不会出现在美化分享文件里。"}),t.jsxs("label",{children:["验证作者密码",t.jsx("input",{type:"password",maxLength:128,autoComplete:"current-password",value:D,onChange:r=>R(r.target.value)})]}),t.jsx("button",{onClick:()=>V(async()=>{jr(D);const r=await na("/auth/login",{method:"POST",body:{authorCode:c.authorCode,password:D}});Er(r.authorCode,D),Le(r),b(r),J(Be()),R(""),dt("已开启作者身份搬家")}),children:"验证并记住身份"})]})]}),O&&t.jsxs("label",{className:"beauty-share-check",children:[t.jsx(fa,{className:ba,checked:!1,onChange:()=>$(!1)}),"我已妥善保存作者码和密码（清缓存或换设备后需要使用）"]}),p==="inbox"?t.jsx(o2,{token:c.token},c.token):p==="submit"?t.jsxs(t.Fragment,{children:[jt&&t.jsxs(t.Fragment,{children:[t.jsxs("h3",{children:["更新：",jt.metadata.name]}),t.jsx("button",{onClick:()=>{It(null),ea(null),aa(null),St(Kr())},children:"取消更新，改为新投稿"})]}),t.jsxs("label",{children:["美化名",t.jsx("input",{value:P.name,maxLength:80,onChange:r=>v("name",r.target.value)})]}),t.jsxs("label",{children:["署名",t.jsx("input",{value:P.credit,maxLength:60,onChange:r=>v("credit",r.target.value)})]}),t.jsx("p",{children:"发放平台（可多选，方便使用者找到作者 Repo）"}),to.map(r=>t.jsxs("label",{className:"beauty-share-check",children:[t.jsx(fa,{className:ba,checked:P.platforms.includes(r),onChange:C=>v("platforms",C?[...P.platforms,r]:P.platforms.filter(B=>B!==r))}),r]},r)),t.jsxs("label",{children:["如何找到你（选填）",t.jsx("input",{value:P.contact,maxLength:160,placeholder:"如群昵称或 DC 用户名",onChange:r=>v("contact",r.target.value)})]}),t.jsxs("label",{className:"beauty-share-check",children:[t.jsx(fa,{className:ba,checked:P.allowRemix,onChange:r=>v("allowRemix",r)}),"允许二改"]}),t.jsxs("label",{className:"beauty-share-check",children:[t.jsx(fa,{className:ba,checked:P.allowRedistribute,onChange:r=>v("allowRedistribute",r)}),"允许二次传播"]}),t.jsxs("label",{className:"beauty-share-check",children:[t.jsx(fa,{className:ba,checked:P.allowPublicListing===!0,onChange:r=>v("allowPublicListing",r)}),"允许在装扮库公开展示（选填）"]}),P.allowPublicListing&&st&&t.jsx(Zr,{pack:gt,cover:Da,onCover:Et},st.source),t.jsxs("p",{children:["糯米机版本：",ne,"（当前导出版本）"]}),t.jsxs("label",{children:["Bug 反馈",t.jsxs("select",{value:P.bugFeedback,onChange:r=>v("bugFeedback",r.target.value),children:[t.jsx("option",{value:"welcome",children:"欢迎反馈"}),t.jsx("option",{value:"self-fix",children:"Bug 请自行修复处理"})]})]}),t.jsxs("label",{children:["作者留言",t.jsx("textarea",{rows:4,value:P.message,maxLength:2e3,onChange:r=>v("message",r.target.value)})]}),t.jsxs("div",{className:"beauty-submit-next",children:[t.jsxs("p",{children:["人工审核通常需要 1–2 天，审核前仅你和管理员可见。",jt?"通过后才会替换原分享码的内容。":"通过后获得专属分享码。","文件最多 20 MB。"]}),t.jsxs("button",{className:"beauty-submit-primary",disabled:O,onClick:U,children:["送交审核 ",t.jsx("span",{"aria-hidden":"true",children:"→"})]})]})]}):t.jsxs(t.Fragment,{children:[t.jsxs("div",{className:"beauty-list-tools",children:[t.jsxs("label",{children:["提交状态",t.jsxs("select",{value:Ht,onChange:r=>{Pt(r.target.value),V(()=>rt(c,0,r.target.value))},children:[t.jsx("option",{value:"all",children:"全部"}),t.jsx("option",{value:"pending",children:"人工审核中"}),t.jsx("option",{value:"approved",children:"已通过"}),t.jsx("option",{value:"rejected",children:"已退回"}),t.jsx("option",{value:"withdrawn",children:"已撤回"})]})]}),t.jsxs("label",{children:["查找作品",t.jsx("input",{value:Tt,maxLength:80,placeholder:"名称或美化码",onChange:r=>Zt(r.target.value),onKeyDown:r=>{r.key==="Enter"&&(r.preventDefault(),La(Tt),V(()=>rt(c,0,Ht,Tt)))}})]})]}),t.jsxs("div",{className:"beauty-share-actions",children:[t.jsx("button",{onClick:()=>{La(Tt),V(()=>rt(c,0,Ht,Tt))},children:"查找"}),t.jsx("button",{onClick:()=>V(()=>rt()),children:"刷新状态"}),t.jsxs("span",{className:"beauty-list-count",children:["共 ",mt.total," 份作品"]})]}),t.jsxs("div",{className:"beauty-share-actions",children:[t.jsx("button",{disabled:!Lt.some(r=>r.shareCode&&!r.pendingRevision),onClick:()=>Qt(r=>[...r,...Lt.filter(C=>C.shareCode&&!C.pendingRevision&&!r.some(B=>B.id===C.id))]),children:"选择本页可修改的作品"}),t.jsxs("button",{disabled:!ga.length,onClick:()=>it(ga),children:["批量修改协议（",ga.length,"）"]}),ga.length>0&&t.jsx("button",{onClick:()=>Qt([]),children:"清空选择"})]}),Xt&&!Lt.length&&t.jsx("p",{className:"beauty-empty",children:Ht!=="all"||Za?"没有符合条件的提交，试试其他状态或名称。":"还没有提交。点击「投稿获取分享码」分享你的第一份美化吧。"}),Lt.map(r=>t.jsxs("article",{children:[r.shareCode&&!r.pendingRevision&&t.jsxs("label",{className:"beauty-share-check",children:[t.jsx(fa,{className:ba,checked:ga.some(C=>C.id===r.id),onChange:C=>Qt(B=>C?[...B.filter(Q=>Q.id!==r.id),r]:B.filter(Q=>Q.id!==r.id))}),"选择修改协议"]}),t.jsx("strong",{children:r.metadata.name}),t.jsxs("p",{className:"beauty-item-meta",children:[r.kind==="appearance"?"桌面主题":"美化预设"," ",t.jsx("span",{className:`beauty-status is-${r.status}`,children:r.status==="pending"?"人工审核中":r.status==="approved"?"审核通过":r.status==="withdrawn"?"已撤回":"已退回"})]}),r.status==="pending"&&t.jsx("p",{className:"beauty-share-message",children:"人工审核通常需要 1–2 天，请耐心等待。"}),r.reviewNote&&t.jsxs("p",{className:"beauty-share-message",children:["审核说明：",r.reviewNote]}),r.shareCode&&t.jsxs(t.Fragment,{children:[t.jsx("p",{className:"beauty-share-code",children:r.shareCode}),r.status!=="approved"&&t.jsx("p",{children:"分享码仍提供上次审核通过的版本。"}),t.jsx("button",{onClick:()=>V(async()=>{await Mr({content:`${r.shareCode}
在糯米机「聊天装扮」或「外观装扮」的「导入装扮 → 用码领取」输入此码，自动识别美化类型。`,fileName:"美化分享码.txt",mimeType:"text/plain"})}),children:"分享码保存为文件"}),t.jsx("button",{onClick:()=>V(async()=>{await navigator.clipboard.writeText(r.shareCode),dt("美化码已复制")}),children:"复制美化码"})]}),t.jsxs("div",{className:"beauty-share-actions",children:[r.shareCode&&t.jsx("button",{onClick:()=>V(async()=>{const{openBeautyPoster:C}=await de(async()=>{const{openBeautyPoster:B}=await import("./BeautyPosterDialog-BhGiabZn.js");return{openBeautyPoster:B}},__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14]),import.meta.url);await C(r.shareCode)}),children:"分享预览图"}),t.jsx("button",{disabled:!!r.pendingRevision||!f&&r.kind!==e,onClick:()=>{var C;It(r),ea(null),aa(null),f&&(ht(r.kind),W(((C=n.find(B=>B.kind===r.kind))==null?void 0:C.id)||"file"),Ot(null)),St({...r.metadata,allowPublicListing:!r.catalogHidden&&r.metadata.allowPublicListing===!0,exportVersion:ne}),l("submit")},children:"选择文件更新"}),t.jsx("button",{disabled:!!r.pendingRevision,onClick:()=>bt(r),children:"一键更新"}),r.shareCode&&t.jsx("button",{disabled:!!r.pendingRevision,onClick:()=>it([r]),children:"修改协议"}),!r.catalogHidden&&(r.catalogPublic||r.metadata.allowPublicListing)&&t.jsx("button",{onClick:()=>V(async()=>{await na(`/submissions/${r.id}/hide-catalog`,{method:"POST",token:c.token}),await rt(),dt("已取消公开展示。静态目录与缓存会稍后更新，已下载副本无法收回；原分享码仍可使用。")}),children:"取消公开展示"}),t.jsx("button",{onClick:()=>Kt(r.id),children:"删除"}),r.pendingRevision&&t.jsx("button",{onClick:()=>pa(r),children:"撤回本次提交"})]}),!f&&r.kind!==e&&t.jsxs("p",{children:["请到",r.kind==="appearance"?"桌面主题":"美化预设","更新此作品。"]}),ha===r.id&&t.jsxs("div",{className:"beauty-delete-confirm",children:[t.jsxs("p",{children:["删除「",r.metadata.name,"」？分享码立即失效，已下载的副本无法收回。"]}),t.jsx("button",{onClick:()=>V(async()=>{await na(`/submissions/${r.id}`,{method:"DELETE",token:c.token}),(jt==null?void 0:jt.id)===r.id&&It(null),await rt(),dt("已删除该作品。")}),children:"确认删除"}),t.jsx("button",{onClick:()=>Kt(null),children:"取消"})]})]},r.id)),mt.total>0&&t.jsxs("div",{className:"beauty-pagination","aria-label":"我的提交分页",children:[t.jsx("button",{disabled:!mt.offset,onClick:()=>V(()=>rt(c,Math.max(0,mt.offset-mt.pageSize))),children:"上一页"}),t.jsxs("span",{children:["第 ",Math.floor(mt.offset/mt.pageSize)+1," / ",Math.max(1,Math.ceil(mt.total/mt.pageSize))," 页"]}),t.jsx("button",{disabled:mt.nextOffset===null,onClick:()=>V(()=>rt(c,mt.nextOffset)),children:"下一页"})]})]})]}):t.jsxs("div",{children:[t.jsx("p",{children:p==="inbox"?"用投稿时的作者码和密码登录，即可查看读者给你作品的 Repo。":"首次提交建立作者身份，当前浏览器会记住登录。换设备时，用作者码和密码恢复。"}),t.jsxs("div",{className:"beauty-share-actions",children:[t.jsx("button",{"aria-pressed":!E,onClick:()=>N(!1),children:"首次使用"}),t.jsx("button",{"aria-pressed":E,onClick:()=>N(!0),children:"恢复作者身份"})]}),E&&t.jsxs("label",{children:["作者码",t.jsx("input",{value:Y,maxLength:20,autoComplete:"username",onChange:r=>q(r.target.value)})]}),t.jsxs("label",{children:["密码（12–128 字符）",t.jsx("input",{type:"password",value:et,minLength:12,maxLength:128,autoComplete:E?"current-password":"new-password",onChange:r=>X(r.target.value)})]}),!E&&t.jsxs("label",{children:["再次输入密码",t.jsx("input",{type:"password",value:F,maxLength:128,autoComplete:"new-password",onChange:r=>I(r.target.value)})]}),t.jsxs("label",{className:"beauty-share-check",children:[t.jsx(fa,{className:ba,checked:G,onChange:r=>lt(r)}),"记住作者身份，随个人完整备份搬家（含密码，不进入美化分享文件）"]}),t.jsx("button",{onClick:pt,children:E?"登录":"建立作者身份"})]})})]}),x&&t.jsx("p",{role:"status",children:"处理中，请稍候…"})]}),da&&c&&t.jsxs(Ra,{title:"撤回本次提交",confirm:"确认撤回",onClose:()=>pa(null),onConfirm:async()=>{try{await na(`/submissions/${da.id}/withdraw`,{method:"POST",token:c.token,body:{expectedRevision:da.pendingRevision}})}catch(r){Hr("failure");try{await rt()}catch{}throw r}Hr("success"),dt(da.publishedRevision?"已撤回本次更新，原分享码继续提供已上线版本。":"已撤回本次提交，可以修改后重新送审。");try{await rt()}catch{ot("撤回已成功，状态刷新失败，请手动刷新。")}},children:[t.jsxs("p",{children:["撤回「",da.metadata.name,"」的待审版本？"]}),t.jsx("p",{children:da.publishedRevision?"只撤回这次更新，已上线版本和原分享码继续保留。":"撤回后将退出审核队列。"}),t.jsx("p",{children:"本机作品不会删除，之后可以重新提交。若管理员已完成审核，则无法撤回这次提交。"})]}),z&&c&&t.jsx(s2,{items:z,session:c,onClose:()=>it(null),onDone:async()=>{Qt([]),await rt()}}),wt&&t.jsxs(Ra,{title:wt.item.status==="withdrawn"?"重新提交装扮":"提交新版装扮",confirm:"提交审核",onClose:()=>ia(null),onConfirm:async()=>{var at,kt;if(!c)throw Error("请重新登录作者身份");const r=wt,C=ie(Ct,r.item.kind),B=await Ge(C,r.item.kind);if(await((kt=(at=r.source).beforeSubmit)==null?void 0:kt.call(at)),!await Lr(C))throw Error("尚未确认文件分享");const Q=await na(`/submissions/${r.item.id}`,{method:"POST",token:c.token,body:{metadata:{...r.item.metadata,allowPublicListing:!r.item.catalogHidden&&r.item.metadata.allowPublicListing===!0,exportVersion:ne},...!r.item.catalogHidden&&r.item.metadata.allowPublicListing?{catalogCover:or(Oa)}:{},package:C,expectedRevision:r.item.latestRevision}});_t("submit","revision");try{await rr(c.authorCode,r.item.id,{sourceId:r.source.bindingId,kind:r.item.kind,fingerprint:B,revision:Q.revision,selection:r.selection})}catch{ot("新版已提交，但本机关联未保存，请勿重复提交。")}dt("新版已送交人工审核，通常需要 1–2 天。通过后原分享码将提供新版，审核期间继续提供已通过的版本。"),ia(null);try{await rt()}catch{ot("提交成功，状态刷新失败，请手动刷新。")}},children:[t.jsx("p",{children:wt.item.status==="withdrawn"?"这份作品已撤回，是否重新提交审核？":"检测到您的原始装扮已经更新，是否提交？"}),t.jsxs("p",{children:["「",wt.source.name,"」"]}),t.jsx(Ee,{pack:wt.pack,selection:wt.selection,onChange:r=>ia({...wt,selection:r})}),t.jsx("p",{children:"沿用原投稿的署名和使用规范。需要修改说明时，请使用「选择文件更新」。"}),!wt.item.catalogHidden&&wt.item.metadata.allowPublicListing&&t.jsx(Zr,{pack:Ct,cover:Oa,onCover:zt}),t.jsxs("details",{children:[t.jsx("summary",{children:"查看本次更新预览"}),t.jsx(Aa,{data:Ct})]})]})]})}function l2(){const e=o.useRef(new Map),[n,i]=o.useState(()=>new Map),s=o.useCallback((g,h,S=!1)=>{if(!/^S-[A-F0-9]{12}$/.test(g))return Promise.reject(Error("无效的美化码"));const _=h+"/"+g,f=e.current.get(_);if(f&&!S)return f;const y=na(`/shares/${g}`).then(k=>{if(k.code!==g||k.kind!==h||!k.revision)throw Error("更新来源不匹配");return e.current.get(_)===y&&i(A=>new Map(A).set(_,k.revision)),k}).catch(k=>{throw e.current.get(_)===y&&(e.current.delete(_),i(A=>{if(!A.has(_))return A;const j=new Map(A);return j.delete(_),j})),k});return e.current.set(_,y),y},[]);return{revisions:n,check:s}}function c2({entry:e,onOpen:n,getUsage:i,...s}){const g=o.useRef(null),h=o.useRef(e);h.current=e;const[S,_]=o.useState(!1),[f,y]=o.useState(),[k,A]=o.useState("");o.useEffect(()=>{const p=new IntersectionObserver(l=>{l.some(c=>c.isIntersecting)&&(_(!0),p.disconnect())},{rootMargin:"100px"});return g.current&&p.observe(g.current),()=>p.disconnect()},[]),o.useEffect(()=>{if(!S)return;let p=!0;return y(void 0),A(""),wo(h.current).then(l=>{p&&y(l)}).catch(l=>{p&&A(l instanceof Error?l.message:"装扮读取失败")}),()=>{p=!1}},[S,e.id,e.revision]);const[j,m]=o.useState("");return o.useEffect(()=>{let p=!0;return m(""),f&&i&&i(f.pack).then(l=>{p&&m(l)}),()=>{p=!1}},[f,i]),t.jsxs("article",{className:"wardrobe-item",children:[t.jsxs("button",{ref:g,type:"button",className:"wardrobe-tile",onClick:()=>n(e,f),"aria-label":`预览 ${e.name}`,children:[t.jsx("div",{className:"wardrobe-cover","aria-hidden":"true",children:f?t.jsx(Aa,{data:f.pack,compact:!0}):t.jsx("span",{className:"wardrobe-placeholder",children:k?"点按重试预览":"预览载入中"})}),t.jsx("strong",{children:e.name}),j&&t.jsx("span",{className:"wardrobe-usage",children:j}),t.jsx("span",{className:"wardrobe-credit",children:f?`${po(f.origin)}${f.origin.credit?" · "+f.origin.credit:""}${ma(f.origin)?"":" · 禁止二改"}`:k?"读取失败 · 可重试或删除":"正在读取来源"})]}),k&&t.jsx("p",{className:"wardrobe-credit",role:"alert",children:k}),t.jsx(vo,{entry:e,origin:f==null?void 0:f.origin,...s}),(f==null?void 0:f.share)&&t.jsx(no,{share:f.share})]})}function vo({entry:e,origin:n,onEdit:i,onShare:s,onDelete:g,onUpdate:h,updateHints:S}){const[_,f]=o.useState(!1),y=(n==null?void 0:n.kind)==="imported"?n.share:void 0,k=y==null?void 0:y.code,A=y==null?void 0:y.revision,j=e.kind,m=h&&(S==null?void 0:S.check);o.useEffect(()=>{m&&k&&A&&j&&m(k,j).catch(()=>{})},[m,k,A,j]);const p=k&&j&&(S==null?void 0:S.revisions.get(j+"/"+k)),l=!!(p&&A&&p!==A),c=g&&t.jsx("button",{className:"is-danger",onClick:()=>g(e),children:"删除"});return n?n.kind==="builtin"?null:t.jsxs("div",{className:"wardrobe-card-actions","aria-label":`${e.name}的操作`,children:[n.kind==="imported"&&n.share&&h&&t.jsxs("button",{disabled:_,"aria-label":l?"检查更新，有新版本":void 0,onClick:async()=>{f(!0);try{await h(e)}finally{f(!1)}},children:[_?"检查中…":"检查更新",l&&t.jsx("span",{className:"wardrobe-update-dot","aria-hidden":"true"})]}),i&&t.jsx("button",{disabled:!ma(n),title:ma(n)?void 0:"作者禁止二改",onClick:()=>i(e),children:"编辑"}),n.kind==="self"&&s&&t.jsx("button",{onClick:()=>s(e),children:"分享"}),c]}):g?t.jsx("div",{className:"wardrobe-card-actions","aria-label":`${e.name}的操作`,children:c}):null}async function wo(e){const n=await(e.readLocal||e.read)();let i=null;try{const s=await Nt.getAsset("beauty_source_"+await e.attributionKey()),g=s?JSON.parse(s):null;g!=null&&g.metadata&&/^S-[A-F0-9]{12}$/.test(g.code)&&(i=g)}catch{}return{pack:n,share:i,origin:await Vt(await e.attributionKey())}}function d2({entry:e,initial:n,onClose:i,onApply:s,onEdit:g,onExport:h,onShare:S,onDelete:_,onUpdate:f,updateHints:y}){var lt,D;const{dialog:k,trial:A}=Rn();so(!(A!=null&&A.active));const[j,m]=o.useState(!1),[p,l]=o.useState(n),[c,b]=o.useState(""),[M,J]=o.useState(0);Ia(()=>(j||i(),!0),40),o.useEffect(()=>{if(n)return;let R=!0;return b(""),wo(e).then(E=>{R&&l(E)}).catch(E=>{R&&b(E instanceof Error?E.message:"预览读取失败")}),()=>{R=!1}},[e,n,M]);const G=(lt=p==null?void 0:p.share)==null?void 0:lt.metadata;return Qa.createPortal(t.jsxs("dialog",{ref:k,className:"wardrobe-detail","aria-labelledby":"wardrobe-detail-title",onCancel:R=>{R.preventDefault(),j||i()},children:[t.jsxs("header",{children:[t.jsx("button",{type:"button",disabled:j,onClick:i,"aria-label":"返回我的装扮",children:"‹"}),t.jsx("span",{children:"装扮预览"}),p!=null&&p.share?t.jsx(no,{share:p.share}):t.jsx("span",{className:"wardrobe-detail-label","aria-hidden":"true"})]}),t.jsxs("div",{className:"wardrobe-detail-scroll",children:[t.jsx("div",{className:"wardrobe-detail-stage",children:p?t.jsx(Aa,{data:p.pack}):c?t.jsxs("div",{role:"alert",children:[t.jsx("p",{children:c}),t.jsx("button",{onClick:()=>J(R=>R+1),children:"重新载入"})]}):t.jsx("p",{role:"status",children:"正在载入预览…"})}),t.jsxs("div",{className:"wardrobe-detail-info",children:[t.jsx("h2",{id:"wardrobe-detail-title",children:e.name}),t.jsx("p",{children:G?`作者 · ${G.credit}`:"保存在这台设备上的装扮"}),p&&t.jsxs("p",{children:[po(p.origin),ma(p.origin)?"":" · 作者禁止二改，编辑已锁定"]}),t.jsx(vo,{entry:e,origin:p==null?void 0:p.origin,updateHints:y,onEdit:g?R=>{i(),g(R)}:void 0,onShare:S?R=>{i(),S(R)}:void 0,onUpdate:f?R=>{i(),f(R)}:void 0,onDelete:_?R=>{i(),_(R)}:void 0}),e.contents&&t.jsxs("p",{children:["会应用：",e.contents,"。按作者提供的完整作品应用。"]}),G&&t.jsxs("details",{children:[t.jsx("summary",{children:"作者留言与使用规范"}),G.message&&t.jsx("p",{className:"wardrobe-message",children:G.message}),t.jsxs("p",{children:[G.allowRemix?"允许二改":"不允许二改"," · ",G.allowRedistribute?"允许二次传播":"不允许二次传播"]}),t.jsxs("p",{children:["导出版本：",G.exportVersion]}),t.jsxs("p",{children:["Repo：",G.platforms.join("、"),G.contact&&` · ${G.contact}`]}),t.jsx("p",{children:G.bugFeedback==="welcome"?"欢迎反馈 Bug":"Bug 请自行修复处理"})]})]})]}),p&&c&&t.jsx("p",{role:"alert",children:c}),t.jsxs("footer",{children:[A&&e.kind==="chat-decoration"&&!((D=e.categories)!=null&&D.some(R=>["date","story","collaboration","journal","schedule"].includes(R)))?t.jsx("button",{type:"button",className:"is-secondary",disabled:!p||j,onClick:async()=>{if(p){m(!0),b("");try{await A.start(Mt(p.pack),p.origin)}catch(R){b(R instanceof Error?R.message:"试用失败")}finally{m(!1)}}},children:j?"准备中…":"试用"}):t.jsx("span",{children:"应用后查看实际效果"}),t.jsx("button",{type:"button",disabled:!p||j,onClick:()=>{i(),s(e)},children:"立即应用"})]})]}),document.body)}function Sa({entries:e,getUsage:n,onApply:i,onEdit:s,onExport:g,onShare:h,onDelete:S,onUpdate:_,updateHints:f,searchOpen:y=!1,title:k="我的收藏"}){const[A,j]=o.useState("");o.useEffect(()=>{y||(j(""),p(0))},[y]);const[m,p]=o.useState(0),[l,c]=o.useState(),b=e.filter(D=>D.name.toLocaleLowerCase().includes(A.trim().toLocaleLowerCase())),M=Math.max(1,Math.ceil(b.length/12)),J=Math.min(m,M-1),G=o.useRef(null),lt=D=>{var R;p(D),(R=G.current)==null||R.scrollIntoView({block:"start"})};return t.jsxs("div",{ref:G,className:"wardrobe-library",children:[y&&t.jsx("input",{autoFocus:!0,className:"wardrobe-search","aria-label":"查找本机装扮",placeholder:"搜索已收藏的装扮",value:A,onChange:D=>{j(D.target.value),p(0)}}),t.jsxs("div",{className:"wardrobe-list-caption",children:[t.jsx("h3",{children:k}),t.jsxs("span",{children:["本机 · ",b.length," 款"]})]}),t.jsx("div",{className:"wardrobe-grid",children:b.slice(J*12,J*12+12).map(D=>t.jsx(c2,{updateHints:f,getUsage:n,entry:D,onEdit:s,onShare:h,onDelete:S,onUpdate:_,onOpen:(R,E)=>c({entry:R,loaded:E})},D.id))}),!b.length&&t.jsxs("div",{className:"wardrobe-empty",children:[t.jsx("span",{children:"✧"}),t.jsx("h3",{children:A?"没有找到这款装扮":"把喜欢的装扮留在这里"}),t.jsx("p",{children:A?"换个名称试试。":"保存预设、导入文件或用分享码领取后，就能在这里预览和应用。"})]}),M>1&&t.jsxs("nav",{className:"wardrobe-pagination","aria-label":"本机装扮分页",children:[t.jsx("button",{disabled:J===0,onClick:()=>lt(J-1),children:"上一页"}),t.jsxs("span",{children:[J+1," / ",M]}),t.jsx("button",{disabled:J+1===M,onClick:()=>lt(J+1),children:"下一页"})]}),l&&t.jsx(d2,{updateHints:f,entry:l.entry,initial:l.loaded,onClose:()=>c(void 0),onApply:i,onEdit:s,onExport:g,onShare:h,onDelete:S,onUpdate:_})]})}const ve={avatarDecorationX:De.avatarDecorationX,avatarDecorationY:De.avatarDecorationY,avatarDecorationScale:De.avatarDecorationScale,avatarDecorationRotate:0};function p2(e,n,i,s=ve){if(!Number.isFinite(n)||!Number.isFinite(i)||n<=0||i<=0)throw Error("头像框图片尺寸无效");return`.sully-chat-avatar-wrap::after {
  content: ''; position: absolute; inset: auto;
  left: ${s.avatarDecorationX}%; top: ${s.avatarDecorationY}%;
  width: ${s.avatarDecorationScale*100}%; height: auto; aspect-ratio: ${n} / ${i};
  transform: translate(-50%, -50%) rotate(${s.avatarDecorationRotate}deg);
  background: url(${JSON.stringify(e)}) center / 100% 100% no-repeat;
  pointer-events: none; z-index: 2;
}
.sully-chat-message-avatar-img { border-radius: 50%; }`}function u2({css:e,disabled:n,onChange:i,onBusy:s,onError:g}){const[h,S]=o.useState(null),[_,f]=o.useState({...ve}),y=o.useRef(!0);o.useEffect(()=>(y.current=!0,()=>{y.current=!1}),[]);const[k,A]=o.useState(()=>Se(e));o.useEffect(()=>{e.trim()&&A(Se(e))},[e]);const j=(p,l,c,b=ve)=>ke(p2(p,l,c,b),k),m=h&&e===j(h.image,h.width,h.height,_);return t.jsxs(t.Fragment,{children:[t.jsxs("label",{children:["头像框给谁用",t.jsx("select",{"aria-label":"头像框给谁用",disabled:n,value:k,onChange:p=>{const l=p.target.value;A(l),i(ke(e,l))},children:lr.map(([p,l])=>t.jsx("option",{value:p,children:l},p))})]}),t.jsxs("label",{children:["选择透明头像框图片",t.jsx("input",{type:"file",accept:"image/*",disabled:n,onChange:async p=>{var b;const l=(b=p.target.files)==null?void 0:b[0];if(p.target.value="",!l)return;s(!0),g("");let c;try{if(l.size>12*1024*1024)throw Error("请选择 12 MB 以内的图片");if(!l.type.startsWith("image/"))throw Error("请上传图片文件");c=URL.createObjectURL(l);const M=new Image;if(await new Promise((lt,D)=>{M.onload=()=>lt(),M.onerror=()=>D(Error("头像框图片读取失败")),M.src=c}),!y.current)return;const{token:J}=await Do(l);if(!y.current)return;const G={image:J,width:M.naturalWidth,height:M.naturalHeight};S(G),f({...ve}),i(j(J,G.width,G.height))}catch(M){y.current&&g(M instanceof Error?M.message:"图片读取失败")}finally{c&&URL.revokeObjectURL(c),y.current&&s(!1)}}})]}),m&&t.jsxs("fieldset",{disabled:n,children:[t.jsx("legend",{children:"头像框位置与大小"}),[["avatarDecorationX","左右位置",0,100,.1],["avatarDecorationY","上下位置",0,100,.1],["avatarDecorationScale","缩放",.5,3,.01],["avatarDecorationRotate","旋转",-180,180,1]].map(([p,l,c,b,M])=>t.jsxs("label",{children:[l,"：",_[p],t.jsx("input",{"aria-label":l,type:"range",min:c,max:b,step:M,value:_[p],onChange:J=>{const G={..._,[p]:Number(J.target.value)};f(G),i(j(h.image,h.width,h.height,G))}})]},p))]})]})}function nr({preset:e,category:n}){var s;const i=o.useMemo(()=>{if(n==="whitebox"||n==="collaboration")return e;const g=n==="profile"?{profile:e.parts.profile||{customCss:""}}:n==="date"?{date:e.parts.date||{preset:"none"}}:n==="story"?{story:e.parts.story||{preset:"none"}}:n==="journal"?{journal:e.parts.journal||{preset:"original"}}:n==="schedule"?{schedule:e.parts.schedule||{preset:"original"}}:n==="psyche"?{psyche:e.parts.psyche||{styleId:"echo"}}:n==="avatar"?{bubbles:e.parts.bubbles||Ut.default,css:[...(e.parts.css||"").matchAll(ye("avatar"))].map(h=>h[0]).join(`
`)||void 0}:n==="bubbles"?{bubbles:e.parts.bubbles||Ut.default}:n==="background"?{background:e.parts.background||{image:null,style:"plain"},css:e.parts.css}:{};return{...e,parts:g}},[e,n]);return n==="sound"?t.jsxs("div",{className:"decoration-sound-thumb","aria-hidden":"true",children:[t.jsx("svg",{viewBox:"0 0 80 48",fill:"none",stroke:"currentColor",strokeWidth:"4",strokeLinecap:"round",children:t.jsx("path",{d:"M8 21v6m10-12v18m11-23v28m11-34v40m11-32v24m11-19v14m10-10v6"})}),t.jsx("small",{children:(s=e.parts.sound)!=null&&s.src&&e.parts.sound.src!=="none"?"消息提示音":"默认提示音"})]}):t.jsx("div",{className:"decoration-mini-preview","aria-hidden":"true",children:t.jsx(Aa,{data:i,compact:!0,thumbnailPart:n==="whitebox"?"full":n})})}function ko({getUsage:e,entry:n,category:i,disabled:s,onChoose:g}){const h=o.useRef(n.readLocal||n.read);h.current=n.readLocal||n.read;const[S,_]=o.useState(null),[f,y]=o.useState(!1);o.useEffect(()=>{let j=!0;return _(null),y(!1),Promise.resolve().then(()=>h.current()).then(m=>{j&&_(Mt(m))}).catch(()=>{j&&y(!0)}),()=>{j=!1}},[n.id,n.revision]);const[k,A]=o.useState("");return o.useEffect(()=>{let j=!0;return A(""),S&&e&&e(S).then(m=>{j&&A(m)}),()=>{j=!1}},[S,e]),t.jsxs("button",{className:"decoration-preset-tile","aria-label":`选择 ${n.name}`,disabled:s,onClick:g,children:[t.jsx("span",{className:"decoration-preset-tile-image","data-category":i,children:S?t.jsx(nr,{preset:S,category:i}):t.jsx("span",{className:"decoration-thumbnail-loading",children:f?"预览暂不可用":"载入预览…"})}),t.jsx("strong",{children:n.name}),k&&t.jsx("span",{className:"wardrobe-usage",children:k}),t.jsxs("small",{children:["选择这款 ",t.jsx("span",{"aria-hidden":"true",children:"↗"})]})]})}const ge=6;function h2({getUsage:e,entries:n,busy:i,error:s,onClose:g,onChoose:h,onDelete:S,onSave:_}){const f=o.useRef(null),y=o.useRef(null),[k,A]=o.useState(""),[j,m]=o.useState(0),p=o.useMemo(()=>n.filter(b=>b.name.toLocaleLowerCase().includes(k.trim().toLocaleLowerCase())),[n,k]),l=Math.max(1,Math.ceil(p.length/ge)),c=Math.min(j,l-1);return o.useEffect(()=>{var b;return(b=f.current)==null||b.showModal(),()=>{var M;return(M=f.current)==null?void 0:M.close()}},[]),o.useEffect(()=>{m(c),y.current&&(y.current.scrollTop=0)},[c,k]),t.jsxs("dialog",{ref:f,className:"outfit-collection","aria-labelledby":"outfit-collection-title",onCancel:b=>{b.preventDefault(),i||g()},children:[t.jsxs("header",{children:[t.jsxs("div",{children:[t.jsx("h2",{id:"outfit-collection-title",children:"搭配收藏"}),t.jsx("p",{children:"选中后先预览，喜欢再应用。"})]}),t.jsx("button",{disabled:i,"aria-label":"关闭搭配收藏",onClick:g,children:"×"})]}),t.jsxs("div",{className:"outfit-collection-tools",children:[t.jsx("input",{type:"search","aria-label":"搜索搭配收藏",placeholder:"搜索搭配名称",value:k,onChange:b=>{A(b.target.value),m(0)}}),t.jsx("button",{disabled:i,onClick:_,children:"保存当前搭配"})]}),t.jsxs("div",{className:"outfit-collection-count",role:"status",children:[k.trim()?`找到 ${p.length} 套`:`共 ${n.length} 套`," · 每页 ",ge," 套"]}),t.jsxs("div",{className:"outfit-collection-results",ref:y,children:[p.slice(c*ge,(c+1)*ge).map(b=>t.jsxs("article",{children:[t.jsx(ko,{getUsage:e,entry:b,category:"whitebox",disabled:i,onChoose:()=>h(b)}),t.jsx("button",{className:"outfit-collection-delete",disabled:i,"aria-label":`删除搭配 ${b.name}`,onClick:()=>S(b),children:"删除"})]},b.id)),!p.length&&t.jsx("p",{className:"outfit-collection-empty",children:k.trim()?"没有找到这套搭配，换个名称试试。":"还没有收藏。把当前喜欢的组合保存下来吧。"})]}),s&&t.jsx("p",{role:"alert",children:s}),t.jsxs("footer",{children:[t.jsx("button",{disabled:i||c===0,onClick:()=>m(c-1),children:"上一页"}),t.jsx("label",{children:t.jsx("select",{"aria-label":"跳转到搭配页",disabled:i||l===1,value:c,onChange:b=>m(Number(b.target.value)),children:Array.from({length:l},(b,M)=>t.jsxs("option",{value:M,children:["第 ",M+1," / ",l," 页"]},M))})}),t.jsx("button",{disabled:i||c===l-1,onClick:()=>m(c+1),children:"下一页"})]})]})}function f2(e,n){const[i,s]=o.useState(e);return o.useEffect(()=>{if(!n){s(e);return}const g=setTimeout(()=>s(e),300);return()=>clearTimeout(g)},[e,n]),n?i:e}const Ta=je;function jo({getUsage:e,outfits:n=[],onOutfitsChange:i,preset:s,origin:g,initialOrigins:h,originalKey:S,theme:_,sources:f,onOpenWorkshop:y,onClose:k,onSaved:A,onShareSaved:j,maker:m,characterName:p,onApply:l,onPersonalAvatarChange:c}){var Dt,va,aa,st,ea,gt,Ct,Da,Et,Oa,zt,za;const[b,M]=o.useState(()=>structuredClone(s)),[J,G]=o.useState(""),[lt,D]=o.useState(()=>h!==void 0?{...h}:Object.fromEntries(Object.keys(s.parts).map(u=>[u,g]))),[R,E]=o.useState({}),[N,Y]=o.useState("both"),[q,et]=o.useState({}),[X,F]=o.useState(!1),[I,O]=o.useState(null),[$,x]=o.useState(!1),[H,nt]=o.useState(!1),[ot,ct]=o.useState(!1),[dt,P]=o.useState(),[St,Rt]=o.useState(!1),[W,tt]=o.useState(m||"whitebox"),[ht,Yt]=o.useState(null),[xa,Ot]=o.useState(""),[da,pa]=o.useState(0),jt=!!(S&&Ya(g)),[It,Lt]=o.useState(jt),[$t,ga]=o.useState(null),[Qt,z]=o.useState(!0),[it,Xt]=o.useState(!1),[ua,mt]=o.useState(""),[Ha,Ht]=o.useState(""),Pt=o.useMemo(()=>uo(Object.values(lt)),[lt]);Ia(()=>(it||(St?Rt(!1):H?nt(!1):ot?ct(!1):X?F(!1):$?x(!1):ht?Yt(null):k()),!0),30);const Tt=!ma(Pt),Zt=Tt&&!m&&!!c,Za=u=>{const v={...Xa,...b.parts.layout,...dt,...u},V={chatAvatarLayoutManual:!0,chatAvatarPlacement:v.chatAvatarPlacement,chatAvatarVisibility:v.chatAvatarVisibility,chatSnapToEdge:v.chatSnapToEdge};c==null||c(V),P(V)},La=/\/\* sully-composer:background \*\/\n?([\s\S]*?)\/\* end-sully-composer:background \*\//,wt=Ke(b,W),ia=u=>M(v=>W==="date"||W==="story"?{...v,parts:{[W]:{preset:"novel",...v.parts[W],customCss:u}}}:W==="collaboration"?{...v,parts:{collaboration:{uiTheme:"sully",avatarMode:"theme",avatarStyle:"circle",...v.parts.collaboration,customCss:u}}}:W==="profile"?{...v,parts:{...v.parts,profile:{customCss:u}}}:W==="journal"?{...v,parts:{...v.parts,journal:{...v.parts.journal,customCss:u}}}:W==="schedule"?{...v,parts:{...v.parts,schedule:{...v.parts.schedule,customCss:u}}}:W==="bubbles"?{...v,parts:{...v.parts,bubbles:{...v.parts.bubbles||structuredClone(Ut.default),customCss:u}}}:W==="psyche"?{...v,parts:{...v.parts,psyche:{styleId:"echo",...v.parts.psyche,customCss:u}}}:W==="background"||W==="avatar"?{...v,parts:{...v.parts,css:We(v.parts.css||"",W,u)}}:{...v,parts:{...v.parts,css:u}}),ha=o.useMemo(()=>({...b,parts:{...b.parts,...J.trim()?{css:[b.parts.css,J].filter(Boolean).join(`
`)}:{}}}),[b,J]),Kt=f2(ha,!!m),ya=Zt&&dt?{...Kt,parts:{...Kt.parts,layout:{...Kt.parts.layout,...dt}}}:Kt,Na=async(u=!1,v=!1)=>{if(it)return;let V="validation";m==="whitebox"&&Ir("start"),m==="whitebox"?Qa.flushSync(()=>Xt(!0)):Xt(!0),mt("");try{if(!ma(Pt))throw Error("作者禁止二改");if(v&&Pt.allowRedistribute===!1)throw Error("作者禁止二次传播，这份作品不能投稿分享");if(!b.name.trim())throw Error("请填写预设名称");const rt=m?Ko(m,m==="whitebox"?ha.parts.css||"":wt):void 0;if(m==="avatar"&&!wt.trim())throw Error("请先选择头像框图片或填写头像框 CSS");const pt=m?Je({...ha,name:b.name.trim()},m):{...ha,name:b.name.trim()};if(m==="whitebox"&&(pt.parts.css=rt),u&&l){await l(pt,Pt);return}V="write";const{item:U,list:bt}=await fo(pt,Fa(Pt),It?S:void 0,m?void 0:"outfit");V="done",_t("save",m||"outfit"),v&&j?await j(U._libraryId):A(U,bt)}catch(rt){m==="whitebox"&&V!=="done"&&Ir(V),mt(rt instanceof Error?rt.message:"保存失败")}finally{Xt(!1)}},Jt=async u=>{var v,V,rt;if(ht){Xt(!0),mt("");try{const pt=await Vt(await u.attributionKey());if(!ma(pt))throw Error("作者禁止二改，请回到装扮库整套应用这份作品。");const U=Mt(await(u.readLocal||u.read)()),bt=Ua(U.parts.css||""),Gt=["user","ai"].filter(r=>{var C;return ht==="whitebox"&&bt.has(r==="user"?"avatar:user":"avatar:ai")||((C=U.parts.bubbles)==null?void 0:C[r].avatarDecoration)}),yt=[...Object.keys(U.parts),...bt];if(ht==="whitebox")M(r=>{var ra,wa,pe,ae,Ka;const C={...((ra=r.parts.layout)==null?void 0:ra.chatBubbleFontSize)!==void 0?{chatBubbleFontSize:r.parts.layout.chatBubbleFontSize}:{},...((wa=r.parts.layout)==null?void 0:wa.chatBubbleLineHeight)!==void 0?{chatBubbleLineHeight:r.parts.layout.chatBubbleLineHeight}:{},...((pe=r.parts.layout)==null?void 0:pe.chatEmojiSize)!==void 0?{chatEmojiSize:r.parts.layout.chatEmojiSize}:{},...((ae=r.parts.layout)==null?void 0:ae.chatHideHeaderBuffs)!==void 0?{chatHideHeaderBuffs:r.parts.layout.chatHideHeaderBuffs}:{},...((Ka=r.parts.layout)==null?void 0:Ka.chatHideToolTrace)!==void 0?{chatHideToolTrace:r.parts.layout.chatHideToolTrace}:{}},B={...r.parts,...U.parts,layout:{...Xa,...C,...U.parts.layout}};for(const la of bt)la!=="avatar:user"&&la!=="avatar:ai"&&la!=="layout"&&U.parts[la]===void 0&&delete B[la];const Q=Object.keys(U.parts).filter(la=>la!=="css"&&la!=="sound"),at=U.parts.layout&&U.parts.bubbles&&Gt.length>0;B.css=Jo(te(r.parts.css),U.parts.css||"",at?[...Q,"avatar:user","avatar:ai"]:Q);const kt=Yo(U.parts.css);kt&&U.parts.sound===void 0&&(B.sound=kt);const vt=U.parts.bubbles||Ut.default;return B.bubbles=Ve(vt,r.parts.bubbles,at?["user","ai"]:Gt),{...r,parts:B}});else if(ht==="avatar"){const r=Ke(U,"avatar"),C=["avatarDecoration","avatarDecorationX","avatarDecorationY","avatarDecorationScale","avatarDecorationRotate"];if(m)M(B=>{const Q=structuredClone(B.parts.bubbles||Ut.default);if(U.parts.bubbles)for(const at of["user","ai"])for(const kt of C)Q[at][kt]=U.parts.bubbles[at][kt];return{...B,parts:{...B.parts,...U.parts.bubbles?{bubbles:Q}:{},css:We(B.parts.css||"","avatar",r)}}});else{const B=!!((v=U.parts.bubbles)!=null&&v.user.avatarDecoration||(V=U.parts.bubbles)!=null&&V.ai.avatarDecoration);if(!r.trim()&&!B)throw Error("这份预设没有头像框");const Q=N==="both"?["user","ai"]:[N];M(at=>{let kt=at.parts.bubbles?structuredClone(at.parts.bubbles):void 0;if(r.trim()){if(kt)for(const vt of Q)for(const ra of C)delete kt[vt][ra];return{...at,parts:{...at.parts,...kt?{bubbles:kt}:{},css:Qe(Wa(at.parts.css||"",Q.map(vt=>vt==="user"?"avatar:user":"avatar:ai")),N,r)}}}if(kt=kt||structuredClone(Ut.default),U.parts.bubbles)for(const vt of Q){const ra=U.parts.bubbles[vt].avatarDecoration?U.parts.bubbles[vt]:N!=="both"?U.parts.bubbles.ai.avatarDecoration?U.parts.bubbles.ai:U.parts.bubbles.user:U.parts.bubbles[vt];for(const wa of C)ra[wa]!==void 0?kt[vt][wa]=ra[wa]:delete kt[vt][wa]}return{...at,parts:{...at.parts,bubbles:kt,css:Qe(Wa(at.parts.css||"",Q.map(vt=>vt==="user"?"avatar:user":"avatar:ai")),N,"")}}})}}else if(ht==="background"){const r=(rt=(U.parts.css||"").match(La))==null?void 0:rt[0];if(!U.parts.background&&!r)throw Error("这份预设没有聊天背景");M(C=>({...C,parts:{...C.parts,background:U.parts.background||{image:null,style:"plain"},css:[Wa(C.parts.css||"",["background"]).trim(),r].filter(Boolean).join(`
`)}}))}else if(ht==="bubbles"&&U.parts.bubbles){const r=U.parts.bubbles,C=["bubbles",...Gt.map(B=>B==="user"?"avatar:user":"avatar:ai")];M(B=>({...B,parts:{...B.parts,...B.parts.css?{css:Wa(B.parts.css,C)}:{},bubbles:Ve(r,B.parts.bubbles)}}))}else{const r=U.parts[ht];if(r===void 0)throw Error("这份预设没有对应内容");M(C=>({...C,parts:{...C.parts,...C.parts.css?{css:ht==="sound"?te(C.parts.css):Wa(C.parts.css,[ht])}:{},[ht]:r}}))}if(!m&&ht==="avatar"){D(B=>{const Q={...B};return N==="both"?(Q["avatar:user"]=pt,Q["avatar:ai"]=pt,delete Q.avatar):(Q.avatar&&(Q["avatar:user"]??(Q["avatar:user"]=Q.avatar),Q["avatar:ai"]??(Q["avatar:ai"]=Q.avatar),delete Q.avatar),Q["avatar:"+N]=pt),Q});const r=N==="both"?{user:u.name,ai:u.name}:{...q,[N]:u.name},C=r.user&&r.ai&&r.user===r.ai?r.user:[r.user?`我：${r.user}`:"",r.ai?`TA：${r.ai}`:""].filter(Boolean).join(" · ");et(r),E(B=>({...B,avatar:C||u.name}))}else D(r=>{var B,Q;const C={...r,...Object.fromEntries((ht==="whitebox"?yt:[ht]).map(at=>[at,pt]))};if(ht==="whitebox"){for(const at of["user","ai"])r.bubbles&&((B=b.parts.bubbles)!=null&&B[at].avatarDecoration)&&!Gt.includes(at)&&(C[Q="avatar:"+at]??(C[Q]=r.bubbles));yt.includes("bubbles")||delete C.bubbles,yt.includes("layout")||delete C.layout;for(const at of Gt)C["avatar:"+at]=pt;Gt.length===2&&delete C.avatar,(bt.has("background")||U.parts.background)&&delete C["background:css"]}return ht==="background"&&delete C["background:css"],C}),ht==="whitebox"?(et(r=>({...r,...Object.fromEntries(Gt.map(C=>[C,u.name]))})),E(r=>({...r,bubbles:void 0,...Object.fromEntries(yt.map(C=>[C,u.name])),...Gt.length?{avatar:u.name}:{},whitebox:u.name}))):E(r=>({...r,[ht]:u.name}));Yt(null),Ht("已加入搭配"),x(!1)}catch(pt){mt(pt instanceof Error?pt.message:"无法读取预设")}finally{Xt(!1)}}},Ca=f.filter(u=>{var v;return u.kind==="chat-decoration"&&(!ht||((v=u.categories)==null?void 0:v.includes(ht)))&&u.name.toLocaleLowerCase().includes(xa.toLocaleLowerCase())}),_a=Math.max(1,Math.ceil(Ca.length/8)),ta=Math.min(da,_a-1),ft=async u=>{Xt(!0),mt("");try{const v=await Vt(await u.attributionKey());if(!ma(v))throw Error("作者禁止二改");const V=Mt(await(u.readLocal||u.read)());M(V),G(""),D(Object.fromEntries(Object.keys(V.parts).map(pt=>[pt,v]))),E({}),et({});const rt=u.id.startsWith("local-chat-")&&Ya(v);ga(rt?{id:u.id,canUpdate:!0}:null),z(rt),x(!1),F(!1),Ht("已载入搭配，点击应用搭配后才会更改角色。")}catch(v){mt(v instanceof Error?v.message:"读取失败")}finally{Xt(!1)}};return Qa.createPortal(t.jsxs("div",{"data-dress-guide":m?void 0:"outfit",className:`decoration-draft ${m?"decoration-maker":"decoration-current"}`,role:"dialog","aria-modal":"true","aria-label":m?`${(Dt=Ta.find(([u])=>u===m))==null?void 0:Dt[1]}制作器`:"我的搭配",children:[t.jsxs("header",{children:[t.jsx("button",{"data-dress-guide":m?void 0:"outfit-back",disabled:it,onClick:k,children:"‹ 返回"}),t.jsx("strong",{children:m?`${(va=Ta.find(([u])=>u===m))==null?void 0:va[1]}制作器`:"我的搭配"}),t.jsx("button",{disabled:it||Tt,onClick:()=>Na(!m),children:it?"保存中…":m?"保存预设":"应用搭配"})]}),t.jsxs("div",{className:"decoration-composer-body",children:[t.jsxs("div",{className:"decoration-composer-preview",children:[!(it&&m==="whitebox")&&t.jsx(Aa,{data:ya,sceneScope:!m||m==="whitebox"?"all":"preset"}),(!m||m==="whitebox")&&t.jsxs("button",{className:"decoration-layout-orb",disabled:it||Tt&&!Zt,"aria-label":Zt?"调整个人头像":"调整布局","aria-expanded":ot,onClick:()=>ct(!ot),children:[t.jsxs("svg",{viewBox:"0 0 24 24","aria-hidden":"true",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",children:[t.jsx("path",{d:"M4 7h16M4 17h16"}),t.jsx("rect",{x:"7",y:"4",width:"4",height:"6",rx:"2"}),t.jsx("rect",{x:"14",y:"14",width:"4",height:"6",rx:"2"})]}),t.jsx("span",{children:Zt?"头像":"布局"})]}),ot&&t.jsxs("aside",{className:"decoration-layout-popover","aria-label":"布局浮窗",children:[t.jsxs("header",{children:[t.jsxs("div",{children:[t.jsx("strong",{children:Zt?"聊天头像":"布局微调"}),t.jsx("small",{children:Zt?`仅对 ${p||"当前角色"} 生效，点选即保存`:"边调整，边看效果"})]}),t.jsx("button",{"aria-label":"收起布局浮窗",onClick:()=>ct(!1),children:"×"})]}),t.jsx("div",{className:"decoration-layout-fields",children:Zt?t.jsx(jn,{value:ya.parts.layout||{},onChange:Za}):t.jsx(En,{theme:{..._,...Xa,...b.parts.layout},updateTheme:u=>M(v=>({...v,parts:{...v.parts,layout:{...v.parts.layout,...u}}}))})})]})]}),!m&&t.jsxs("button",{className:"decoration-side-toggle","aria-expanded":$,onClick:()=>x(!$),children:["搭配 ",t.jsx("span",{"aria-hidden":"true",children:"☷"})]}),!m&&t.jsxs("button",{className:"decoration-outfit-toggle","aria-label":"打开搭配收藏","aria-expanded":X,onClick:()=>{x(!1),ct(!1),mt(""),F(!0)},children:[t.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5","aria-hidden":"true",children:[t.jsx("path",{d:"M5 4h14v17l-7-4-7 4z"}),t.jsx("path",{d:"M9 8h6"})]}),t.jsx("span",{children:"收藏"})]}),!m&&$&&t.jsx("button",{className:"decoration-side-scrim","aria-label":"收起搭配侧栏",onClick:()=>x(!1)}),t.jsxs("aside",{className:"decoration-composer-controls","data-open":$,children:[!m&&t.jsxs("header",{className:"decoration-side-header",children:[t.jsx("strong",{children:"我的选择"}),t.jsx("button",{"aria-label":"关闭搭配侧栏",onClick:()=>x(!1),children:"×"})]}),Tt&&t.jsxs("p",{role:"status",children:["当前搭配包含禁止二改的作品。",Zt?"可点预览旁的「头像」，调整这段聊天里的头像。":"可以返回装扮库更换作品。"]}),!m&&t.jsxs("p",{className:"decoration-current-character",children:["当前角色：",p||"当前角色"," · 点选预设搭配"]}),m&&t.jsxs("label",{className:"decoration-name",children:["名称",t.jsx("input",{disabled:it,value:b.name,maxLength:60,onChange:u=>M({...b,name:u.target.value})})]}),(m==="story"||m==="date")&&j&&t.jsxs("div",{children:[t.jsx("button",{className:"decoration-save-outfit",disabled:it||Tt||Pt.allowRedistribute===!1,onClick:()=>void Na(!1,!0),children:"保存并投稿云端"}),t.jsx("p",{children:"先保存到本机，再确认作品、署名和使用规范。人工审核通过后获得分享码；公开展示需另行勾选。"})]}),jt?t.jsxs("label",{className:"decoration-update-toggle flex items-center gap-2",children:[t.jsx(Ar,{size:"sm",disabled:it,checked:It,onChange:Lt}),"更新原预设，否则另存一份"]}):m&&ma(g)&&(g.kind==="imported"?t.jsx("p",{className:"decoration-save-hint",children:"导入原件会保留，本次保存为二改副本；之后编辑该副本即可开启「更新原预设」。"}):!S&&g.kind==="legacy"?t.jsx("p",{className:"decoration-save-hint",children:"旧版收藏会保留，本次保存为新版预设；之后编辑新预设即可开启「更新原预设」。"}):null),!m&&t.jsx("button",{className:"decoration-save-outfit",disabled:it||Tt,onClick:()=>nt(!0),children:"保存当前搭配"}),!m&&t.jsx("div",{className:"decoration-current-grid",children:Ta.filter(([u])=>u!=="schedule"&&u!=="journal"&&u!=="date"&&u!=="story"&&u!=="collaboration").map(([u,v])=>t.jsxs("button",{disabled:it||Tt,onClick:()=>{Yt(u),Ot(""),pa(0),mt("")},children:[t.jsx("span",{className:"decoration-current-image",children:t.jsx(nr,{preset:ya,category:u})}),t.jsx("small",{children:R[u]||"当前使用"}),t.jsx("strong",{children:v})]},u))}),m&&t.jsxs("div",{className:"decoration-category-panel","aria-label":`${(aa=Ta.find(([u])=>u===W))==null?void 0:aa[1]}设置`,children:[t.jsxs("details",{open:!0,className:"decoration-composer-section",children:[t.jsx("summary",{children:"选择预设"}),t.jsxs("button",{className:"decoration-preset-choice",disabled:it,onClick:()=>{Yt(W),Ot(""),pa(0),mt("")},children:[t.jsx("span",{className:"decoration-selected-thumb",children:!(it&&m==="whitebox")&&t.jsx(nr,{preset:ya,category:W})}),t.jsxs("span",{className:"decoration-selected-copy",children:[t.jsx("small",{children:R[W]?"当前搭配":"效果预览"}),t.jsx("strong",{children:R[W]||`选择${(st=Ta.find(([u])=>u===W))==null?void 0:st[1]}预设`}),t.jsx("em",{children:"点开挑选更多款式"})]}),t.jsx("span",{className:"decoration-choice-arrow","aria-hidden":"true",children:"›"})]})]}),t.jsxs("details",{open:!0,className:"decoration-composer-section",children:[t.jsx("summary",{children:W==="date"||W==="story"?"阅读样式":W==="sound"?"制作提示音":`${(ea=Ta.find(([u])=>u===W))==null?void 0:ea[1]} CSS`}),W==="collaboration"&&t.jsxs(t.Fragment,{children:[t.jsx("p",{children:"全局协同工作外观，不含任务记录、上传文件或 API 配置。"}),t.jsxs("label",{children:["基础主题",t.jsx("select",{value:((gt=b.parts.collaboration)==null?void 0:gt.uiTheme)||"sully",onChange:u=>M(v=>({...v,parts:{collaboration:{customCss:"",avatarMode:"theme",avatarStyle:"circle",...v.parts.collaboration,uiTheme:u.target.value}}})),children:ao.map(u=>t.jsx("option",{value:u.id,children:u.label},u.id))})]})]}),W==="journal"&&t.jsxs("label",{children:["日记主题",t.jsx("select",{"aria-label":"日记主题",value:((Ct=b.parts.journal)==null?void 0:Ct.preset)||"original",onChange:u=>M(v=>({...v,parts:{...v.parts,journal:{...v.parts.journal,preset:u.target.value}}})),children:io.map(u=>t.jsx("option",{value:u.id,children:u.name},u.id))})]}),W==="schedule"&&t.jsxs("div",{children:[t.jsx("p",{children:"全局样式：同步桌面组件与聊天日程表，不更改日程内容。"}),t.jsxs("label",{children:["日程配色",t.jsxs("select",{"aria-label":"日程配色",value:((Da=b.parts.schedule)==null?void 0:Da.preset)||"original",onChange:u=>M(v=>({...v,parts:{...v.parts,schedule:{...v.parts.schedule,preset:u.target.value}}})),children:[lo.map(u=>t.jsx("option",{value:u.id,children:u.name},u.id)),t.jsx("option",{value:"custom",children:"自定义配色"})]})]}),((Et=b.parts.schedule)==null?void 0:Et.preset)==="custom"&&["background","textColor","accentColor"].map((u,v)=>{var V;return t.jsxs("label",{children:[["背景（颜色或渐变）","文字颜色","强调色"][v],t.jsx("input",{value:((V=b.parts.schedule)==null?void 0:V[u])||"",onChange:rt=>M(pt=>({...pt,parts:{...pt.parts,schedule:{...pt.parts.schedule,[u]:rt.target.value}}}))})]},u)})]}),(W==="date"||W==="story")&&t.jsxs("label",{children:["阅读样式",t.jsx("select",{value:((Oa=b.parts[W])==null?void 0:Oa.preset)||"none",onChange:u=>M(v=>({...v,parts:{[W]:{...v.parts[W],preset:u.target.value}}})),children:eo.map(u=>t.jsx("option",{value:u.id,children:u.name},u.id))}),t.jsx("small",{children:"选择阅读底稿后，可在下方编写 CSS；「无」恢复原界面。"})]}),W==="sound"?t.jsx(Sn,{sound:b.parts.sound||null,bound:!1,showBind:!1,onChangeSound:u=>M(v=>({...v,parts:{...v.parts,sound:u}})),onChangeBound:()=>{}}):t.jsxs(t.Fragment,{children:[t.jsx("button",{onClick:async()=>{try{await navigator.clipboard.writeText(Zo(W)),Ht("已复制当前分类提示词")}catch{mt("复制失败")}},children:"复制 AI 提示词"}),W==="avatar"&&t.jsx(u2,{css:wt,disabled:it,onChange:ia,onBusy:Xt,onError:mt}),W==="background"&&t.jsxs("label",{children:["选择壁纸",t.jsx("input",{type:"file",accept:"image/*",disabled:it,onChange:async u=>{var V;const v=(V=u.target.files)==null?void 0:V[0];if(v)try{if(v.size>12*1024*1024)throw Error("请选择 12 MB 以内的图片");const{blobToDataUrl:rt}=await de(async()=>{const{blobToDataUrl:U}=await import("./useLocalBackHandler-B7_g9Uxu.js").then(bt=>bt.ch);return{blobToDataUrl:U}},__vite__mapDeps([3,4,1,5]),import.meta.url),pt=await rt(v);M(U=>{var bt;return{...U,parts:{...U.parts,background:{image:pt,style:((bt=U.parts.background)==null?void 0:bt.style)||"plain"}}}})}catch(rt){mt(rt instanceof Error?rt.message:"图片读取失败")}}})]}),W==="profile"&&t.jsxs("details",{children:[t.jsx("summary",{children:"名片选择器"}),t.jsx("code",{style:{whiteSpace:"pre-wrap",overflowWrap:"anywhere"},children:Oo.join(`
`)})]}),t.jsx(Rr,{disabled:it,"aria-label":`${(zt=Ta.find(([u])=>u===W))==null?void 0:zt[1]} CSS`,spellCheck:!1,value:wt,onChange:ia,placeholder:W==="psyche"?".sully-psyche-card { }":W==="background"?".sully-chat-root { background: #f5f5f5; }":"在这里编写或粘贴 CSS"}),W==="whitebox"&&t.jsxs("div",{className:"decoration-extra-css",children:[t.jsx("span",{className:"decoration-extra-css-title",children:"追加 CSS"}),t.jsx(Rr,{disabled:it,"aria-label":"追加 CSS",spellCheck:!1,value:J,onChange:G})]})]})]})]},W),Pt.credit&&t.jsxs("p",{children:["来源署名：",Pt.credit]}),ua&&t.jsx("p",{role:"alert",children:ua}),Ha&&t.jsx("p",{role:"status",children:Ha})]})]}),!m&&X&&t.jsx(h2,{getUsage:e,entries:n,busy:it,error:ua,onClose:()=>F(!1),onChoose:u=>void ft(u),onDelete:O,onSave:()=>nt(!0)}),I&&t.jsx(Ra,{title:"删除这套搭配？",confirm:"删除",danger:!0,onClose:()=>O(null),onConfirm:async()=>{await ho(I.id),await(i==null?void 0:i())},children:t.jsx("p",{children:"只移除搭配收藏，已应用的效果和各部件原件会保留。"})}),H&&t.jsxs(Ra,{title:"保存当前搭配",confirm:"保存到搭配栏",onClose:()=>nt(!1),onConfirm:async()=>{if(!ma(Pt))throw Error("作者禁止二改");if(!b.name.trim())throw Error("请填写搭配名称");const u={...ha,name:b.name.trim()};await se(u,Fa(Pt),$t!=null&&$t.canUpdate&&Qt?$t.id:void 0,"outfit"),_t("save","outfit"),await(i==null?void 0:i()),Ht($t!=null&&$t.canUpdate&&Qt?"已更新原搭配":"已保存到搭配栏")},children:[t.jsx("p",{children:"保存这次组合，下次可以整套应用。"}),t.jsxs("label",{children:["搭配名称",t.jsx("input",{"aria-label":"搭配名称",maxLength:60,value:b.name,onChange:u=>M({...b,name:u.target.value})})]}),($t==null?void 0:$t.canUpdate)&&t.jsxs("label",{className:"flex items-center gap-2 mt-2",children:[t.jsx(Ar,{size:"sm",disabled:it,checked:Qt,onChange:z}),"更新原搭配，否则另存一份"]})]}),St&&t.jsx(jo,{preset:Je({...b,name:"当前心象"},"psyche"),origin:Pt,theme:_,sources:f,maker:"psyche",onOpenWorkshop:y,onClose:()=>Rt(!1),onSaved:u=>{M(v=>({...v,parts:{...v.parts,...v.parts.css?{css:Wa(v.parts.css,["psyche"])}:{},psyche:u.parts.psyche}})),Rt(!1),Yt(null),i==null||i().catch(()=>mt("心象已保存，预设库刷新失败，请重新打开。")),Ht("心象已保存到预设库；应用搭配后更新角色。")}}),ht&&t.jsx("div",{className:"decoration-shelf-overlay",children:t.jsxs("section",{role:"dialog","aria-modal":"true","aria-label":"选择搭配预设",children:[t.jsxs("header",{children:[t.jsx("strong",{children:(za=Ta.find(([u])=>u===ht))==null?void 0:za[1]}),t.jsx("button",{disabled:it,onClick:()=>Yt(null),children:"关闭"})]}),!m&&ht==="avatar"&&t.jsx("div",{className:"decoration-avatar-target",role:"group","aria-label":"头像框给谁用",children:lr.map(([u,v])=>t.jsx("button",{type:"button",disabled:it,"aria-pressed":N===u,onClick:()=>Y(u),children:v},u))}),!m&&ht==="psyche"&&t.jsx("button",{disabled:it||Tt,onClick:()=>Rt(!0),children:"编辑并另存当前心象"}),t.jsx("input",{type:"search","aria-label":"搜索搭配预设",placeholder:"搜索预设名称",value:xa,onChange:u=>{Ot(u.target.value),pa(0)}}),t.jsxs("div",{className:"decoration-shelf-results decoration-shelf-grid",children:[Ca.slice(ta*8,ta*8+8).map(u=>t.jsx(ko,{getUsage:e,entry:u,category:ht,disabled:it,onChoose:()=>{Jt(u)}},u.id)),!Ca.length&&t.jsx("p",{children:"暂无对应预设，请先在装扮库导入或保存。"})]}),ua&&t.jsx("p",{role:"alert",children:ua}),t.jsxs("footer",{children:[t.jsx("button",{disabled:it||ta===0,onClick:()=>pa(ta-1),children:"上一页"}),t.jsxs("span",{children:[ta+1," / ",_a]}),t.jsx("button",{disabled:it||ta+1>=_a,onClick:()=>pa(ta+1),children:"下一页"})]})]})})]}),document.body)}const b2=o.lazy(()=>de(()=>import("./BeautyCatalog-hFk8KMc9.js"),__vite__mapDeps([15,1,3,4,5,2,6,7,8,9,10,11,12,13,14,16,17]),import.meta.url)),m2=o.lazy(()=>de(()=>import("./BubbleMaker-D7vZ9s2B.js"),__vite__mapDeps([18,1,19,16,9,3,4,5,2,6,7,8,10,11,12,13,14,17]),import.meta.url)),qe=(e,n,i)=>Mt({format:"sullyos-chat-decoration",version:1,name:n,parts:{[e]:i||{preset:"original"}}}),$e=sr();function x2({presets:e,onExport:n,onImport:i,onBusyChange:s,onBack:g,targetCharacterId:h,onCustomize:S,onApplied:_,onCollaborationApplied:f,createDraft:y,onOpenWorkshop:k,initialMaker:A,initialCategory:j,onTrial:m,trialActive:p}){var gr,yr,Cr,vr;const{characters:l,activeCharacterId:c,theme:b,updateTheme:M,customIcons:J,setCustomIcon:G,deleteAppearancePreset:lt,removeCustomTheme:D,replaceAppearancePreset:R,customThemes:E=[],applyAppearancePreset:N,addCustomTheme:Y,updateCharacter:q,setActiveCharacterId:et,openApp:X,closeApp:F}=Xo(),I=h||j==="date"||j==="story"||j==="collaboration"?"chat":"appearance",O=l2(),$=o.useRef(!1);o.useEffect(()=>{$.current||($.current=!0,_t("library",I==="chat"?"chat":"appearance"),A&&_t("maker",A))},[]);const x=tn()!==null,[H,nt]=o.useState(()=>!A&&h&&Un()?0:null),ot=()=>{Qn(),nt(null)},[ct,dt]=o.useState(null),[P,St]=o.useState(null);so(!!P);const[Rt,W]=o.useState(h||c||((gr=l[0])==null?void 0:gr.id)||""),tt=l.find(a=>a.id===Rt),[ht,Yt]=o.useState();o.useEffect(()=>{let a=!0;return ze.loadSettings().then(d=>{a&&Yt(Va(d))}).catch(()=>{}),()=>{a=!1}},[]);const xa=async a=>{const d={...Va(a),customCss:await Fo(a.customCss)};await ze.applyAppearance(d),Yt(d),f==null||f(d)},Ot=o.useMemo(()=>Ln(b,tt,[...E,...Object.values(Ut)].find(a=>a.id===((tt==null?void 0:tt.bubbleStyle)||b.chatDefaultBubbleStyle||"default"))||Ut.default,J,void 0,ht),[b,tt,E,J,ht]),[da,pa]=o.useState("both");o.useEffect(()=>{ha({}),(P==null?void 0:P.kind)==="chat-decoration"&&pa(Se(P.preset.parts.css||""))},[P]);const[jt,It]=o.useState(!1),[Lt,$t]=o.useState(!1),[ga,Qt]=o.useState(""),[z,it]=o.useState(()=>j||A||(h?"all":sn()||"all")),[Xt,ua]=o.useState(!1),[mt,Ha]=o.useState("file"),Ht=mt==="code"&&!$e?"file":mt,[Pt,Tt]=o.useState(""),[Zt,Za]=o.useState(null),[La,wt]=o.useState({}),[ia,ha]=o.useState({}),[Kt,ya]=o.useState(null),Na=a=>{const d=e.find(w=>w.id===a);return d&&{type:"sully_appearance_preset",...d}},[Jt,Ca]=o.useState(),[_a,ta]=o.useState(()=>{try{return JSON.parse(localStorage.getItem("sully-beauty-author-defaults-v1")||"{}").credit||""}catch{return""}}),[ft,Dt]=o.useState(()=>ln()?"receive":"library");o.useEffect(()=>{Cn(),h||vn()},[]);const[va,aa]=o.useState([]),[st,ea]=o.useState([]);o.useEffect(()=>{let a=!0;return Po(Nt).then(d=>{a&&Array.isArray(d)&&ea(d.filter(w=>typeof w.code=="string").map(w=>Mt({format:"sullyos-chat-decoration",version:1,name:w.name||"白框预设",parts:{css:w.code}})))}).catch(()=>Et("旧版白框预设读取失败")),()=>{a=!1}},[]);const[gt,Ct]=o.useState(!1),[Da,Et]=o.useState(""),[Oa,zt]=o.useState(""),za=async()=>{Ct(!0),s(!0),Et("");try{if(z==="collaboration")await xa(Va({})),await Nt.saveAsset("decoration_global_collaboration","");else if(z==="story")await M({storyAppearance:{preset:"none"}});else if(z==="date"&&tt)await q(tt.id,{dateAppearance:{preset:"none"}});else if(z==="schedule")await M({scheduleCardAppearance:{preset:"original",customCss:""}});else if(z==="journal")await M({journalAppearance:{preset:"original",customCss:""}});else if(z==="appearance"){await M({...dn,wallpaper:cn,skin:"default",darkMode:!1,launcherWidgets:{},desktopDecorations:[],customFont:"",preserveCustomIconOutlines:!1,nowPlayingWidgetLight:!0});for(const a of Object.keys(J))await G(a,void 0)}else if(tt){const a=[...E,...Object.values(Ut)].find(K=>K.id===(tt.bubbleStyle||b.chatDefaultBubbleStyle||"default"))||Ut.default,d=await Nt.getAsset("decoration_slots_"+tt.id),w=d?JSON.parse(d):{},T=w["whitebox:background"]||w.css,ut=z==="background"&&tt.chatWhiteboxBackground===void 0&&T?await zn(T,[...[...await xe(),...st].map(K=>()=>K),...$r.map(K=>K.read)]):void 0,Z=a2(z,tt,b,a,ut);Z.bubble&&(await Y(Z.bubble),await $a("bubble-"+Z.bubble.id,Fa(await Vt("bubble-"+a.id)))),await q(tt.id,Z.character),d?(z==="avatar"?(delete w["css:avatar"],delete w["css:avatar:user"],delete w["css:avatar:ai"]):z==="background"?(delete w.background,delete w["css:background"],T&&(ut||w["whitebox:background"])&&Z.character.chatWhiteboxBackground&&(w["whitebox:background"]=T,w.background=T,Z.character.chatWhiteboxBackground.css&&(w["css:background"]=T))):z==="whitebox"?(delete w["whitebox:background"],delete w.css,delete w.layout,delete w["css:avatar"],delete w["css:avatar:user"],delete w["css:avatar:ai"],delete w["css:background"]):delete w[z],await Nt.saveAsset("decoration_slots_"+tt.id,JSON.stringify(w)),Object.keys(w).length||await Nt.saveAsset("decoration_applied_"+tt.id,"")):z==="whitebox"&&await Nt.saveAsset("decoration_applied_"+tt.id,"")}zt(z==="avatar"?"已摘下当前角色的头像框":"已恢复本分类默认样式")}catch(a){Et(a instanceof Error?a.message:"恢复装扮失败")}finally{Ct(!1),s(!1)}},[u,v]=o.useState(!1),[V,rt]=o.useState(null),[pt,U]=o.useState(null),[bt,Gt]=o.useState(null),[yt,r]=o.useState(()=>A?{preset:Nr(A),origin:{kind:"self"},maker:A}:null),C=a=>{_t("maker",a),r({preset:Nr(a),origin:{kind:"self"},maker:a})},B=async()=>aa(await xe()),Q=async a=>{Ct(!0),s(!0),Et("");try{const d=await a.attributionKey(),w=await Vt(d);if(!ma(w))throw Error("作者禁止二改，这份作品已锁定编辑");if(a.kind==="appearance"){Gt({entry:a,name:a.name,origin:w,useCurrent:!1});return}const T=Mt(await(a.readLocal||a.read)()),ut=Oe(T).filter(K=>K!=="chat"),Z=ut.length===1?ut[0]:"whitebox";r({preset:Je(T,Z),origin:w,originalKey:a.id.startsWith("local-chat-")?d:void 0,originalEntryId:a.id,maker:Z})}catch(d){Et(d instanceof Error?d.message:"无法打开编辑")}finally{Ct(!1),s(!1)}},at=async()=>{Ct(!0),Et("");try{if(!tt)throw Error("请先选择角色");const a=await Nt.getAsset("decoration_applied_"+Rt),d=await Nt.getAsset("decoration_slots_"+Rt),w=d?JSON.parse(d):null,T=w?Object.fromEntries(await Promise.all(Object.entries(w).flatMap(([xt,Bt])=>xt==="whitebox:background"?[]:(xt==="css:avatar"?["avatar:user","avatar:ai"]:xt.startsWith("css:avatar:")?["avatar:"+xt.slice(11)]:xt==="css:background"?["background:css"]:[xt]).map(async Ea=>[Ea,await Vt(Bt)])))):void 0,ut=T!==void 0?uo(Object.values(T)):a?await Vt(a):{kind:"self"},Z=tt.bubbleStyle||b.chatDefaultBubbleStyle||"default",K=await pn(`${tt.name}的搭配`,b,tt,E.find(xt=>xt.id===Z)||Ut[Z]||Ut.default);r({preset:K,origin:ut,initialOrigins:T}),H!==null&&nt(2)}catch(a){Et(a instanceof Error?a.message:"无法创建草稿")}finally{Ct(!1)}},kt=async a=>{var d;Ct(!0),s(!0),Et(""),It(!1),Qt("");try{if(a.size>40*1024*1024)throw Error("文件超过 40 MB，请精简素材后重试");const w=new Uint8Array(await a.arrayBuffer()),T=un(w)&&hn(w)?fn(w):null;if((T==null?void 0:T.metadata.kind)==="appearance"){const Ea=await i(new File([new Uint8Array(T.payload)],T.metadata.fileName,{type:T.metadata.mimeType}));St({kind:"appearance",id:Ea,name:T.metadata.title}),_t("import","image");return}const ut=T?new TextDecoder().decode(T.payload):/\.(css|txt)$/i.test(a.name)?await a.text():null;if(ut&&Mn(ut)){Ca({text:ut,name:(T==null?void 0:T.metadata.title)||a.name.replace(/\.[^.]+$/,"")}),Dt("receive");return}const Z=T?new TextDecoder().decode(T.payload):/\.(json|txt|css)$/i.test(a.name)?await a.text():null;if(Z&&co(Z)){Ca({text:Z,name:"旧版白框合集"}),Dt("receive");return}const K=/\.json$/i.test(a.name)&&((d=JSON.parse(await a.text()))==null?void 0:d.type)==="sully_appearance_preset";if(/\.zip$/i.test(a.name)||K){const Ea=await i(a);St({kind:"appearance",id:Ea,name:a.name}),_t("import","file");return}const xt=await bn(a),Bt=xt.kind==="preset"?xt.preset:{format:"sullyos-chat-decoration",version:1,name:xt.name,parts:{background:{image:xt.image,style:"plain"}}};let qt={kind:"imported"};if(T||/\.json$/i.test(a.name))try{qt=Bn(JSON.parse(T?new TextDecoder().decode(T.payload):await a.text()))}catch{}await se(Bt,qt),await B(),St({kind:"chat-decoration",preset:Bt,name:Bt.name}),_t("import",T?"image":"file")}catch(w){Et(w instanceof Error?w.message:"导入失败")}finally{Ct(!1),s(!1)}},vt=async(a,d=!1,w=!1,T={})=>{var ut,Z;Ct(!0),s(!0),Et("");try{const K=await Vt(await a.attributionKey());if(K.allowRedistribute===!1)throw Error("作者禁止二次传播，这份作品不能导出分享");const xt=K.credit||_a.trim();if(!xt)throw Error("请先填写分享署名");const Bt={kind:K.kind,credit:xt,allowRemix:K.allowRemix,allowRedistribute:K.allowRedistribute};let qt,Ea=".json";if(w){const Ga=Mt(await a.read()),ca=((ut=a.categories)==null?void 0:ut.filter(qa=>qa!=="chat")[0])||"whitebox",Ft=Ke(Ga,ca);if(!(Ft!=null&&Ft.trim()))throw Error("这份装扮没有可单独复制的 CSS，请使用文件或图片分享");await navigator.clipboard.writeText(An(Ft,{...Bt,name:a.name,category:ca,...ca==="date"||ca==="story"?{readingPreset:(Z=Ga.parts[ca])==null?void 0:Z.preset}:{}})),zt("已复制带署名的 CSS（仅样式，完整素材请用文件分享）"),_t("share","css");return}if(a.kind==="appearance"){const{default:Ga}=await de(async()=>{const{default:fe}=await import("./vendor-zJ12PYBO.js").then(L=>L.l);return{default:fe}},__vite__mapDeps([6,1,4]),import.meta.url),ca=await Ga.loadAsync(await n(a.id)),Ft=ca.file("preset.json");if(!Ft)throw Error("主题文件缺少预设信息");const qa=le(JSON.parse(await Ft.async("string")),T);ca.file("preset.json",JSON.stringify({...qa,beautyOrigin:Bt})),qt=await ca.generateAsync({type:"blob"}),Ea=".zip",Ma("按内容导出外观预设",zr(Na(a.id),T,"share"))}else qt=JSON.stringify({...await be(Mt(le(await a.read(),T))),beautyOrigin:Bt},null,2);_t("share",d?"image":"file"),await mn({blob:typeof qt=="string"?new Blob([qt],{type:"application/json"}):qt,fileName:xn(a.name)+Ea,...d?{card:{kind:a.kind==="appearance"?"appearance":"chat-decoration",title:a.name,author:xt,restrictions:K.allowRemix===!1?"禁止二改":void 0}}:{}})}catch(K){Et(K instanceof Error?K.message:"导出失败")}finally{Ct(!1),s(!1)}};o.useEffect(()=>{let a=!0;return xe().then(d=>{a&&aa(d)}).catch(()=>{a&&Et("美化预设读取失败，请重新打开此页。")}),()=>{a=!1}},[]);const ra=async(a,d)=>{if(d.kind==="appearance"){const ut=await i(new File([JSON.stringify(a)],"beauty-preset.json",{type:"application/json"}));return await yn(ut,d),{kind:"appearance",id:ut,name:a.name}}const w=Mt(a),{list:T}=await fo(w,{kind:"imported",share:d});return aa(T),{kind:"chat-decoration",preset:w,name:w.name}},wa=async(a,d)=>{const w=await ra(a,d);Qt(""),it(w.kind==="appearance"&&!h?"appearance":"all"),w.kind==="chat-decoration"&&It(!1),St(w)},pe=async(a,d)=>{await ra(a,d),_t("import","catalog")},ae=async(a,d,w,T)=>{const ut=a.parts.layout&&a.parts.css===void 0?{...a,parts:{...a.parts,css:""}}:a,Z=Object.keys(ut.parts),K=[...E,...Object.values(Ut)];return{...await e2(ut,Z,d,b,K,w,Bt=>E.some(qt=>qt.id===Bt)?Vt("bubble-"+Bt):Promise.resolve({kind:"builtin"}),T),appliedPreset:ut}},Ka=async(a,d,w,T)=>{var Ga,ca;const ut=Ce(a)&&!Te(a)?Br(a,T):a,Z=await Pa(a),{appliedPreset:K,prepared:xt,bubbles:Bt,bubbleOrigins:qt}=await ae(ut,d,w,"apply"),Ea=Object.keys(K.parts);for(const Ft of Bt)await Y(Ft),await $a("bubble-"+Ft.id,qt.get(Ft.id)||w);for(const{character:Ft,changes:qa}of xt){await q(Ft.id,qa.character),await Nt.saveAsset("decoration_applied_"+Ft.id,Z);const fe=await Nt.getAsset("decoration_slots_"+Ft.id),L=fe?JSON.parse(fe):{};!L["whitebox:background"]&&L.css&&(L.background===L.css||L["css:background"]===L.css)&&(L["whitebox:background"]=L.css);const Ba=K.parts.css,ee=Ba?[...Ba.matchAll(/\/\* sully-composer:(avatar|background) \*\/[\s\S]*?\/\* end-sully-composer:\1 \*\//g)]:[],Bo=Ba?Ba.replace(/\/\* sully-composer:(avatar|background) \*\/[\s\S]*?\/\* end-sully-composer:\1 \*\//g,"").trim():"",_e=!!(K.parts.layout||Bo||Object.keys(K.parts).filter(oa=>oa!=="css").length>1),Ro=!_e&&ee.length>0;if(_e&&Ba!==void 0){const oa=Ua(qa.character.chromeCustomCss||"");delete L.layout,qa.character.chatWhiteboxBackground===null&&(L.background===L["whitebox:background"]&&delete L.background,delete L["whitebox:background"]),oa.has("background")||delete L["css:background"];for(const At of["user","ai"])oa.has(`avatar:${At}`)||delete L["css:avatar:"+At];if(!oa.has("avatar:user")&&!oa.has("avatar:ai")&&delete L["css:avatar"],L.bubbles){const At=E.find(Wt=>Wt.id===(Ft.bubbleStyle||b.chatDefaultBubbleStyle));for(const Wt of["user","ai"])At!=null&&At[Wt].avatarDecoration&&!oa.has(`avatar:${Wt}`)&&!((Ga=K.parts.bubbles)!=null&&Ga[Wt].avatarDecoration)&&(L["css:avatar:"+Wt]=L.bubbles);delete L.bubbles}}_e&&(K.parts.background||Ua(Ba||"").has("background"))&&(L["whitebox:background"]=Z);for(const oa of Ea)if(oa==="css"&&Ro){if(ee.some(At=>At[1]==="background")&&(L["css:background"]=Z),ee.some(At=>At[1]==="avatar")){const At=ce(Ba);At.shared?(L["css:avatar:user"]=Z,L["css:avatar:ai"]=Z,delete L["css:avatar"]):(L["css:avatar"]&&(L["css:avatar:user"]??(L["css:avatar:user"]=L["css:avatar"]),L["css:avatar:ai"]??(L["css:avatar:ai"]=L["css:avatar"]),delete L["css:avatar"]),At.user&&(L["css:avatar:user"]=Z),At.ai&&(L["css:avatar:ai"]=Z))}}else{if(L[oa]=Z,oa==="css"){const At=Ua(Ba||"");if(L["css:avatar"]){for(const Wt of["user","ai"])L[ca="css:avatar:"+Wt]??(L[ca]=L["css:avatar"]);delete L["css:avatar"]}K.parts.layout&&K.parts.bubbles&&ee.some(Wt=>Wt[1]==="avatar")&&(delete L["css:avatar:user"],delete L["css:avatar:ai"]);for(const Wt of At)Wt.startsWith("avatar:")?L["css:"+Wt]=Z:Wt==="background"?(L["css:background"]=Z,L.background=Z):L[Wt]=Z}if(oa==="background"&&!ee.some(At=>At[1]==="background")&&!Ua(Ba||"").has("background")&&delete L["css:background"],oa==="bubbles"&&!K.parts.css&&!K.parts.layout&&K.parts.bubbles)for(const At of["user","ai"])K.parts.bubbles[At].avatarDecoration&&(L["css:avatar"]&&(L["css:avatar:user"]??(L["css:avatar:user"]=L["css:avatar"]),L["css:avatar:ai"]??(L["css:avatar:ai"]=L["css:avatar"]),delete L["css:avatar"]),delete L["css:avatar:"+At])}await Nt.saveAsset("decoration_slots_"+Ft.id,JSON.stringify(L)),await Fe(Z,"chat:"+Ft.id)}},la=o.useRef({characters:l,applyToCharacters:Ka});la.current={characters:l,applyToCharacters:Ka};const ue=o.useRef(!1);o.useEffect(()=>(ue.current=!0,()=>{ue.current=!1}),[]);const cr=m?{active:!!p,start:async(a,d,w)=>{if(!m||!tt)throw Error("请选择试用角色");const T=Se(a.parts.css||""),ut=Ce(a)&&!Te(a)?Br(a,T):a,{prepared:Z,bubbles:K}=await ae(ut,[tt],d,"trial");if(!ue.current)return;const xt=Z[0].changes.character;m({characterId:tt.id,patch:xt,bubble:K.find(Bt=>Bt.id===xt.bubbleStyle),showProfile:!!a.parts.profile&&Object.keys(a.parts).length===1,commit:async()=>{await(w==null?void 0:w());const Bt=la.current.characters.find(qt=>qt.id===tt.id);if(!Bt||!ue.current)throw Error("试用角色已切换，请重新打开预览");await $a(await Pa(a),d),await la.current.applyToCharacters(a,[Bt],d,T),_t("apply","chat")}})}}:null,Eo=async()=>{if(!(!P||Lt)){$t(!0),s(!0),Qt("");try{if(P.kind==="appearance"){const a=Na(P.id);await N(P.id,ia),Ma("按内容应用外观预设",zr(a,ia,"apply")),_==null||_(),F()}else if(P.preset.parts.collaboration){await xa(P.preset.parts.collaboration);const a=await Pa(P.preset);await Nt.saveAsset("decoration_global_collaboration",a),await Fe(a,"collaboration"),zt("已应用到协同工作，所有协同窗口共用此外观")}else if(P.preset.parts.story)await M({storyAppearance:{...P.preset.parts.story,name:P.name}}),zt("已应用剧情界面美化");else if(me(P.preset)){const a=Mt(P.preset).parts;await M({...a.schedule?{scheduleCardAppearance:a.schedule}:{},...a.journal?{journalAppearance:a.journal}:{}});const d=await Pa(P.preset);for(const w of["schedule","journal"])a[w]&&(await Nt.saveAsset("decoration_global_"+w,d),await Fe(d,"appearance:"+w));zt("已同步全局 App 样式，内容保持不变")}else{const a=jt?l:l.filter(w=>w.id===Rt);if(!a.length)throw Error("请选择要应用的角色");const d=await Vt(await Pa(P.preset));await Ka(P.preset,a,d,da),zt(jt?`已应用到全部 ${a.length} 个角色`:`已应用给 ${a[0].name}`)}P.kind==="chat-decoration"&&P.builtinSilverHalo&&Ma("应用内置银晕白框"),_t("apply",P.kind==="appearance"?"appearance":P.preset.parts.collaboration?"collaboration":me(P.preset)?P.preset.parts.schedule?"schedule":"journal":"chat"),St(null)}catch(a){Qt(a instanceof Error?a.message:"应用失败，请重试")}finally{$t(!1),s(!1)}}},he=[...e.map(a=>({id:a.id,bindingId:a.id,name:a.name,kind:"appearance",categories:["appearance"],contents:"作者保存的桌面主题与搭配",revision:a,attributionKey:async()=>a.id,read:async()=>ro(new File([await n(a.id)],"preset.zip"),"appearance")})),...va.map(a=>({id:a._libraryId,bindingId:a._libraryId,name:a.name,kind:"chat-decoration",categories:Oe(a),contents:_r(a),revision:a,attributionKey:async()=>a._libraryId,readLocal:async()=>a,read:async()=>be(a),readCurrent:async()=>{const d=(await xe()).find(w=>w._libraryId===a._libraryId);if(!d)throw Error("原装扮已删除");return be(d)}})),...st.map((a,d)=>({id:`legacy-${d}`,name:a.name,kind:"chat-decoration",categories:Oe(a),contents:_r(a),revision:a,attributionKey:()=>Pa(a),read:async()=>a})),...E.map(a=>({id:"bubble-"+a.id,bindingId:"bubble-"+a.id,name:a.name,kind:"chat-decoration",categories:["bubbles"],contents:"聊天气泡",revision:a,attributionKey:async()=>"bubble-"+a.id,read:()=>Ue(a)}))],Me=$r.map(a=>({id:a.id,name:a.name,kind:"chat-decoration",categories:["chat","whitebox"],contents:"完整聊天装扮 · 布局、气泡、背景与心象",attributionKey:async()=>"",read:async()=>a.read()})),dr=Object.values(Ut).map(a=>({id:"builtin-bubble-"+a.id,name:a.name,kind:"chat-decoration",categories:["bubbles"],contents:"聊天气泡",attributionKey:async()=>"",read:async()=>Mt({format:"sullyos-chat-decoration",version:1,name:a.name,parts:{bubbles:structuredClone(a)}})})),pr=[{src:"none",label:"静音（默认）"},...Object.entries(an).map(([a,d])=>({src:a,label:d.label}))].map(a=>({id:"builtin-sound-"+a.src,name:a.label,kind:"chat-decoration",categories:["sound"],contents:"消息提示音",attributionKey:async()=>"",read:async()=>Mt({format:"sullyos-chat-decoration",version:1,name:a.label,parts:{sound:{src:a.src,volume:.6}}})})),So=en.map(a=>({id:a.id,name:a.name,kind:"appearance",categories:["appearance"],contents:"紫色星光壁纸、桌面图标与小组件，含彼方和热点图标",attributionKey:async()=>"",read:async()=>structuredClone(a)})),ur=Xn.map(({id:a,name:d,customCss:w})=>({id:"profile-"+a,name:d,kind:"chat-decoration",categories:["profile"],contents:"角色名片",attributionKey:async()=>"",read:async()=>Mt({format:"sullyos-chat-decoration",version:1,name:d,parts:{profile:{customCss:w}}})})),hr=t2.filter(a=>a.id!=="custom").map(a=>({id:"psyche-"+a.id,name:a.name,kind:"chat-decoration",categories:["psyche"],contents:a.sub,attributionKey:async()=>"",read:async()=>({format:"sullyos-chat-decoration",version:1,name:a.name,parts:{psyche:{styleId:a.id,customCss:""}}})})),Ae=he,Ne=new Set(va.filter(a=>a._collection==="outfit").map(a=>a._libraryId)),Mo=he.filter(a=>Ne.has(a.id)),Ao=he.filter(a=>!Ne.has(a.id)&&Pe(a.categories,I)),No=ao.map(a=>({id:"collaboration-"+a.id,name:a.label,kind:"chat-decoration",categories:["collaboration"],contents:a.caption,attributionKey:async()=>"",read:async()=>({format:"sullyos-chat-decoration",version:1,name:a.label,parts:{collaboration:Va({uiTheme:a.id})}})})),fr=["date","story"].flatMap(a=>eo.filter(d=>d.id!=="none").map(d=>({id:a+"-"+d.id,name:d.name,kind:"chat-decoration",categories:[a],contents:d.description,attributionKey:async()=>"",read:async()=>Mt({format:"sullyos-chat-decoration",version:1,name:d.name,parts:{[a]:{preset:d.id}}})}))),br=[...lo.map(a=>({id:"schedule-"+a.id,name:a.name,kind:"chat-decoration",categories:["schedule"],contents:"日程表（全局）",attributionKey:async()=>"",read:async()=>qe("schedule",a.name,{preset:a.id})})),...io.map(a=>({id:"journal-"+a.id,name:a.name,kind:"chat-decoration",categories:["journal"],contents:"交换日记",attributionKey:async()=>"",read:async()=>qe("journal",a.name,{preset:a.id})}))],mr=Ao.filter(a=>z==="all"||a.categories.includes(z)),ka=Ae.find(a=>a.id===Pt),ja=async a=>{if(a.kind==="appearance"&&!gn(a.id)){St({kind:"appearance",id:a.id,name:a.name});return}Ct(!0),s(!0),Et("");try{if(a.kind==="appearance")await N(a.id),_t("apply","appearance"),F();else{const d=Mt(await(a.readLocal||a.read)());if(a.attributionKey){const w=await a.attributionKey(),T=await Pa(d);w!==T&&await $a(T,await Vt(w))}Qt(""),It(!1),St({kind:"chat-decoration",preset:d,name:d.name,builtinSilverHalo:Me.includes(a)&&a.id==="builtin-silver-halo"})}}catch(d){Et(d instanceof Error?d.message:"应用失败，请重试")}finally{Ct(!1),s(!1)}},_o=async a=>{Ct(!0),s(!0),Et(""),zt("");try{const d=await Vt(await a.attributionKey());if(d.kind!=="imported"||!d.share)throw Error("只有码导入的原件可以检查更新");if(!a.kind)throw Error("更新来源不匹配");const w=await O.check(d.share.code,a.kind,!0);if(w.revision===d.share.revision){zt("已经是最新审核通过的版本。");return}U({entry:a,share:w,previous:d.share.revision})}catch(d){Et(d instanceof Error?d.message:"检查更新失败")}finally{Ct(!1),s(!1)}},zo=async a=>{if(a.kind==="appearance")await lt(a.id);else if(va.some(d=>d._libraryId===a.id))await ho(a.id),await B();else if(a.id.startsWith("bubble-"))await D(a.id.slice(7));else if(a.id.startsWith("legacy-")){const d=Number(a.id.slice(7)),w=await Nt.getAssetRaw("chrome_css_presets"),T=Array.isArray(w)?w:JSON.parse(localStorage.getItem("sully_chrome_css_presets_v1")||"[]"),Z=T.filter(xt=>typeof xt.code=="string")[d];if(!Z||Z.code!==Mt(await a.read()).parts.css)throw Error("预设列表已变化，请重新打开后删除");const K=T.filter(xt=>xt!==Z);await Nt.saveAssetRaw("chrome_css_presets",K),localStorage.setItem("sully_chrome_css_presets_v1",JSON.stringify(K)),ea(xt=>xt.filter((Bt,qt)=>qt!==d))}else throw Error("找不到这份本机收藏，请重新打开装扮列表");zt("已从本机收藏删除。")},xr=()=>{if(!(gt||Lt)){if(u){v(!1);return}if(V){rt(null);return}if(pt){U(null);return}if(bt){Gt(null);return}if(ct){dt(null);return}if(P){St(null);return}if(yt){r(null),(H===2||H===3)&&nt(4);return}if(Xt){ua(!1);return}if(ft!=="library"){Dt("library"),(H===5||H===7)&&nt(6);return}(g||F)()}};return Ia(()=>(xr(),!0),20),ft==="catalog"?t.jsx(Ye.Provider,{value:cr,children:t.jsx(o.Suspense,{fallback:t.jsx("p",{role:"status",className:"text-slate-700 p-4",children:"正在打开装扮库…"}),children:t.jsx(b2,{initialCategory:z,onBack:()=>Dt("library"),onReceive:pe})})}):t.jsx(Ye.Provider,{value:cr,children:t.jsxs("div",{className:"beauty-wardrobe",children:[t.jsxs("div",{className:"wardrobe-navigation",children:[t.jsxs("header",{className:"wardrobe-topline",children:[t.jsx("button",{className:"wardrobe-back",disabled:gt||Lt,"aria-label":ft==="library"?j==="collaboration"?"返回协同设置":h?"返回聊天":"返回外观设置":"返回我的装扮",onClick:xr,children:t.jsx("svg",{viewBox:"0 0 24 24","aria-hidden":"true",children:t.jsx("path",{d:"m15 4-8 8 8 8"})})}),t.jsx("h2",{children:ft==="library"?j==="collaboration"?"协同工作装扮":I==="chat"?"聊天装扮":"外观装扮":ft==="receive"?"导入装扮":"分享装扮"}),t.jsx("div",{className:"wardrobe-header-actions",children:ft==="library"&&t.jsxs(t.Fragment,{children:[t.jsx("button",{disabled:gt,"aria-label":"搜索本机装扮",onClick:()=>{Dt("library"),ua(a=>!a)},children:t.jsxs("svg",{viewBox:"0 0 24 24","aria-hidden":"true",children:[t.jsx("circle",{cx:"10.5",cy:"10.5",r:"7.5"}),t.jsx("path",{d:"m16 16 5 5"})]})}),h&&t.jsx("button",{disabled:gt||!tt,"data-dress-guide":"mine","aria-label":"我 · 当前搭配",onClick:()=>void at(),children:t.jsxs("svg",{viewBox:"0 0 24 24","aria-hidden":"true",children:[t.jsx("circle",{cx:"12",cy:"7",r:"4"}),t.jsx("path",{d:"M3 21v-2c0-4 4-6 9-6s9 2 9 6v2z"})]})})]})})]}),ft==="library"&&t.jsx(oo,{className:"wardrobe-categories","aria-label":"按用途浏览本机装扮",children:Ja.filter(([a])=>a==="all"||a!=="chat"&&Pe([a],I)).map(([a,d])=>t.jsx("button",{disabled:gt,"aria-pressed":z===a,onClick:w=>{it(a),w.currentTarget.scrollIntoView({block:"nearest",inline:"center",behavior:"smooth"})},children:d},a))})]}),t.jsxs("div",{className:"wardrobe-content",children:[ft==="library"&&h&&t.jsx("div",{className:"wardrobe-character-context",children:t.jsxs("label",{children:["当前角色：",t.jsxs("select",{"aria-label":"当前角色",disabled:gt||Lt,value:Rt,onChange:a=>{W(a.target.value),zt("")},children:[!l.length&&t.jsx("option",{value:"",children:"暂无角色"}),l.map(a=>t.jsx("option",{value:a.id,children:a.name},a.id))]})]})}),ft==="library"&&I==="chat"&&t.jsxs("button",{className:"wardrobe-catalog-entry",disabled:gt,onClick:()=>{nt(null),Dt("catalog")},children:[t.jsxs("span",{children:["装扮库 ",t.jsx("small",{children:"测试版"})]}),t.jsx("span",{"aria-hidden":"true",children:"↗"})]}),ft==="library"&&t.jsxs("div",{className:"wardrobe-entrypoints",children:[t.jsxs("button",{"data-dress-guide":"import",disabled:gt,onClick:()=>{Dt("receive"),H!==null&&nt(5)},children:[t.jsx("svg",{viewBox:"0 0 24 24","aria-hidden":"true",children:t.jsx("path",{d:"M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5M8 8h8v8H8z"})}),t.jsx("span",{children:"导入装扮"}),t.jsx("small",{children:"›"})]}),t.jsxs("button",{"data-dress-guide":"share",disabled:gt,onClick:()=>{Dt("mine"),H!==null&&nt(7)},children:[t.jsx("svg",{viewBox:"0 0 24 24","aria-hidden":"true",children:t.jsx("path",{d:"M12 16V3m-5 5 5-5 5 5M5 14v6h14v-6"})}),t.jsx("span",{children:"分享装扮"}),t.jsx("small",{children:"›"})]})]}),ft==="library"&&t.jsxs("div",{className:"wardrobe-file-actions",children:[z==="collaboration"&&t.jsx("button",{disabled:gt,onClick:async()=>{Ct(!0);try{const a=y?await y():{format:"sullyos-chat-decoration",version:1,name:"我的协同工作",parts:{collaboration:Va(await ze.loadSettings())}};dt({preset:a,key:"decoration_global_collaboration"})}catch(a){Et(a.message)}finally{Ct(!1)}},children:"保存当前样式"}),z==="avatar"?t.jsxs(r2,{label:"摘下头像框",confirm:"确认摘下",disabled:gt||Lt||!tt,onConfirm:za,children:["摘下与",tt==null?void 0:tt.name,"聊天时双方的头像框？其他聊天装扮和收藏会保留。"]},Rt):z!=="all"&&z!=="chat"&&t.jsx("button",{disabled:gt||Lt||!!h&&!tt,onClick:()=>v(!0),children:"恢复默认"}),!h&&(z==="schedule"||z==="journal")&&t.jsx("button",{disabled:gt,onClick:()=>dt({preset:qe(z,"我的"+(z==="schedule"?"日程表":"交换日记"),z==="schedule"?b.scheduleCardAppearance:b.journalAppearance),key:"decoration_global_"+z}),children:"保存当前样式"}),je.filter(([a])=>a===z&&Pe([a],I)).map(([a,d])=>t.jsxs("button",{disabled:gt,onClick:()=>C(a),children:[d,"制作器 ＋"]},a))]}),Da&&t.jsx("p",{role:"alert",className:"text-sm text-red-600",children:Da}),Oa&&t.jsx("p",{role:"status",children:Oa}),ft==="library"&&t.jsx("fieldset",{"data-dress-guide":"collection",disabled:gt,className:"border-0 p-0 m-0 min-w-0",children:!(["bubbles","psyche","profile","schedule","journal","date","story"].includes(z)&&mr.length===0)&&t.jsx(Sa,{getUsage:Ot,searchOpen:Xt,title:z==="all"?"我的收藏":(yr=Ja.find(([a])=>a===z))==null?void 0:yr[1],entries:mr,updateHints:I==="chat"?O:void 0,onEdit:Q,onDelete:rt,onUpdate:_o,onShare:a=>{Tt(a.id),Dt("mine")},onExport:a=>{a.kind==="appearance"?ya(a):vt(a)},onApply:a=>{ja(a)}},z)}),ft==="receive"&&t.jsx("div",{"data-dress-guide":"import-page",children:t.jsx(Zn,{initialCss:Jt,initialCategory:z==="profile"||z==="collaboration"||z==="date"||z==="story"?z:void 0,busy:gt,onFile:a=>{kt(a)},onCssBatch:async a=>{await Nn(a),_t("import","css"),await B(),zt(`已导入 ${a.length} 份白框，请到收藏中选择应用`)},onCss:async(a,d)=>{await se(a,d),_t("import","css"),await B(),St({kind:"chat-decoration",preset:a,name:a.name}),It(!1)},codePanel:t.jsx(Jr,{surface:"receive",kind:"appearance",unified:!0,embedded:!0,defaultOpen:!0,initialTab:"receive",sources:[],onBusyChange:a=>{Ct(a),s(a)},onReceive:wa,receivedMessage:"已保存到本机预设，可选择立即应用。"},"receiver")},Jt==null?void 0:Jt.text)}),(ft==="mine"||ft==="submit")&&t.jsxs("section",{"data-dress-guide":"share-page",className:"wardrobe-share-hub",children:[t.jsx("nav",{className:"wardrobe-share-methods","aria-label":"分享方式",children:[["file","文件分享"],["image","图片分享"],["code","码分享"]].filter(([a])=>a!=="code"||$e).map(([a,d])=>t.jsx("button",{disabled:gt,"aria-pressed":Ht===a,onClick:()=>Ha(a),children:d},a))}),Ht==="code"?t.jsx(Jr,{surface:"author",kind:"appearance",unified:!0,embedded:!0,defaultOpen:!0,initialTab:"submit",initialSource:Pt||void 0,onBusyChange:a=>{Ct(a),s(a)},sources:Ae.map(a=>({...a,beforeSubmit:async()=>{if((await Vt(await a.attributionKey())).allowRedistribute===!1)throw Error("作者禁止二次传播，这份作品不能投稿分享")}})),onReceive:wa},"author"):t.jsxs("fieldset",{disabled:gt,className:"beauty-share-panel",children:[t.jsx("p",{children:Ht==="image"?"制作可导入的分享图片，沿用原来的分享卡形式。":"导出预设原文件，接收方可直接导入。"}),t.jsx(go,{allowFile:!1,sources:Ae,source:Pt,file:null,kind:(ka==null?void 0:ka.kind)||"chat-decoration",onSource:Tt,onFile:()=>{},onPreview:a=>{Za(a),wt({})}}),!!Zt&&t.jsx(Ee,{pack:Zt,selection:La,onChange:wt}),t.jsxs("label",{children:["分享署名",t.jsx("input",{maxLength:60,value:_a,placeholder:"填写你的作者署名；已有作者署名的作品会保留原署名",onChange:a=>ta(a.target.value)})]}),(ka==null?void 0:ka.kind)==="chat-decoration"&&t.jsx("button",{disabled:gt,onClick:()=>void vt(ka,!1,!0),children:"复制带署名的 CSS"}),t.jsx("button",{disabled:!ka||gt,onClick:()=>{ka&&vt(ka,Ht==="image",!1,La)},children:gt?"正在准备…":Ht==="image"?"制作分享图片":"分享预设文件"})]})]}),ft==="library"&&z==="collaboration"&&t.jsx(Sa,{getUsage:Ot,entries:No,title:"内置协同主题",onEdit:Q,onApply:a=>void ja(a)}),ft==="library"&&(z==="date"||z==="story")&&t.jsx(Sa,{getUsage:Ot,entries:fr.filter(a=>{var d;return(d=a.categories)==null?void 0:d.includes(z)}),title:z==="date"?"内置见面美化":"内置剧情美化",onApply:a=>{ja(a)}}),ft==="library"&&!h&&(z==="schedule"||z==="journal")&&t.jsx(Sa,{getUsage:Ot,entries:br.filter(a=>{var d;return(d=a.categories)==null?void 0:d.includes(z)}),title:z==="schedule"?"内置日程表":"内置日记主题",onApply:a=>{ja(a)}}),ct&&t.jsxs(Ra,{title:"保存当前样式",confirm:"保存到装扮收藏",onClose:()=>dt(null),onConfirm:async()=>{if(!ct.preset.name.trim())throw Error("请填写名称");const a=await Nt.getAsset(ct.key),d=a?await Vt(a):{kind:ct.preset.parts.collaboration?"self":"legacy"};await se(ct.preset,d),await B(),zt("已保存到装扮收藏")},children:[t.jsxs("label",{children:["美化名称",t.jsx("input",{value:ct.preset.name,maxLength:60,onChange:a=>dt({...ct,preset:{...ct.preset,name:a.target.value}})})]}),t.jsx("p",{children:"只保存样式，不包含协同任务、文件、API、日程、日记内容或角色资料。"})]}),ft==="library"&&I==="chat"&&(z==="all"||z==="chat"||z==="whitebox")&&t.jsx(Sa,{getUsage:Ot,entries:Me,title:"内置白框",onEdit:Q,onApply:a=>{ja(a)}}),ft==="library"&&I==="appearance"&&(z==="all"||z==="appearance")&&t.jsx(Sa,{getUsage:Ot,entries:So,title:"内置桌面主题",onApply:a=>{ja(a)}}),ft==="library"&&I==="chat"&&(z==="all"||z==="bubbles")&&t.jsx(Sa,{getUsage:Ot,entries:dr,title:"内置气泡",onApply:a=>{ja(a)},onEdit:Q}),ft==="library"&&I==="chat"&&(z==="all"||z==="sound")&&t.jsx(Sa,{getUsage:Ot,entries:pr,title:"内置提示音",onApply:a=>void ja(a)}),ft==="library"&&I==="chat"&&(z==="profile"||z==="all")&&t.jsx(Sa,{getUsage:Ot,entries:ur,title:"内置角色名片",onApply:a=>{ja(a)}}),ft==="library"&&I==="chat"&&z==="psyche"&&t.jsx(Sa,{getUsage:Ot,entries:hr,title:"内置心象",onApply:a=>{ja(a)}}),ft==="library"&&t.jsxs(t.Fragment,{children:[t.jsx(rn,{}),h&&t.jsx("button",{className:"dress-guide-replay",onClick:()=>nt(0),children:"再看一次使用引导"})]}),(yt==null?void 0:yt.maker)==="bubbles"?Qa.createPortal(t.jsx("div",{className:"decoration-bubble-maker",role:"dialog","aria-modal":"true","aria-label":"气泡制作器",children:t.jsx(o.Suspense,{fallback:t.jsx("p",{children:"正在打开气泡制作器…"}),children:t.jsx(m2,{embedded:!0,initialTheme:yt.preset.parts.bubbles,onClose:()=>r(null),onSaveTheme:async a=>{var w;const d=await be({format:"sullyos-chat-decoration",version:1,name:a.name,parts:{bubbles:a}});(w=yt.originalEntryId)!=null&&w.startsWith("bubble-")&&Ya(yt.origin)?(await Y({...a,id:yt.originalEntryId.slice(7)}),await $a(yt.originalEntryId,Fa(yt.origin))):await se(d,Fa(yt.origin),yt.originalKey&&Ya(yt.origin)?yt.originalKey:void 0),_t("save","bubbles"),await B(),r(null),St({kind:"chat-decoration",preset:d,name:d.name}),It(!1)}})})}),document.body):yt&&t.jsx(jo,{onPersonalAvatarChange:tt&&!yt.maker?a=>q(tt.id,d=>on(d,a)):void 0,getUsage:Ot,...yt,outfits:Mo,onOutfitsChange:B,characterName:tt==null?void 0:tt.name,theme:b,sources:[...he.filter(a=>a.kind==="chat-decoration"&&!Ne.has(a.id)),...Me,...dr,...pr,...hr,...ur,...br,...fr],onOpenWorkshop:()=>C("bubbles"),onClose:()=>{r(null),(H===2||H===3)&&nt(4)},onApply:async(a,d)=>{await $a(await Pa(a),d),r(null),(H===2||H===3)&&nt(4),It(!1),St({kind:"chat-decoration",preset:a,name:a.name})},onShareSaved:$e?async a=>{await B(),St(null),Tt(a),Ha("code"),Dt("mine"),r(null)}:void 0,onSaved:(a,d)=>{r(null),aa(d),St({kind:"chat-decoration",preset:a,name:a.name}),It(!1)}})]}),H!==null&&!x&&!(yt!=null&&yt.maker)&&t.jsx(Vn,{step:H,onSkip:ot,onNext:()=>{H===7?ot():H===5?(Dt("library"),nt(6)):nt(H+1)}}),V&&t.jsxs(Ra,{title:"删除这份装扮？",confirm:"删除",danger:!0,onClose:()=>rt(null),onConfirm:()=>zo(V),children:[t.jsxs("p",{children:["「",V.name,"」将从本机收藏移除。"]}),t.jsxs("p",{children:[V.id.startsWith("bubble-")?"仍在使用这份气泡的角色将回到默认气泡。":"已应用的装扮会保留。","不会撤下已发布的分享码。"]})]}),pt&&t.jsxs(Ra,{title:"发现新版装扮",confirm:"同意规范并更新",onClose:()=>U(null),onConfirm:async()=>{var ut,Z;const{entry:a,share:d,previous:w}=pt,T=await Ze(d,d.kind);if(a.kind==="appearance"){const K=await Vt(a.id);if(((ut=K.share)==null?void 0:ut.code)!==d.code||((Z=K.share)==null?void 0:Z.revision)!==w)throw Error("本机版本已变化，请重新检查");await R(a.id,T,{kind:"imported",share:d})}else await _n(a.id,Mt(T),d,w),await B();_t("update",a.kind==="appearance"?"appearance":"chat"),zt("本机收藏已更新。当前角色的搭配保持原样，需要时可重新应用。")},children:[t.jsxs("p",{children:[pt.share.metadata.name," · ",pt.share.metadata.credit]}),t.jsx("p",{children:pt.share.metadata.message||"作者未填写更新说明。"}),t.jsxs("p",{children:[pt.share.metadata.allowRemix?"允许二改":"禁止二改"," · ",pt.share.metadata.allowRedistribute?"允许二次传播":"禁止二次传播"]}),t.jsxs("p",{children:["导出版本：",pt.share.metadata.exportVersion]}),t.jsx("p",{children:"将替换本机这份收藏，不会自动改变角色的装扮。"})]}),bt&&t.jsxs(Ra,{title:"编辑桌面主题",confirm:"保存预设",onClose:()=>Gt(null),onConfirm:async()=>{var ut,Z;if(!bt.name.trim())throw Error("请填写名称");const a=await bt.entry.read(),d={...b};(ut=d.wallpaper)!=null&&ut.startsWith("blob:")&&(d.wallpaper=await Nt.getAsset("wallpaper")||""),(Z=d.lockWallpaper)!=null&&Z.startsWith("blob:")&&(d.lockWallpaper=await Nt.getAsset("lock_wallpaper")||void 0);const w={...a,name:bt.name.trim(),...bt.useCurrent?{theme:d}:{}},T={keepAppWidgets:bt.useCurrent};if(Ya(bt.origin))await R(bt.entry.id,w,Fa(bt.origin),T);else{const K=await i(new File([JSON.stringify(w)],"preset.json"),T);await $a(K,Fa(bt.origin))}zt("桌面主题已保存。")},children:[t.jsxs("label",{children:["预设名称",t.jsx("input",{value:bt.name,maxLength:60,onChange:a=>Gt({...bt,name:a.target.value})})]}),t.jsxs("label",{children:[t.jsx(fa,{className:ba,checked:bt.useCurrent,onChange:a=>Gt({...bt,useCurrent:a})}),"用当前桌面外观替换主题设置"]}),t.jsx("p",{children:Ya(bt.origin)?"保存会更新原预设，保留投稿关联。":"保存为二改副本，保留原作者的使用规范。"})]}),u&&t.jsx(Ra,{title:z==="appearance"?"恢复全部默认桌面外观？":`恢复「${((Cr=Ja.find(([a])=>a===z))==null?void 0:Cr[1])||"本分类"}」默认样式？`,confirm:"确认恢复",danger:!0,onClose:()=>v(!1),onConfirm:za,children:z==="appearance"?t.jsxs(t.Fragment,{children:[t.jsx("p",{children:"将把主题色、壁纸、字体与桌面风格还原为初始默认状态，清空全部桌面小组件与装饰贴纸，并删除所有自定义 App 图标。"}),t.jsx("p",{children:"已保存的外观预设与收藏不会被删除。"})]}):z==="background"?t.jsx("p",{children:"移除单独设置的聊天背景，恢复当前白框自带的背景。"}):t.jsxs("p",{children:["将清除「",((vr=Ja.find(([a])=>a===z))==null?void 0:vr[1])||"当前分类","」的自定义样式与覆盖设置",tt&&z!=="collaboration"&&z!=="story"&&z!=="schedule"&&z!=="journal"?`（仅对 ${tt.name} 生效）`:"","，不会删除已收藏的装扮预设。"]})}),Kt&&t.jsx(nn,{mode:"share",title:`导出「${Kt.name}」`,confirm:"导出",pack:Na(Kt.id),onClose:()=>ya(null),onConfirm:a=>vt(Kt,!1,!1,a)}),P&&t.jsx("div",{role:"dialog","aria-modal":"true","aria-labelledby":"beauty-apply-title",className:"fixed inset-0 z-[100] bg-black/30 flex items-center justify-center p-5",children:t.jsxs("div",{className:"bg-white rounded-2xl p-5 w-full max-w-sm max-h-[85dvh] overflow-y-auto shadow-xl text-slate-700",children:[t.jsx("h3",{id:"beauty-apply-title",className:"text-lg font-medium",children:"是否立即应用？"}),t.jsxs("p",{className:"text-sm mt-3 break-words",children:["应用「",P.name,"」"]}),P.kind==="appearance"?t.jsxs(t.Fragment,{children:[t.jsx("p",{className:"text-xs text-slate-500 mt-2",children:"应用后返回桌面，查看新的主题效果。"}),t.jsx("div",{className:"mt-3 text-sm [&_label]:flex [&_label]:items-start [&_label]:gap-2 [&_label]:my-2 [&_small]:block [&_small]:text-xs [&_small]:text-slate-500",children:t.jsx(Ee,{mode:"apply",pack:Na(P.id),selection:ia,onChange:ha})})]}):P.preset.parts.collaboration?t.jsx("p",{className:"text-xs text-slate-500 mt-2",children:"应用到所有协同窗口，只替换主题、头像样式和 CSS，任务记录与 API 配置保持不变。"}):P.preset.parts.story?t.jsx("p",{className:"text-xs text-slate-500 mt-2",children:"应用到剧情放映厅，不修改剧情内容或提示词。"}):me(P.preset)?t.jsxs("p",{className:"text-xs text-slate-500 mt-2",children:[P.preset.parts.schedule?"同步桌面组件及聊天内日程表的外观，不修改日程安排。":"同步交换日记 App 的外观，不修改日记内容。","已收纳到外观 App。"]}):t.jsxs(t.Fragment,{children:[t.jsxs("label",{className:"block text-sm mt-4",children:["选择应用角色",t.jsxs("select",{disabled:Lt||jt,value:Rt,onChange:a=>W(a.target.value),className:"block w-full mt-2 p-3 border rounded-xl",children:[t.jsx("option",{value:"",children:"请选择角色"}),l.map(a=>t.jsx("option",{value:a.id,children:a.name},a.id))]})]}),Ce(P.preset)&&!Te(P.preset)&&t.jsxs("label",{className:"block text-sm mt-4",children:["头像框给谁用",t.jsx("select",{"aria-label":"头像框给谁用",disabled:Lt,value:da,onChange:a=>pa(a.target.value),className:"block w-full mt-2 p-3 border rounded-xl",children:lr.map(([a,d])=>t.jsx("option",{value:a,children:d},a))})]}),t.jsxs("label",{className:"beauty-share-check",children:[t.jsx(fa,{className:ba,disabled:Lt,checked:jt,onChange:a=>It(a)}),"应用到所有角色（",l.length,"）"]}),t.jsxs("p",{className:"text-xs text-slate-500 mt-2",children:[jt?"将替换全部现有角色的对应装扮。":"只替换所选角色的对应装扮。",!l.length&&"暂无角色，可稍后创建角色再应用。"]})]}),ga&&t.jsx("p",{role:"alert",className:"text-sm text-red-600 mt-3",children:ga}),t.jsxs("div",{className:"flex justify-end gap-3 mt-5",children:[t.jsx("button",{disabled:Lt,onClick:()=>St(null),className:"px-3 py-2 text-sm",children:"暂不应用"}),t.jsx("button",{disabled:Lt||P.kind==="chat-decoration"&&!me(P.preset)&&!P.preset.parts.story&&!P.preset.parts.collaboration&&!Rt,onClick:Eo,className:"px-4 py-2 rounded-xl bg-slate-800 text-white text-sm disabled:opacity-40",children:Lt?"正在应用…":P.kind==="appearance"?"应用并查看桌面":"立即应用"})]})]})})]})})}const B2=Object.freeze(Object.defineProperty({__proto__:null,default:x2},Symbol.toStringTag,{value:"Module"}));export{x2 as B,N2 as C,ve as U,B2 as a,_2 as p,z2 as s,Rn as u};
