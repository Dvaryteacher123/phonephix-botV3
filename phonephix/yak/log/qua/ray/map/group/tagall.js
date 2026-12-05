"use strict";const p=["\u{1F525}","\u{1F48E}","\u26A1","\u{1F451}","\u{1F31F}","\u{1F680}","\u{1F4AB}","\u{1F985}","\u{1F3AF}","\u{1F4A5}"];module.exports={name:"tagall",category:"group",aliases:["everyone","all","mentionall"],description:"Mention all group members (vertical list)",usage:".tagall [message]",emoji:"\u{1F4E2}",ownerOnly:!1,cooldown:5,async execute(t){const{sock:o,from:s,msg:l}=t,r=n=>o.sendMessage(s,{text:String(n)},{quoted:l});try{if(!t.isGroup)return r("\u274C This command can only be used in groups.");const n=await o.groupMetadata(s),c=n?.participants||[];if(!c.length)return r("\u274C No group members found.");const a=c.map(e=>e&&e.id).filter(Boolean),u=t.args?.length?t.args.join(" "):"Attention everyone!",m=n.subject||"Group",i=60;for(let e=0;e<a.length;e+=i){const g=a.slice(e,e+i),d=g.map((f,y)=>{const A=String(f).split(":")[0].split("@")[0];return`${p[(e+y)%p.length]} @${A}`}),h=`\u256D\u2501\u2501\u2501\u3014 \u{1F4E2} *TAG ALL* \u3015\u2501\u2501\u2501\u256E
\u2503 \u{1F465} *${m}*
\u2503 \u{1F464} Members: *${a.length}*
\u2503 \u{1F4AC} ${u}
\u2570\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u256F

`;await o.sendMessage(s,{text:(e===0?h:`\u{1F4E2} *TAG ALL* (${Math.floor(e/i)+1})

`)+d.join(`
`)+`

\u26A1 _PhonephixBot_`,mentions:g},e===0?{quoted:l}:{})}}catch(n){return console.error("[TAGALL ERROR]",n),r(`\u274C Failed to tag members.

${n.message}`)}}};
