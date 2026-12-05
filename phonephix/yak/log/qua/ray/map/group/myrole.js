"use strict";const c=require("../../../../../../../utils/groupKit");module.exports=c({name:"myrole",emoji:"\u{1FAAA}",aliases:["whoami","myinfo"],description:"\u{1FAAA} See your role and number in this group",cooldown:4,async run({senderPart:o,phoneOf:i,meta:u,meJid:n,num:e,reply:m}){const s=o?o.admin==="superadmin"?"Group Creator \u{1F451}":o.admin==="admin"?"Admin \u{1F6E1}\uFE0F":"Member \u{1F464}":"Unknown \u2754",r=o?i(o):e(n);return m(`\u{1FAAA} *YOUR ROLE*

\u{1F465} Group: ${u.subject}
\u{1F64B} You: @${e(n||r)}
\u{1F4F1} Number: +${r}
\u{1F3F7}\uFE0F Role: ${s}`,n?[n]:[])}});
