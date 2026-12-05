"use strict";const $=require("../../../../../../../utils/groupKit");module.exports=$({name:"report",aliases:["ripoti","reportadmin"],description:"\u{1F6A8} Report a problem to the admins (reply to a message or give a reason)",usage:"report <reason> (or reply to a message)",cooldown:10,async run({ctx:n,send:d,admins:p,partId:g,num:o,rest:t,resolveTarget:m,reply:c,prefix:l}){const a=(()=>{const e=n.msg?.message?.extendedTextMessage?.contextInfo?.quotedMessage;return e?.conversation||e?.extendedTextMessage?.text||e?.imageMessage?.caption||e?.videoMessage?.caption||""})(),s=m({allowNumber:!1});if(!t&&!s)return c(`\u274C Give a reason or reply to a message.

Example: ${l}report sending spam`);const r=p.map(g).filter(Boolean),i=s?[...r,s.jid]:r,u=`\u{1F6A8} *REPORT TO ADMINS*

From: @${o(n.senderJid||n.senderPhone)}
`+(s?`About: @${o(s.jid)}
`:"")+(t?`Reason: ${t}
`:"")+(a?`Message: "${String(a).slice(0,200)}"
`:"")+`
${r.map(e=>`@${o(e)}`).join(" ")}`,M=n.senderJid?[...i,n.senderJid]:i;return d({text:u,mentions:M})}});
