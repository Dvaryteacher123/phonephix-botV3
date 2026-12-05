"use strict";const p=require("../../../../../../../utils/groupKit"),N=Number(process.env.WARN_LIMIT)||3;module.exports=p({name:"warnings",aliases:["warnlist","onyo"],description:"\u26A0\uFE0F View warnings for the group or one member",usage:"warnings [@user]",async run({resolveTarget:a,store:u,reply:e,num:c}){const{gs:t}=await u(),i=Number(t.warnLimit)||N,o=t.warns||{},s=a({allowNumber:!1});if(s)return e(`\u26A0\uFE0F @${c(s.jid)}: *${Number(o[s.phone])||0}/${i}*`,[s.jid]);const r=Object.entries(o).filter(([,n])=>Number(n)>0);if(!r.length)return e("\u2705 Nobody has warnings in this group.");const m=r.map(([n])=>`${n}@s.whatsapp.net`),w=r.map(([n,g])=>`\u2022 @${n}: ${g}/${i}`);return e(`\u26A0\uFE0F *GROUP WARNINGS*

${w.join(`
`)}`,m)}});
