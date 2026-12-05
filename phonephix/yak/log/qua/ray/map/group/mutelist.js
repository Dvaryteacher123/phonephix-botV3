"use strict";const a=require("../../../../../../../utils/groupKit");module.exports=a({name:"mutelist",aliases:["mutedlist","listmuted"],description:"\u{1F507} List muted members in the group",admin:!0,async run({store:n,reply:e,num:i}){const{gs:s}=await n(),t=Array.isArray(s.mutedUsers)?s.mutedUsers:[];if(!t.length)return e("\u2705 Nobody is muted.");const r=t.map((u,m)=>`${m+1}. @${i(u)}`);return e(`\u{1F507} *MUTED MEMBERS (${t.length})*

${r.join(`
`)}`,t.map(String))}});
