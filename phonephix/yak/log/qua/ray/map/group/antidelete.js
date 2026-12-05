"use strict";const l=require("../../../../../../../database/models/Setting");module.exports={name:"antidelete",aliases:["antidel","antideletemsg"],category:"group",description:"Send deleted messages to your private chat",usage:".antidelete on/off/status",emoji:"\u{1F5D1}\uFE0F",ownerOnly:!0,cooldown:3,async execute(e){const s=e.prefix||".",i=o=>e.sock.sendMessage(e.from,{text:String(o)},{quoted:e.msg});let t;try{t=await l.getOrCreate(e.sessionId,e.userId)}catch{return i("\u274C Failed to load bot settings.")}t.metadata||(t.metadata={});const n=t.metadata,a=String(e.args?.[0]||"").toLowerCase().trim(),r=n.antidelete===!0;if(a==="on"||a==="off"){n.antidelete=a==="on",t.metadata=n,await t.save();try{require("../../../../../../../bot/messages").invalidateSettingsCache(e.sessionId)}catch{}return i(a==="on"?`\u{1F5D1}\uFE0F *ANTIDELETE ON* \u2705

Deleted messages will be sent to your private chat.`:"\u{1F5D1}\uFE0F *ANTIDELETE OFF* \u274C")}if(a==="chat"||a==="owner"){n.antideleteMode=a,n.antidelete=!0,t.metadata=n,await t.save();try{require("../../../../../../../bot/messages").invalidateSettingsCache(e.sessionId)}catch{}return i(a==="chat"?`\u{1F5D1}\uFE0F *ANTIDELETE ON* \u2705

Deleted messages will be reposted in the SAME chat/group.`:`\u{1F5D1}\uFE0F *ANTIDELETE ON* \u2705

Deleted messages will be sent privately to YOU only.`)}const d=n.antideleteMode==="chat"?"same chat":"private to you";return i(`\u{1F5D1}\uFE0F *ANTIDELETE*

Status: ${r?"\u{1F7E2} ON":"\u{1F534} OFF"}
Send to: ${d}

\u2022 ${s}antidelete on
\u2022 ${s}antidelete off
\u2022 ${s}antidelete owner  (private to you)
\u2022 ${s}antidelete chat  (repost in the chat)`)}};
