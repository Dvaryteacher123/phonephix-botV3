"use strict";const e=require("../../../../../../../database/models/Setting");module.exports={name:"antistatus",category:"group",aliases:["antigroupstatus","antitagstatus","nostatus","antimentionstatus","antistatusmention","antistatusmentions","statusmention"],description:"Delete status posts / status mentions that members send to this group",usage:".antistatus on/off",ownerOnly:!1,cooldown:5,async execute(t){const n=async s=>{await t.sock.sendMessage(t.from,{text:String(s)},{quoted:t.msg})};try{if(!t.isGroup)return n("\u274C This command can only be used in groups.");const s=String(t.args?.[0]||"").toLowerCase().trim();if(!["on","off"].includes(s))return n(`\u{1F6E1}\uFE0F *ANTI-STATUS SETTINGS*

Enable:
\`.antistatus on\`

Disable:
\`.antistatus off\``);const a=await e.getOrCreate(t.sessionId,t.userId);return a.metadata||(a.metadata={}),a.metadata.groups||(a.metadata.groups={}),a.metadata.groups[t.from]||(a.metadata.groups[t.from]={}),a.metadata.groups[t.from].antistatus=s==="on",await a.save(),n(s==="on"?`\u{1F6E1}\uFE0F *ANTI-STATUS ENABLED*

\u2705 Anti-status protection is now ON.

When a non-admin member posts a status to this group (or mentions the group in a status), the message will be deleted.

\u26A0\uFE0F The bot must be a *group admin* to delete messages.`:`\u{1F6E1}\uFE0F *ANTI-STATUS DISABLED*

\u2705 Anti-status protection is now OFF.

Members can share statuses to this group normally.`)}catch(s){return console.error("[ANTISTATUS ERROR]",s),n(`\u274C Failed to update anti-status settings.

${s?.message||s}`)}}};
