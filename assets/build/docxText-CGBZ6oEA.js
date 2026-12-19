import{J as p}from"./vendor-zJ12PYBO.js";import"./vendor-react-oNaM0cDA.js";import"./vendor-capacitor-tLa2qWn0.js";const y=async s=>{var n;const t=await((n=(await p.loadAsync(new Uint8Array(await s.arrayBuffer()))).file("word/document.xml"))==null?void 0:n.async("string"));if(!t)throw new Error("没有在 Word 文件中找到正文");const a=new DOMParser().parseFromString(t,"application/xml");if(a.querySelector("parsererror"))throw new Error("Word 文件正文无法解析");return Array.from(a.getElementsByTagNameNS("*","p")).map(i=>{const r=[];return Array.from(i.getElementsByTagName("*")).forEach(o=>{const e=o.localName;e==="t"?r.push(o.textContent||""):e==="tab"?r.push("	"):(e==="br"||e==="cr")&&r.push(`
`)}),r.join("")}).join(`
`).replace(/\n{3,}/g,`

`).trim()};export{y as extractDocxText};
