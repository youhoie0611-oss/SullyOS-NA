import{cM as c,aG as e}from"./vendor-react-oNaM0cDA.js";import{a9 as t}from"./useLocalBackHandler-B7_g9Uxu.js";const p=({detail:r,onDone:a})=>(c.useEffect(()=>{const s=window.setTimeout(a,4300);return()=>window.clearTimeout(s)},[r.eventId,a]),e.jsxs(e.Fragment,{children:[e.jsx("style",{children:`
                @keyframes sullyScheduleChangeInOut {
                    0% { opacity:0; transform:translate3d(-50%,-14px,0) scale(.96); }
                    11%,82% { opacity:1; transform:translate3d(-50%,0,0) scale(1); }
                    100% { opacity:0; transform:translate3d(-50%,-6px,0) scale(.985); }
                }
                @keyframes sullyScheduleChangeShine {
                    0%,14% { transform:translateX(-130%) skewX(-18deg); opacity:0; }
                    28% { opacity:.7; }
                    45%,100% { transform:translateX(240%) skewX(-18deg); opacity:0; }
                }
                :where(.sully-schedule-change) {
                    position:absolute; z-index:185; top:calc(var(--safe-top) + 66px); left:50%;
                    width:min(340px,calc(100% - 28px)); overflow:hidden; pointer-events:none;
                    padding:11px 13px 12px; border:1px solid rgba(255,255,255,.78); border-radius:18px;
                    color:#243047; background:rgba(255,255,255,.92);
                    box-shadow:0 14px 34px -18px rgba(15,23,42,.48),0 0 0 1px hsla(var(--primary-hue),70%,55%,.10);
                    backdrop-filter:blur(14px); animation:sullyScheduleChangeInOut 4.2s cubic-bezier(.2,.8,.2,1) both;
                }
                :where(.sully-schedule-change-head) { display:flex; align-items:center; gap:8px; margin-bottom:8px; }
                :where(.sully-schedule-change-mark) {
                    display:grid; place-items:center; width:23px; height:23px; flex:none; border-radius:8px;
                    color:white; background:hsla(var(--primary-hue),68%,54%,1); font-size:12px; font-weight:900;
                    box-shadow:0 5px 12px -7px hsla(var(--primary-hue),75%,35%,.8);
                }
                :where(.sully-schedule-change-kicker) { font-size:11px; font-weight:750; letter-spacing:.08em; }
                :where(.sully-schedule-change-count) { margin-left:auto; color:#94a3b8; font-size:9px; }
                :where(.sully-schedule-change-list) { display:grid; gap:6px; }
                :where(.sully-schedule-change-row) {
                    display:grid; grid-template-columns:40px minmax(0,1fr) 15px minmax(0,1.15fr); align-items:center; gap:5px;
                    min-height:27px; padding:5px 7px; border-radius:11px; background:hsla(var(--primary-hue),72%,55%,.065);
                }
                :where(.sully-schedule-change-time) { color:hsla(var(--primary-hue),55%,42%,1); font-size:10px; font-weight:800; }
                :where(.sully-schedule-change-before), :where(.sully-schedule-change-after) {
                    overflow:hidden; text-overflow:ellipsis; white-space:nowrap; font-size:11px;
                }
                :where(.sully-schedule-change-before) { color:#94a3b8; text-decoration:line-through; text-decoration-thickness:1px; }
                :where(.sully-schedule-change-arrow) { color:hsla(var(--primary-hue),62%,52%,.72); text-align:center; font-size:11px; }
                :where(.sully-schedule-change-after) { color:#334155; font-weight:760; }
                :where(.sully-schedule-change-shine) {
                    position:absolute; inset:-30% auto -30% -22%; width:18%; pointer-events:none;
                    background:linear-gradient(90deg,transparent,rgba(255,255,255,.72),transparent);
                    animation:sullyScheduleChangeShine 2.4s ease-out both;
                }
                @media (prefers-reduced-motion: reduce) {
                    :where(.sully-schedule-change) { animation:none; }
                    :where(.sully-schedule-change-shine) { display:none; animation:none; }
                }
            `}),e.jsxs("div",{className:"sully-schedule-change",role:"status","aria-live":"polite","aria-label":"未来日程已调整",children:[e.jsx("div",{className:"sully-schedule-change-shine","aria-hidden":"true"}),e.jsxs("div",{className:"sully-schedule-change-head",children:[e.jsx("span",{className:"sully-schedule-change-mark","aria-hidden":"true",children:"✓"}),e.jsx("span",{className:"sully-schedule-change-kicker",children:"未来日程已调整"}),r.changes.length>1&&e.jsxs("span",{className:"sully-schedule-change-count",children:[r.changes.length," 项"]})]}),e.jsx("div",{className:"sully-schedule-change-list",children:r.changes.slice(0,3).map(s=>e.jsxs("div",{className:"sully-schedule-change-row",children:[e.jsx("span",{className:"sully-schedule-change-time",children:s.startTime}),e.jsx("span",{className:"sully-schedule-change-before",children:s.before}),e.jsx("span",{className:"sully-schedule-change-arrow","aria-hidden":"true",children:"→"}),e.jsx("span",{className:"sully-schedule-change-after",children:s.after})]},s.startTime))})]})]})),h={web_search:"搜索网页",recall:"读取记忆",notion_read_diary:"读取 Notion",read_note:"读取 Notion",feishu_read_diary:"读取飞书",xhs_search:"读取小红书",xhs_browse:"读取小红书",xhs_my_profile:"读取小红书",xhs_detail:"读取小红书",schedule_active_message:"给自己排消息",cancel_active_message:"取消排好的消息",renew_active_message:"改排好的消息时间",list_active_messages:"查自己排的消息"},o=r=>{if(typeof r!="string")return"";const a=r.trim();return a?a.startsWith(t)?a.slice(t.length):h[a]??a:""},g=r=>{if(!Array.isArray(r))return"";const a=new Map;for(const s of r){const l=o(s==null?void 0:s.name);if(!l)continue;const n=Number(s.count),i=Number.isFinite(n)&&n>0?Math.floor(n):1;a.set(l,(a.get(l)??0)+i)}return[...a].map(([s,l])=>l>1?`${s} ×${l}`:s).join(" · ")};export{p as S,g as f};
