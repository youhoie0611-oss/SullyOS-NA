var w=Object.defineProperty;var C=(e,t,n)=>t in e?w(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n;var l=(e,t,n)=>C(e,typeof t!="symbol"?t+"":t,n);import{jb as b}from"./main-CwIM5tut.js";import{ak as E}from"./useLocalBackHandler-B7_g9Uxu.js";import{D,b as N,c as R,A as k,d as P,a as T}from"./avatarTouch-DnjRBf6T.js";const G=4096,F=200,H=E,Z=({characterName:e,coreContext:t})=>`你是角色表演顾问。请阅读下面由 ContextBuilder 生成的完整角色上下文，为「${e}」提炼一份“视频通话表演人格”。

只总结会稳定影响表演的特质：情绪外露程度、习惯性神态、眼神、身体距离、动作幅度、害羞/生气/亲密时的反应，以及说话节奏。不要复述世界观、经历、当前事件、记忆细节、用户隐私、提示词规则，也不要编造模型没有的动作名。

要求：
- 200 个中文字符以内，信息密度高；
- 保留角色矛盾感和细微差别，不要压成“温柔、开朗”这类空泛标签；
- 使用第三人称、可直接交给动作导演的表演说明；
- 只输出严格 JSON，不要解释。

输出格式：
{"persona":"……"}

## 完整角色上下文
${t.trim()||"（角色上下文为空）"}`,V=(e,t)=>Array.from(e).slice(0,t).join(""),Y=e=>{const t=b(e),n=typeof t=="string"?t:(t==null?void 0:t.persona)??(t==null?void 0:t.summary)??(t==null?void 0:t.performance_persona),s=String(e||"").replace(/^```(?:json)?\s*/i,"").replace(/\s*```$/i,"").replace(/^\s*(?:视频通话)?表演人格\s*[:：]\s*/i,""),a=String(n??s).replace(/\s+/g," ").trim();return!a||/^[\[{]/.test(a)?null:V(a,F)},$=e=>{const t=(e||"").replace(/\r\n?/g,`
`).trim();if(!t)return[];const n=[];let s=0;const a=r=>{const i=t.slice(s,r),f=i.search(/\S/),c=i.trim();c&&n.push({text:c,start:s+Math.max(0,f)}),s=r};for(let r=0;r<t.length;r+=1){if(!/[。！？!?；;\n]/.test(t[r]))continue;let i=r+1;for(;i<t.length&&/[。！？!?；;\n]/.test(t[i]);)i+=1;a(i),r=i-1}a(t.length);const m=Math.max(1,t.length);return n.slice(0,12).map((r,i)=>({text:r.text,at:i===0?0:Math.max(0,Math.min(.98,r.start/m))}))},q=e=>!!(e!=null&&e.direction&&e.endDirection)&&Number.isFinite(Number(e==null?void 0:e.holdMs))&&Number(e==null?void 0:e.holdMs)>=120&&Number(e==null?void 0:e.holdMs)<=5e3,Q=(e,t)=>!!(e!=null&&e.length)&&(!Number.isFinite(t)||e.length===Math.max(0,Math.floor(t)))&&e.every(q),W=(e,t)=>{const n=$(t);if(!n.length||e.length!==n.length)throw new Error(`动作导演必须为每句话返回一个动作：需要 ${n.length} 个，实际 ${e.length} 个；未保存，也不会重试`);return e.map((s,a)=>({...s,at:n[a].at}))},z=(e,t)=>{const n=(e||"").trim();return n.length>t?`${n.slice(0,t)}
[内容已截断]`:n},tt=({characterName:e,personality:t,reply:n,modelActions:s=[]})=>`你是视频通话的动作导演。你的任务不是续写、评价或改写台词，而是给一段已经定稿的台词排练 VRM / Live2D 表演。

你只能依据下面两项：
1. 角色「${e}」的性格设定
2. 本轮已经定稿的输出

不要猜测此前发生过什么，不要补全聊天上下文，不要让动作表达台词里没有的事件或情绪。

## 角色性格
${t.trim()||"（未提供额外性格描述，按自然克制的通话表演处理）"}

## 本轮定稿输出
${z(n,8e3)}

## 逐句动作结构
- 每句话只对应一个 cue，但 cue 内必须包含 start、hold_ms、end 三部分。
- start 是开口时的起始动作；hold_ms 是中段保持时长，范围 120 到 5000 毫秒；end 是句末收尾动作。
- 收尾不是机械回到默认站姿：应根据语气自然落住、移开视线、松开表情或回正身体，并为下一句话留出衔接。
- 不要让 start 与 end 完全相同；不要在 start 与 end 中重复触发同一个一次性 model_action。

如果输出同时含中文正文和 <语音> 翻译，它们是同一句话的两个版本，不是两段连续台词。按实际朗读时的语义节拍排练。

## 可用字段
- emotion: neutral / happy / sad / angry / fearful / disgusted / surprised / calm / relaxed
- gesture: idle / talk / nod / shake / tilt / explain / wave / shy / lean-in / lean-back
- face: 可多选 wink / grin / pout / blush / eyes-closed / smile-eyes / brow-up / brow-sad / brow-angry
- camera: close / medium / wide / push-in / pull-out
- gaze: viewer / left / right / down
- intensity: 0.2 到 1
${s.length?`- model_actions: 可选数组，最多 3 个，只能从以下模型专属动作中选择：
${s.slice(0,40).map(a=>{const m=[a.kind,...(a.tags||[]).slice(0,3)].filter(Boolean).join(" · ");return`  - ${a.id}: ${a.name.slice(0,64)}${m?` [${m}]`:""}`}).join(`
`)}`:"- model_actions: 当前没有可用的模型专属动作，请省略"}

## 排练原则
- 先想这个角色会怎样自然地说出这句话，再安排脸、视线、身体和镜头；性格优先于炫技。
- 平静台词保持克制；每句话固定一个 cue，动作变化写在 cue 内的 start → hold_ms → end，不要额外增加过场 cue。
- 第一句 at 必须为 0；后续 at 是对应句子在朗读进度中的起点，范围 0 到 1。
- close / push-in 只用于确实值得靠近的情绪重音；不要每句都拉镜头。
- model_actions 是叠加层，不替代 emotion / gesture / face：选了专属表情仍要安排身体手势，选了身体动作仍要安排脸和视线。
- faces 不能成为一拍的唯一变化；除非台词明确要求静止，每拍都要让 gesture、身体 XYZ 或一个匹配的 motion 动作承担可见变化。
- 白名单存在语义匹配的 motion 时优先使用；大多数自然表演的 intensity 应在 0.6-0.95，只有角色刻意压低反应时才更轻。
- 同一拍最多选一个 expression；只有不同 kind 或不同身体通道的动作才组合，禁止为了热闹堆动作，禁止编造 ID。
- 不要输出解释，不要复述台词，只输出严格 JSON。

输出格式：
{
  "cues": [
    {
      "at": 0,
      "hold_ms": 900,
      "start": {
        "emotion": "calm",
        "gesture": "talk",
        "face": [],
        "camera": "medium",
        "gaze": "viewer",
        "intensity": 0.65,
        "model_actions": []
      },
      "end": {
        "emotion": "relaxed",
        "gesture": "idle",
        "face": ["smile-eyes"],
        "camera": "medium",
        "gaze": "viewer",
        "intensity": 0.45,
        "model_actions": []
      }
    }
  ]
}`,v=(e,t)=>{const n=String(e??"").trim().toLowerCase().replace(/_/g,"-");return t.includes(n)?n:void 0},O=e=>{const t=Array.isArray(e)?e:typeof e=="string"?e.split(","):[];return[...new Set(t.map(n=>v(n,N)).filter(n=>!!n))]},B=e=>["emotion","gesture","face","faces","camera","gaze","intensity","model_action","modelAction","model_actions","modelActions"].some(t=>e[t]!==void 0),L=(e,t)=>{const n=e.model_actions??e.modelActions,s=[...Array.isArray(n)?n:typeof n=="string"?n.split(","):[],e.model_action??e.modelAction];return[...new Set(s.map(a=>t.get(String(a??"").trim().toLowerCase())).filter(a=>!!a))].slice(0,3)},S=(e,t,n)=>{if(!B(e))return null;const s=v(e.emotion,T),a=v(e.gesture,P),m=v(e.camera,k),r=v(e.gaze,R),i=Number(e.intensity),f=O(e.face??e.faces),c=L(e,n),u={...t,...s?{emotion:s}:{},...a?{gesture:a}:{},...m?{camera:m}:{},...r?{gaze:r}:{},...Number.isFinite(i)?{intensity:Math.max(.2,Math.min(1,i))}:{}};return f.length?u.faces=f:delete u.faces,c.length?(u.modelAction=c[0],u.modelActions=c):(delete u.modelAction,delete u.modelActions),u},et=(e,t=[],n=6)=>{const s=b(e),a=Array.isArray(s)?s:s==null?void 0:s.cues;if(!Array.isArray(a)||!a.length)return null;const m=new Map(t.map(o=>[o.toLowerCase(),o])),r=Number(n),i=Number.isFinite(r)?Math.max(1,Math.min(12,Math.floor(r))):6;let f=D;const c=[],u=a.filter(o=>!!o&&typeof o=="object"&&!Array.isArray(o)).map((o,h)=>({item:o,index:h,at:Number(o.at)})).sort((o,h)=>{const p=Number.isFinite(o.at)?o.at:o.index===0?0:1,d=Number.isFinite(h.at)?h.at:h.index===0?0:1;return p-d||o.index-h.index}).slice(0,i);for(const o of u){const h=o.item.start??o.item.direction,p=h&&typeof h=="object"&&!Array.isArray(h)?h:o.item,d=S(p,f,m);if(!d)continue;const A=o.item.end??o.item.end_direction??o.item.endDirection,y=A&&typeof A=="object"&&!Array.isArray(A)&&S(A,d,m)||void 0,g=Number(o.item.hold_ms??o.item.holdMs);f=y||d,c.push({direction:d,at:Number.isFinite(o.at)?Math.max(0,Math.min(1,o.at)):c.length?1:0,...y?{endDirection:y}:{},...Number.isFinite(g)?{holdMs:Math.max(120,Math.min(5e3,Math.round(g)))}:{}})}return c.length?(c[0]={...c[0],at:0},c):null},x=e=>Math.max(0,Math.min(1,e)),nt=e=>{const t=e||(typeof navigator<"u"?navigator:void 0);return t?/iPad|iPhone|iPod/i.test(t.userAgent)||t.platform==="MacIntel"&&t.maxTouchPoints>1:!1},U=(e,t)=>{const n=Math.max(.05,t*.996,e),s=e/(n*.85);return{level:s<.06?0:x(s),peak:n}},j=(e,t)=>{const n=e+t;return n<.001?.5:x(t/n)};class st{constructor(){l(this,"frame",{level:0,vowel:.5,active:!1});l(this,"context",null);l(this,"analyser",null);l(this,"streamAnalyser",null);l(this,"streamTimeData",null);l(this,"streamFreqData",null);l(this,"attachedElement",null);l(this,"timeData",null);l(this,"freqData",null);l(this,"peak",.12);l(this,"playing",!1);l(this,"broken",!1);l(this,"lastSampleAt",0);l(this,"smoothedLevel",0);l(this,"smoothedVowel",.5)}ensureContext(){if(this.broken)return null;if(this.context&&this.context.state!=="closed")return this.context;if(typeof window>"u")return null;const t=window.AudioContext||window.webkitAudioContext;if(!t)return this.broken=!0,null;try{return this.context=new t,this.context}catch{return this.broken=!0,null}}async unlock(){const t=this.ensureContext();if(!t)return!1;if(t.state==="running")return!0;try{return await t.resume(),String(t.state)==="running"}catch{return!1}}attach(t){if(this.broken)return!1;if(this.attachedElement===t)return!!this.analyser;const n=this.ensureContext();if(!n||n.state!=="running")return!1;try{const s=n.createAnalyser();return s.fftSize=1024,s.smoothingTimeConstant=.5,n.createMediaElementSource(t).connect(s),s.connect(n.destination),this.context=n,this.analyser=s,this.attachedElement=t,this.timeData=new Uint8Array(s.fftSize),this.freqData=new Uint8Array(s.frequencyBinCount),!0}catch{return this.broken=!0,!1}}useStreamAnalyser(t){this.streamAnalyser!==t&&(this.streamAnalyser=t,this.streamTimeData=t?new Uint8Array(t.fftSize):null,this.streamFreqData=t?new Uint8Array(t.frequencyBinCount):null,this.lastSampleAt=0)}setActive(t){this.playing=t,t||(this.smoothedLevel=0,this.frame={level:0,vowel:this.smoothedVowel,active:!1})}sample(t){var p;if(!this.playing)return this.frame;const n=this.streamAnalyser||this.analyser,s=this.streamAnalyser?this.streamTimeData:this.timeData,a=this.streamAnalyser?this.streamFreqData:this.freqData,m=((p=this.streamAnalyser)==null?void 0:p.context)||this.context;if(!n||!s||!a||!m)return this.frame={level:0,vowel:.5,active:!1},this.frame;if(t-this.lastSampleAt<8)return this.frame;this.lastSampleAt=t,n.getByteTimeDomainData(s);let r=0;for(let d=0;d<s.length;d+=1){const A=(s[d]-128)/128;r+=A*A}const i=Math.sqrt(r/s.length),f=U(i,this.peak);this.peak=f.peak;const c=f.level>this.smoothedLevel?.55:.22;this.smoothedLevel+=(f.level-this.smoothedLevel)*c,n.getByteFrequencyData(a);const u=m.sampleRate/2/a.length,o=(d,A)=>{const y=Math.max(0,Math.floor(d/u)),g=Math.min(a.length-1,Math.ceil(A/u));let _=0;for(let M=y;M<=g;M+=1)_+=a[M];return _/Math.max(1,g-y+1)/255},h=j(o(120,900),o(1e3,3600));return this.smoothedVowel+=(h-this.smoothedVowel)*.25,this.frame={level:x(this.smoothedLevel),vowel:x(this.smoothedVowel),active:!0},this.frame}dispose(){this.useStreamAnalyser(null),this.playing=!1,this.analyser=null,this.attachedElement=null,this.timeData=null,this.freqData=null;const t=this.context;this.context=null,t&&t.close().catch(()=>{})}}export{F as A,st as C,H as a,G as b,W as c,Z as d,tt as e,et as f,$ as g,Q as i,Y as p,nt as s};
