"use strict";const a=require("../../../../../../../utils/groupKit");module.exports=a({name:"exportmembers",emoji:"\u{1F4C4}",aliases:["memberstxt","exporttxt"],description:"\u{1F4C4} Export the member list as a .txt file",admin:!0,cooldown:20,async run({meta:e,parts:t,phoneOf:r,send:i}){const o=t.map((n,c)=>`${c+1}. +${r(n)}${n.admin==="superadmin"?" (creator)":n.admin?" (admin)":""}`),s=`${e.subject}
Total: ${t.length}

${o.join(`
`)}
`,m=String(e.subject||"group").replace(/[^\w\-]+/g,"_").slice(0,40);return i({document:Buffer.from(s,"utf-8"),mimetype:"text/plain",fileName:`${m}-members.txt`,caption:`\u{1F4C4} *${e.subject}*
\u{1F465} ${t.length} members exported \u2705`})}});
