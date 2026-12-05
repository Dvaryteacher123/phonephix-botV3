"use strict";const u=require("https");function l(r){return new Promise((t,n)=>{u.get(r,a=>{let i="";a.on("data",o=>{i+=o}),a.on("end",()=>{try{t(JSON.parse(i))}catch(o){n(o)}})}).on("error",n)})}module.exports={name:"define",category:"utility",aliases:["meaning","dictionary"],description:"Get the definition of an English word",usage:".define computer",ownerOnly:!1,cooldown:5,async execute(r){const t=async n=>{await r.sock.sendMessage(r.from,{text:String(n)},{quoted:r.msg})};try{const n=Array.isArray(r.args)?r.args.join(" ").trim():"";if(!n)return t(`\u274C Please provide a word.

Example:
\`.define computer\``);const a=`https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(n)}`,i=await l(a);if(!Array.isArray(i)||!i[0])return t(`\u274C No definition found for *${n}*.`);const o=i[0],c=o.meanings||[];let e=`\u256D\u2501\u2501\u2501\u3014 \u{1F4D6} DEFINITION \u3015\u2501\u2501\u2501\u256E
`;return e+=`\u2503
`,e+=`\u2503 \u{1F524} Word: *${o.word||n}*
`,o.phonetic&&(e+=`\u2503 \u{1F50A} ${o.phonetic}
`),e+=`\u2503
`,c.slice(0,3).forEach((s,d)=>{const f=s.partOfSpeech||"Unknown";e+=`\u2503 ${d+1}. *${f}*
`,(s.definitions||[]).slice(0,2).forEach(p=>{e+=`\u2503 \u2022 ${p.definition}
`}),e+=`\u2503
`}),e+="\u2570\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u256F",t(e)}catch(n){return console.error("[DEFINE ERROR]",n),t(`\u274C Could not find a definition.

${n?.message||n}`)}}};
