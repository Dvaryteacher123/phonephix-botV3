"use strict";module.exports={name:"blocklist",category:"owner",aliases:["blocked","listblocked"],description:"Show the numbers blocked by this account",usage:".blocklist",emoji:"\u26D4",ownerOnly:!0,cooldown:5,async execute(n){const e=await n.sock.fetchBlocklist()||[];if(!e.length)return n.reply("\u2705 You have not blocked anyone.");const o=e.slice(0,100).map((t,l)=>`${l+1}. +${String(t).split("@")[0]}`);return n.reply(`\u26D4 *BLOCKED (${e.length})*

${o.join(`
`)}`+(e.length>100?`

\u2026and ${e.length-100} more`:"")+`

Unblock with ${n.prefix||"."}unblock <number>`)}};
