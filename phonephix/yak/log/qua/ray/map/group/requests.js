"use strict";const a=require("../../../../../../../utils/groupKit");module.exports=a({name:"requests",aliases:["joinrequests","pending"],description:"\u{1F6C2} List people waiting for join approval",admin:!0,botAdmin:!0,cooldown:5,async run({sock:t,from:r,num:s,reply:n}){const e=await t.groupRequestParticipantsList(r)||[];if(!e.length)return n("\u2705 No pending requests.");const o=e.slice(0,60).map((i,p)=>`${p+1}. +${s(i.jid||i.id)}`);return n(`\u{1F6C2} *JOIN REQUESTS (${e.length})*

${o.join(`
`)}

Approve: .approve <number> or .approveall`)}});
