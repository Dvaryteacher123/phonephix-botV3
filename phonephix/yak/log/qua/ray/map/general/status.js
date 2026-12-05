"use strict";const i=require("../../../../../../../database/models/Setting");module.exports={name:"status",aliases:["autostatus","statusview","viewstatus"],category:"general",description:"Enable or disable automatic WhatsApp Status viewing",usage:`.status on
.status off
.status status`,ownerOnly:!1,cooldown:3,async execute(t){const a=async n=>{try{return await t.sock.sendMessage(t.from,{text:String(n)},{quoted:t.msg})}catch(r){console.error("[STATUS REPLY ERROR]",r)}};if(!t.isSessionOwner)return a(`\u274C *Access Denied*

\u{1F451} Only the person who paired this bot session can change Auto Status.`);const e=String(t.args?.[0]||"status").toLowerCase().trim();let s=t.settings;if(!s)try{s=await i.getOrCreate(t.sessionId,t.userId)}catch(n){return console.error("[STATUS SETTINGS ERROR]",n),a("\u274C Failed to load settings.")}const o=s?.metadata?.autoStatus===!0;if(e==="status")return a(`\u{1F441}\uFE0F *AUTO STATUS VIEWER*

Status: ${o?"\u{1F7E2} ON":"\u{1F534} OFF"}

When enabled, the bot will automatically mark incoming WhatsApp Status updates as viewed.

Commands:
\`.status on\`
\`.status off\`
\`.status status\``);if(e!=="on"&&e!=="off")return a("\u{1F441}\uFE0F *AUTO STATUS VIEWER*\n\nUse:\n\n`.status on`\n`.status off`\n`.status status`");s.metadata||(s.metadata={}),s.metadata.autoStatus=e==="on",s.markModified("metadata");try{await s.save()}catch(n){return console.error("[AUTO STATUS SAVE ERROR]",n),a("\u274C Failed to save Auto Status setting.")}return a(e==="on"?`\u{1F441}\uFE0F *AUTO STATUS VIEWER ENABLED* \u2705

\u{1F7E2} The bot will automatically view incoming WhatsApp Status updates.

Use \`.status off\` to disable it.`:`\u{1F441}\uFE0F *AUTO STATUS VIEWER DISABLED* \u{1F534}

The bot will no longer automatically view Status updates.

Use \`.status on\` to enable it again.`)}};
