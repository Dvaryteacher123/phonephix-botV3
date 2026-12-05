"use strict";const w=require("../../../../../../../utils/groupKit");module.exports=w({name:"topwarned",emoji:"\u{1F6A8}",aliases:["warnboard","warnleaderboard"],description:"\u{1F6A8} Members with the most warnings",admin:!0,cooldown:5,async run({store:a,reply:s}){const{gs:t}=await a(),i=Number(t.warnLimit)||Number(process.env.WARN_LIMIT)||3,r=Object.entries(t.warns||{}).map(([n,e])=>[n,Number(e)||0]).filter(([,n])=>n>0).sort((n,e)=>e[1]-n[1]).slice(0,10);if(!r.length)return s("\u2705 Nobody has warnings in this group \u{1F389}");const o=["\u{1F947}","\u{1F948}","\u{1F949}"],m=r.map(([n,e],c)=>`${o[c]||"\u26A0\uFE0F"} @${n} \u2014 *${e}/${i}*`);return s(`\u{1F6A8} *MOST WARNED MEMBERS*

${m.join(`
`)}`,r.map(([n])=>`${n}@s.whatsapp.net`))}});
