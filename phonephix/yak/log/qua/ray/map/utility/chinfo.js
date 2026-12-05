"use strict";const a=n=>{const t=String(n||"").match(/channel\/([A-Za-z0-9_-]{10,})/i)||String(n||"").match(/^([A-Za-z0-9_-]{16,})$/);return t?t[1]:""};module.exports={name:"chinfo",category:"utility",aliases:["channelinfo","newsletterinfo"],description:"Show details of a WhatsApp channel (name, followers, ID)",usage:".chinfo <channel link>",emoji:"\u2139\uFE0F",cooldown:5,async execute(n){const t=a((n.args||[])[0]);if(!t)return n.reply(`\u274C Usage: ${n.prefix||"."}chinfo https://whatsapp.com/channel/XXXX`);const e=await n.sock.newsletterMetadata("invite",t);if(!e||!e.id)return n.reply("\u274C Channel not found.");const o=e.creation_time?new Date(Number(e.creation_time)*1e3).toISOString().slice(0,10):"-",r=e.subscribers!==void 0?Number(e.subscribers).toLocaleString("en-US"):"-",i=String(e.description||"").slice(0,400);return n.reply(`\u{1F4E3} *CHANNEL INFO*

\u{1F4DB} Name: ${e.name||"-"}
\u{1F465} Followers: ${r}
\u2705 Verified: ${e.verification==="VERIFIED"?"Yes":"No"}
\u{1F4C5} Created: ${o}
\u{1F194} ID: ${e.id}
`+(i?`
\u{1F4DD} ${i}`:""))}};
