import{nC as H,mb as K,aL as z,sM as F}from"./main-CwIM5tut.js";import{hW as w,N as W}from"./useLocalBackHandler-B7_g9Uxu.js";import{r as Q}from"./friendFeed-D1lUTv7L.js";function j(e){const t=new Set,a=n=>{if(typeof n=="string")return n;if(!n||typeof n!="object")return w(n);if(t.has(n))return"[循环引用]";t.add(n);let r;if(Array.isArray(n))r=n.map(a).filter(Boolean).join(`
`);else{const s=n,i=s.speaker??s.role,o=typeof s.isMe=="boolean"?s.isMe:["我","Me","me","user"].includes(String(i))?!0:["对方","Them","them","assistant","ai","AI"].includes(String(i))?!1:void 0,m=s.text??s.content??s.message;o!==void 0&&m!=null?r=a(m).split(`
`).filter(d=>d.trim()).map(d=>`${o?"我":"对方"}: ${d}`).join(`
`):r=w(s)}return t.delete(n),r};return a(e)}function se(e){var t;return{...e,title:w(e.title,"一段对话"),serviceName:w(e.serviceName,e.service==="claude"?"Claude":"AI 助手"),transcript:j(e.transcript),archived:e.archived==null?void 0:j(e.archived),summaries:(t=e.summaries)==null?void 0:t.map(a=>({...a,content:w(a.content)}))}}function h(e){return(e||"").replace(/[（(].*?[）)]/g,"").replace(/\s+/g,"").trim().toLowerCase()}function ie(e,t){const a=h(e);if(!a)return;const n=t.find(s=>h(s.name)===a);if(n)return n.id;const r=t.find(s=>{const i=h(s.name);return i.length>=2&&(a.includes(i)||i.includes(a))});return r==null?void 0:r.id}function g(e,t,a=8){const n=(t||"").trim(),r=(e||"").split(`
`).map(s=>s.trim()).filter(Boolean);return n?(r.some(s=>s===n)||r.push(n),r.slice(-a).join(`
`)):r.join(`
`)}function oe(e,t=10){const a=(e||[]).filter(n=>n.text&&n.text.trim());return a.length?a.slice(-t).map(n=>`· ${n.text.trim()}`).join(`
`):""}function v(e){return Number.isFinite(e)?Math.max(-100,Math.min(100,Math.round(e))):0}function V(e,t){const a=h(t.name),n=e.findIndex(o=>h(o.name)===a);if(n===-1){const o={id:t.id||`ct-${Date.now()}-${Math.random().toString(36).slice(2,7)}`,name:t.name,identity:t.identity,identityManual:t.identityManual,note:t.note,avatar:t.avatar,kind:t.kind||"npc",linkedCharId:t.linkedCharId,affinity:v(t.affinity??0),status:t.status||"friend",lastInteraction:t.lastInteraction,createdAt:Date.now()};return[...e,o]}const r=[...e],s=r[n],i={...s};return Object.keys(t).forEach(o=>{const m=t[o];m!==void 0&&(i[o]=m)}),s.note&&s.note.trim()&&(i.note=s.note),s.identityManual&&(i.identity=s.identity,i.identityManual=!0),i.affinity=t.affinity!=null?v(t.affinity):s.affinity,i.createdAt=s.createdAt,i.id=s.id,r[n]=i,r}function me(e,t){var u;const a=c=>c.linkedCharId===t.partnerCharId||h(c.name)===h(t.partnerName),n=(u=e==null?void 0:e.contacts)==null?void 0:u.find(a);let r=V((e==null?void 0:e.contacts)||[],{name:(n==null?void 0:n.name)??t.partnerName,kind:"real",linkedCharId:t.partnerCharId,note:t.partnerNote,identity:(n==null?void 0:n.identity)===t.previousIdentity?t.newIdentity:void 0,lastInteraction:t.timestamp});const s=r.find(a).id;let i="";r=r.map(c=>{if(c.id!==s)return c;const $=v(c.affinity+t.delta);let l=c.status;return $<=-60&&l==="friend"?(l="deleted",i=`（我把 ${c.name} 删了，懒得再联系。）`):$>=60&&l!=="friend"&&l!=="blocked"&&(l="friend",i=`（我又把 ${c.name} 加回来了。）`),{...c,affinity:$,status:l,learned:t.learnedNew?g(c.learned,t.learnedNew):c.learned}});const o=(e==null?void 0:e.records)||[],m=o.find(c=>c.type==="chat"&&(c.contactId===s||!c.contactId&&h(c.title)===h(t.partnerName))),d={...m||{id:t.recordId,type:"chat",title:t.partnerName},detail:t.detail,timestamp:t.timestamp,contactId:s,systemMessageId:t.systemMessageId??(m==null?void 0:m.systemMessageId)};return{phoneState:{...e,contacts:r,records:m?o.map(c=>c.id===m.id?d:c):[...o,d]},broadcast:i}}function I(e,t=!1){const a=[];let n=t;for(const r of j(e).split(`
`)){const s=r.trim();if(!s)continue;const i=s.match(/^(我|对方|Me|Them)\s*[:：]\s*(.*)$/);i?(n=i[1]==="我"||i[1]==="Me",i[2].trim()&&a.push({isMe:n,text:i[2].trim()})):a.push({isMe:n,text:s})}return a}function X(e){return e.map(t=>`${t.isMe?"我":"对方"}: ${t.text}`).join(`
`)}function Y(e){return I(e).map(t=>`${t.isMe?"对方":"我"}: ${t.text}`).join(`
`)}async function b(e,t,a=.85,n,r=[],s){var m,d,u;const i=await fetch(`${e.baseUrl.replace(/\/+$/,"")}/chat/completions`,{method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${e.apiKey}`},body:JSON.stringify({model:e.model,messages:n?await z.buildCharacterRequest({...n,scene:"group.charPrivate"},[{role:"system",content:t},...r,{role:"user",content:"请按上述要求继续。"}]):[{role:"user",content:t}],temperature:a}),__sullyMeta:{appId:"checkphone",appName:"查手机",...n!=null&&n.char?{charId:n.char.id,charName:n.char.name}:{},...s}});if(!i.ok)throw new Error(`LLM ${i.status}`);const o=await F(i);return(((u=(d=(m=o==null?void 0:o.choices)==null?void 0:m[0])==null?void 0:d.message)==null?void 0:u.content)||"").trim()}async function R(e,t,a){const n=await H(e);return n.length?n.map(r=>{const s=r.role==="user"?a:t,i=r.type==="text"?r.content:`[${r.type}]`;return`${s}: ${i}`}).join(`
`):"（暂无最近聊天）"}async function O(e,t,a){try{if(e.memoryPalaceEnabled){const r=await H(e);await K(e,r,a,t.name)}}catch{}const n=await G(e.id);return{char:e,user:t,timeOptions:{lastInteractionTs:n}}}async function G(e){var t;try{const a=await W.getRecentMessagesByCharId(e,1);return(t=a[a.length-1])==null?void 0:t.timestamp}catch{return}}async function ce(e){if(!e.transcript.trim())return"";const t=`你是「${e.speakerName}」。下面是你和「${e.otherName}」的一段聊天记录（"我:"=你，"对方:"=${e.otherName}）：
"""
${e.transcript}
"""
请用**第一人称、带你自己的主观色彩**，把这段聊天浓缩成一段你自己的记忆/印象（3-5 句）：你们聊了什么、你当时的感受和判断、对 TA 的看法有没有变化。只输出这段记忆本身，别加「我:」之类前缀、别解释、别旁白。`;try{return(await b(e.api,t,.7,void 0,[],{...e.speakerId?{charId:e.speakerId}:{},charName:e.speakerName,purpose:"关系记忆整理"})).replace(/^[「"']|[」"']$/g,"").trim()}catch{return""}}function _(e,t){let a=0;const n=[];let r=e.replace(/\[\[\s*Δ?\s*[:：]?\s*([+-]?\d+)\s*\]\]/g,(i,o)=>(a+=parseInt(o,10)||0,""));r=r.replace(/\[\[\s*了解\s*[:：]\s*([\s\S]*?)\]\]/g,(i,o)=>{const m=String(o).trim();return m&&n.push(m),""});let s;return r=r.replace(/\[\[\s*备注名\s*[:：]\s*([^\]\r\n]*)\]\]/g,(i,o)=>{const m=o.trim();return m&&m.length<=60&&(s=m),""}),r=r.replace(/^[「"']|[」"']$/g,"").replace(new RegExp(`^\\s*(我|${t.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")})\\s*[:：]\\s*`),"").trim(),{text:r,identity:s,delta:Math.max(-20,Math.min(20,a)),learned:n.join("；")}}function E(e,t){const a=t??(e==null?void 0:e.identity),n=a?`你通讯录里给对方的备注名是「${a}」。`:"你通讯录里目前用对方的本名。";return e!=null&&e.identityManual?n:n+"若当前关系或这次交谈让你想改称呼，可在正文后另起一行写 [[备注名:新称呼]]（60 字以内）。沿用原称呼时省略。"}async function de(e){var L,P;const{a:t,b:a,user:n,api:r,affinityA:s,affinityB:i}=e,o=Math.max(1,Math.min(8,e.rounds??1)),m=await O(t,n,a.name),d=await O(a,n,t.name),u=await R(t,t.name,n.name),c=await R(a,a.name,n.name),$=[];if(e.existingDetail)for(const f of I(e.existingDetail))$.push({speaker:f.isMe?"A":"B",text:f.text});let l=0,x=0,T,A,k="",S="";for(let f=0;f<o;f++){const C=`

### [你和用户「${n.name}」的私聊背景（仅供参考，不是这场对话）]
${u}

### [人际关系 · 私聊「${a.name}」]
你是「${t.name}」。你正在用手机和「${a.name}」私聊，这是你日常的社交往来。
⚠️ 分清人：「${a.name}」是**另一个独立的人**，**不是**用户「${n.name}」。上面那段只是你和「${n.name}」的背景；别把「${a.name}」当成「${n.name}」，也别把只属于「${n.name}」的称呼、昵称、记忆、关系硬套到「${a.name}」身上。${e.bNote?`

【机主对「${a.name}」的备注 —— 这是已确立的事实/关系背景，必须当作真实情况严格遵守，不得无视或与之矛盾】：
${e.bNote}`:""}${e.bLearned?`

【你对「${a.name}」逐渐积累的了解 —— 这只是你凭相处得来的印象，**来源是 TA 自己说的，未必属实**，可作参考但别当铁证】：
${e.bLearned}`:""}${e.aSummary?`

【你和「${a.name}」更早聊过的（你自己的记忆/印象，第一人称——原文较久远已归档，这是你记得的部分）：
${e.aSummary}】`:""}
你对 TA 的当前好感度：${s}（-100~100；>0 亲近、=0 普通、<0 才有反感）。

${e.aSummary?"最近的对话":"已经发生的对话"}（"${t.name}:" 是你，"${a.name}:" 是对方）：
"""
${$.length?"见独立消息历史。":"（还没开始，由你起头）"}
"""

要求：
- 你是一个**完整、独立的人格**，有自己的生活、立场和情绪。这条消息是**你主动发的**，一定**事出有因**。先想清楚这次的动机——可以是其中一种或几种，也可以是别的：
  · 好奇「怎么会有 ${a.name} 这么个联系人」、想弄明白你俩是什么关系；
  · 单纯寒暄水聊、维系关系；
  · 有具体的事要问 / 求助 / 约下一次；
  · 打听某件事、套话、试探或确认对方的身份底细；
  · 报备近况、表达在意，或者表达不满、对峙。
  带着这个动机去说，让人能感到你「为什么现在找 TA」。
- 既然是你主动开口，就**贯彻你的目的、保持前后一致**：别莫名其妙地自我矛盾，别明明是自己找上门却突然卑微讨好、低声下气或反过来阴阳怪气。该硬气就硬气，该客气就客气，但都要合乎你的人设与动机。
- 始终保持「${t.name}」的人设、语气、说话习惯，**别 OOC**。
- 依据你们的真实关系（见上方备注）和好感度自然地聊；**不要凭空制造敌意、阴阳怪气、攻击或狗血冲突**——除非你的人设、备注或明显的负好感确实如此。好感为正或中性时就正常、友好地交流。
- 紧扣已有对话的话题往下接，别跳戏、别把对方当成别人。

任务：以「${t.name}」的身份，发给「${a.name}」接下来的消息（3-6 句、可连发几条，IM 风格，信息量够）。
只输出消息正文，不要加「${t.name}:」之类前缀，不要解释、不要旁白。
${E(e.aContact,T)}
然后另起一行，用 [[Δ:+N]] 标注说完这段后你对 TA 的好感变化（N 为 -20~20 的整数，没变化写 [[Δ:0]]）。
如果这次交流让你对「${a.name}」**有了新的认识**（TA 是谁、什么身份、在意什么、透露了什么关键信息——记住这些只是 TA 自己说的、**未必是真的**，写成你的判断），再另起一行用 [[了解:一句话]] 记下来；没有新认识就别写这一行。`;let M="";try{M=await b(r,C,.85,m,$.map(N=>({role:N.speaker==="A"?"assistant":"user",content:N.text})),{charId:t.id,charName:t.name,purpose:"跨角色私聊互动"})}catch{break}const p=_(M,t.name);p.text&&p.identity&&!((L=e.aContact)!=null&&L.identityManual)&&(T=p.identity),l+=p.delta,p.learned&&(k=g(k,p.learned)),p.text&&$.push({speaker:"A",text:p.text});const q=`

### [你和用户「${n.name}」的私聊背景（仅供参考，不是这场对话）]
${c}

### [人际关系 · 「${t.name}」私聊你]
你是「${a.name}」。「${t.name}」正在用手机私聊你。
⚠️ 分清人：「${t.name}」是**另一个独立的人**，**不是**用户「${n.name}」。上面那段只是你和「${n.name}」的背景；别把「${t.name}」当成「${n.name}」，也别把只属于「${n.name}」的称呼、昵称、记忆、关系硬套到「${t.name}」身上。${e.aNote?`

【机主对「${t.name}」的备注 —— 这是已确立的事实/关系背景，必须当作真实情况严格遵守，不得无视或与之矛盾】：
${e.aNote}`:""}${e.aLearned?`

【你对「${t.name}」逐渐积累的了解 —— 凭相处得来的印象，**来源是 TA 自己说的，未必属实**，可作参考别当铁证】：
${e.aLearned}`:""}${e.bSummary?`

【你和「${t.name}」更早聊过的（你自己的记忆/印象，第一人称——原文较久远已归档，这是你记得的部分）：
${e.bSummary}】`:""}
你对 TA 的当前好感度：${i}（-100~100；>0 亲近、=0 普通、<0 才有反感）。

${e.bSummary?"最近的对话":"对话记录"}（"${a.name}:" 是你，"${t.name}:" 是对方）：
"""
见独立消息历史。
"""

要求：
- 你是一个**完整、独立的人格**，有自己的生活、立场和情绪。基于你自己的处境与态度去回应对方，**别一味迎合、也别无故敌对**——你怎么接这话，取决于你的人设、你们的关系和此刻的动机。回应里也可以带上你自己的目的（反问、打听、提条件、回避…）。
- 行为要前后一致、合乎动机，别莫名其妙地自我矛盾或忽冷忽热。
- 始终保持「${a.name}」的人设、语气、说话习惯，**别 OOC**。
- 依据你们的真实关系（见上方备注）和好感度自然回复；**不要凭空制造敌意、阴阳怪气或冲突**——除非人设、备注或明显的负好感确实如此。好感为正或中性时就正常、友好地回。
- 紧扣对方刚说的话回应，别跳戏、别认错人。

任务：以「${a.name}」的身份回复「${t.name}」（3-6 句、可连发几条，IM 风格，信息量够）。
只输出回复正文，不要前缀，不要解释、不要旁白。
${E(e.bContact,A)}
然后另起一行，用 [[Δ:+N]] 标注回完这段后你对 TA 的好感变化（N 为 -20~20 的整数，没变化写 [[Δ:0]]）。
如果这次交流让你对「${t.name}」**有了新的认识**（TA 是谁、身份、在意什么、透露了什么——记住只是 TA 自己说的、**未必为真**，写成你的判断），再另起一行用 [[了解:一句话]] 记下来；没有就别写。`;let D="";try{D=await b(r,q,.85,d,$.map(N=>({role:N.speaker==="B"?"assistant":"user",content:N.text})),{charId:a.id,charName:a.name,purpose:"跨角色私聊互动"})}catch{break}const y=_(D,a.name);y.text&&y.identity&&!((P=e.bContact)!=null&&P.identityManual)&&(A=y.identity),x+=y.delta,y.learned&&(S=g(S,y.learned)),y.text&&$.push({speaker:"B",text:y.text})}const J=(f,C)=>C.split(`
`).map(M=>M.trim()).filter(Boolean).map(M=>`${f}: ${M}`).join(`
`),B=$.map(f=>J(f.speaker==="A"?"我":"对方",f.text)).filter(Boolean).join(`
`),U=Y(B);return{aDetail:B,bDetail:U,aNewIdentity:T,bNewIdentity:A,aDelta:Math.max(-20,Math.min(20,l)),bDelta:Math.max(-20,Math.min(20,x)),aLearnedNew:k,bLearnedNew:S}}async function le(e){const t=Math.max(1,Math.min(8,e.rounds??4)),a=await G(e.host.id),n={char:e.host,user:e.user,timeOptions:{lastInteractionTs:a}},r=I(e.existingDetail||""),s=r.length?r[r.length-1].isMe:!1,i=r.length?!s:!0,o=r.length?s?`
上一句是你（${e.host.name}）说的，**接下来轮到「${e.npcName}」先回**，第一行必须用「对方:」开头。`:`
上一句是「${e.npcName}」说的，**接下来轮到你（${e.host.name}）**，第一行必须用「我:」开头。`:"",m=`

### [人际关系 · 与虚构联系人的聊天]
你是「${e.host.name}」。你正在用手机和「${e.npcName}」私聊。
⚠️ **「${e.npcName}」是另一个独立的人，绝不是用户「${e.user.name}」。** 全程都在跟「${e.npcName}」说话；不要把 TA 当成用户、不要中途改用对用户的口吻/称呼/记忆，也别突然切换说话对象。${e.identity?`对方身份：${e.identity}。`:""}${e.note?`

【机主对「${e.npcName}」的备注 —— 这是已确立的事实/关系背景，必须当作真实情况严格遵守，不得无视或与之矛盾】：
${e.note}`:""}${e.learned?`

【你对「${e.npcName}」已有的了解（之前相处积累的印象，保持前后一致）】：
${e.learned}`:""}
「${e.npcName}」是按你的人设合理虚构出来的人（不是真实存在的角色），由你脑补出 TA 的性格与说话方式。

要求：
- 你（${e.host.name}）是一个**完整、独立的人格**。你发起或推进这段对话一定**事出有因**——动机可以是好奇/打听身份/有事相求/水聊/试探/报备/不满等任意贴合情境的一种或几种，带着它去说、前后一致；既然是你开口，就贯彻目的，别莫名其妙地自我矛盾、卑微讨好或反过来阴阳怪气。
- 始终保持「${e.host.name}」的人设；对方的性格也要前后一致。
- 依据上方备注/身份设定的关系自然地聊；**不要凭空制造敌意、阴阳怪气或狗血冲突**，除非备注/身份/人设确实如此。
- 紧扣已有对话往下接，别跳戏、别认错人。

${e.existingDetail?`已经聊了：
"""
见独立消息历史。
"""
请接着往下聊。${o}`:"现在开始这段对话。"}

任务：生成你（${e.host.name}）和「${e.npcName}」接下来 ${t} 个来回的对话，信息量要够。
格式（**严格遵守**）：
- 每一行都必须以「我:」或「对方:」开头；"我:" 代表你（${e.host.name}），"对方:" 代表「${e.npcName}」。
- 你和「${e.npcName}」**轮流说话、一来一回**；别一个人连说好几轮、别写成独白。
只输出对话行，不要解释、不要旁白、不要重复已有内容。
如果这次让你对「${e.npcName}」有了新的设定/认识（身份、性格、在意的事…），在最末尾另起一行用 [[了解:一句话]] 记下来，方便下次保持一致；没有就别写。`;let d="";try{d=await b(e.api,m,.9,n,r.map(l=>({role:l.isMe?"assistant":"user",content:l.text})),{charId:e.host.id,charName:e.host.name,purpose:"联系人私聊回复"})}catch{return{detail:e.existingDetail||"",learnedNew:""}}d=d.replace(/```/g,"").trim();let u="";d=d.replace(/\[\[\s*了解\s*[:：]\s*([\s\S]*?)\]\]/g,(l,x)=>(u=g(u,String(x).trim()),"")).trim();const c=I(d,i);return{detail:X([...r,...c]),learnedNew:u}}function Z(e,t,a){const n=[{name:t.name,isHost:!0}],r=new Set([t.name.trim()]);for(const i of e.memberCharIds){const o=a.find(d=>d.id===i);if(!o||o.id===t.id||r.has(o.name.trim()))continue;r.add(o.name.trim());const m=[o.description,o.systemPrompt].filter(Boolean).join(`
`).replace(/\s+/g," ").trim().slice(0,400);n.push({name:o.name,persona:m||void 0,isHost:!1})}const s=Q(t.id);for(const i of e.extraMembers){const o=i.trim();if(!o||r.has(o))continue;r.add(o);const m=s.find(u=>u.name.trim()===o),d=m?[m.relation&&`${t.name}的${m.relation}`,m.brief,m.personality&&`性格：${m.personality}`,m.speakingStyle&&`说话方式：${m.speakingStyle}`].filter(Boolean).join("；").slice(0,400):"";n.push({name:o,persona:d||void 0,isHost:!1})}return n}function ee(e,t){const a=[...t].sort((s,i)=>i.length-s.length),n=[];let r;for(const s of e.replace(/```/g,"").split(`
`)){const i=s.trim();if(!i)continue;const o=a.find(m=>{const d=i.slice(m.length);return i.startsWith(m)&&/^\s*[:：]/.test(d)});if(o){const m=i.slice(o.length).replace(/^\s*[:：]\s*/,"").trim();r=o,m&&n.push({speaker:o,text:m})}else r&&!/^[^:：\s]{1,12}\s*[:：]/.test(i)&&n.push({speaker:r,text:i})}return n}function te(e){return e.map(t=>`${t.speaker}: ${t.text}`).join(`
`)}async function ue(e){var u,c,$;const t=Z(e.group,e.host,e.characters);if(t.length<2)throw new Error("群里至少要有一位朋友");const a=Math.max(6,Math.min(30,e.targetLines??14)),n=e.group.lines.slice(-60),r=t.map(l=>l.isHost?`- ${l.name}（就是你自己）`:l.persona?`- ${l.name}：${l.persona}`:`- ${l.name}（你的朋友，性格和说话方式按你对 TA 的了解自然脑补，前后保持一致）`).join(`
`),s=`

### [查手机 · 你和朋友们的群聊]
你是「${e.host.name}」。这是你和朋友们的群「${e.group.name}」，用户「${e.user.name}」**不在这个群里**，看不到这里的聊天。
群成员：
${r}
${e.group.note?`
群的背景（必须遵守）：${e.group.note}
`:""}
要求：
- 写出这个群里接下来自然发生的一段聊天，大约 ${a} 条消息。每个人都保持自己的性格和说话习惯，像真实的朋友群一样：有人刷屏、有人潜水、有人接梗、话题会跳。
- 聊的内容贴合你们最近的生活和当前的时间、季节；可以聊到「${e.user.name}」，但要符合你们的关系，不要每句都绕着 TA。
- 「${e.user.name}」不在群里，不会回话，不要替 TA 说话。
- 只能用上面名单里的名字发言，不要出现名单外的人发言。
${n.length?`
群里最近的聊天：
"""
${te(n)}
"""
请紧接着往下写，不要重复已有内容。`:`
这是这次偷看的开头，直接从一段正在进行的聊天写起。`}

格式（严格遵守）：每一行都是「名字: 内容」，名字必须和名单里的一字不差。一条消息一行，只输出聊天行，不要旁白、不要解释。`,i=await z.buildCharacterRequest({char:{...e.host,memoryPalaceInjection:""},user:e.user,scene:"group.charPrivate"},[{role:"system",content:s},{role:"user",content:"请按上述要求继续。"}]),o=await fetch(`${e.api.baseUrl.replace(/\/+$/,"")}/chat/completions`,{method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${e.api.apiKey}`},body:JSON.stringify({model:e.api.model,messages:i,temperature:.9}),__sullyMeta:{appId:"checkphone",appName:"查手机",charId:e.host.id,charName:e.host.name,purpose:"朋友群聊"}});if(!o.ok)throw new Error(`LLM ${o.status}`);const m=await F(o),d=String((($=(c=(u=m==null?void 0:m.choices)==null?void 0:u[0])==null?void 0:c.message)==null?void 0:$.content)||"");return ee(d,t.map(l=>l.name))}function $e(e,t,a=Date.now()){const n=[...e.lines,...t];return{...e,lines:n.slice(-400),updatedAt:a}}export{$e as a,g as b,me as c,v as d,Z as e,Y as f,se as g,le as h,de as i,ce as j,ie as m,h as n,I as p,ue as r,X as s,oe as t,V as u};
