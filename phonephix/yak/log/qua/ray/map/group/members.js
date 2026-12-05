"use strict";const c=require("../../../../../../../utils/groupKit");module.exports=c({name:"members",aliases:["listmembers","memberlist"],description:"\u{1F465} List group members (numbers)",admin:!0,cooldown:5,async run({meta:s,parts:e,num:i,reply:m}){const o=e.slice(0,100).map((n,t)=>`${t+1}. +${i(n.id||n.jid)}${n.admin?" \u{1F451}":""}`),r=e.length>100?`

\u2026and ${e.length-100} more`:"";return m(`\u{1F465} *${s.subject}*
Total: ${e.length}

${o.join(`
`)}${r}`)}});
