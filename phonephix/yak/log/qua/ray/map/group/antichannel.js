"use strict";const s=require("../../../../../../../database/models/Setting");module.exports={name:"antichannel",aliases:["antichan","nochannel"],category:"group",description:"Delete messages forwarded from channels in this group",usage:".antichannel on/off/status",emoji:"\u{1F4E2}",ownerOnly:!0,cooldown:3,async execute(e){const n=r=>e.sock.sendMessage(e.from,{text:String(r)},{quoted:e.msg});if(!e.isGroup)return n("\u274C This command works only in groups.");let a;try{a=await s.getOrCreate(e.sessionId,e.userId)}catch{return n("\u274C Failed to load bot settings.")}a.metadata||(a.metadata={}),a.metadata.groups||(a.metadata.groups={}),a.metadata.groups[e.from]||(a.metadata.groups[e.from]={});const o=a.metadata.groups[e.from],t=String(e.args?.[0]||"").toLowerCase().trim();if(t==="on"||t==="off"){o.antichannel=t==="on",a.markModified("metadata"),await a.save();try{require("../../../../../../../bot/messages").invalidateSettingsCache(e.sessionId)}catch{}return n(t==="on"?`\u{1F4E2} *ANTICHANNEL ON* \u2705

Channel forwards will be deleted here (admins are not affected).

_Make sure the bot is an admin._`:"\u{1F4E2} *ANTICHANNEL OFF* \u274C")}return n(`\u{1F4E2} *ANTICHANNEL*

Status: ${o.antichannel?"\u{1F7E2} ON":"\u{1F534} OFF"}

\u2022 ${e.prefix||"."}antichannel on
\u2022 ${e.prefix||"."}antichannel off`)}};
