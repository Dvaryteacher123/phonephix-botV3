"use strict";const c=require("../../../../../../../utils/groupKit");module.exports=c({name:"blacklisted",emoji:"\u{1F4CB}",aliases:["blacklistlist","banned"],description:"\u{1F4CB} Show all blacklisted numbers",admin:!0,cooldown:5,async run({store:t,reply:e}){const{gs:s}=await t(),n=Array.isArray(s.blacklist)?s.blacklist:[];if(!n.length)return e("\u2705 The blacklist is empty \u{1F4CB}");const i=n.slice(0,80).map((a,r)=>`${r+1}. \u26D4 +${a}`),l=n.length>80?`

\u2026and ${n.length-80} more`:"";return e(`\u{1F4CB} *BLACKLIST (${n.length})*

${i.join(`
`)}${l}`)}});
