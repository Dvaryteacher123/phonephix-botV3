"use strict";module.exports={name:"delete",category:"group",aliases:["del"],description:"Delete a replied message",usage:".delete",ownerOnly:!1,cooldown:3,async execute(e){const t=async s=>e.sock.sendMessage(e.from,{text:String(s)},{quoted:e.msg});try{if(!e.isGroup)return t("\u274C This command can only be used in a group.");const s=e.msg?.message?.extendedTextMessage?.contextInfo?.quotedMessage,n=e.msg?.message?.extendedTextMessage?.contextInfo?.stanzaId,a=e.msg?.message?.extendedTextMessage?.contextInfo?.participant;if(!s||!n)return t(`\u274C *Reply to a message first.*

Example:
Reply to a message with *${e.prefix||"."}delete*`);const o={remoteJid:e.from,fromMe:!1,id:n};a&&(o.participant=a),await e.sock.sendMessage(e.from,{delete:o})}catch(s){return console.error("[DELETE ERROR]",s),t(`\u274C *Delete Failed*

${s?.message||s}`)}}};
