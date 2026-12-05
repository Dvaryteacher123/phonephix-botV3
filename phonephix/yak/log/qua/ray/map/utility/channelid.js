"use strict";const a=e=>{const n=String(e||"").match(/channel\/([A-Za-z0-9_-]{10,})/i)||String(e||"").match(/^([A-Za-z0-9_-]{16,})$/);return n?n[1]:""};module.exports={name:"channelid",category:"utility",aliases:["cid","newsletterid"],description:"Get the ID (JID) of a WhatsApp channel from its link",usage:".channelid <channel link>",emoji:"\u{1F4E3}",cooldown:5,async execute(e){const n=a((e.args||[])[0]);if(!n)return e.reply(`\u274C Usage: ${e.prefix||"."}channelid https://whatsapp.com/channel/XXXX`);const t=await e.sock.newsletterMetadata("invite",n);return!t||!t.id?e.reply("\u274C Channel not found."):e.reply(`\u{1F4E3} *CHANNEL ID*

${t.id}

\u{1F4DB} ${t.name||""}`)}};
