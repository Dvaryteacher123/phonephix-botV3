"use strict";const u=require("../../../../../../../database/models/Setting");module.exports={name:"autotyping",aliases:["typing","autotype"],category:"general",description:'Show "typing..." to people when they message the bot',usage:".autotyping on/off/status",ownerOnly:!1,cooldown:3,async execute(t){const o=t.prefix||".",n=s=>t.sock.sendMessage(t.from,{text:String(s)},{quoted:t.msg}),a=String(t.args?.[0]||"").toLowerCase().trim();let e;try{e=await u.getOrCreate(t.sessionId,t.userId)}catch{return n("\u274C Failed to load bot settings.")}const r=e.autoTyping===!0||e.metadata?.autotyping===!0;if(a==="status")return n(`\u2328\uFE0F *AUTOTYPING STATUS*

Status: ${r?"\u{1F7E2} ON":"\u{1F534} OFF"}`);if(a!=="on"&&a!=="off")return n(`\u2328\uFE0F *AUTOTYPING*

Status: ${r?"\u{1F7E2} ON":"\u{1F534} OFF"}

Use:
\u2022 ${o}autotyping on
\u2022 ${o}autotyping off
\u2022 ${o}autotyping status`);const i=a==="on";try{e.autoTyping=i,e.metadata||(e.metadata={}),e.metadata.autotyping=i,await e.save();try{require("../../../../../../../bot/messages").invalidateSettingsCache(t.sessionId)}catch{}}catch{return n("\u274C Failed to save autotyping setting.")}return n(i?`\u2328\uFE0F *AUTOTYPING ENABLED* \u2705

People will see "typing..." when they message you.`:"\u2328\uFE0F *AUTOTYPING DISABLED* \u274C")}};
