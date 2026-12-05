"use strict";const r=require("../../../../../../../database/models/Setting");module.exports={name:"welcome",aliases:["welcomegroup"],category:"group",description:"Enable or disable welcome messages",usage:".welcome on/off/status",ownerOnly:!1,cooldown:3,async execute(e){const s=async t=>e.sock.sendMessage(e.from,{text:String(t)},{quoted:e.msg});if(!e.isGroup)return s(`\u274C *GROUP ONLY*

This command can only be used in groups.`);const o=String(e.args?.[0]||"").toLowerCase().trim(),a=await r.getOrCreate(e.sessionId,e.userId);a.metadata||(a.metadata={}),a.metadata.groups||(a.metadata.groups={}),a.metadata.groups[e.from]||(a.metadata.groups[e.from]={});const n=a.metadata.groups[e.from];return o==="status"?s(`\u{1F44B} *WELCOME STATUS*

Status: ${n.welcome?"\u{1F7E2} ON":"\u{1F534} OFF"}`):o!=="on"&&o!=="off"?s(`\u2699\uFE0F *WELCOME SETTINGS*

\u{1F7E2} ${e.prefix||"."}welcome on
\u{1F534} ${e.prefix||"."}welcome off
\u{1F4CA} ${e.prefix||"."}welcome status`):(n.welcome=o==="on",a.markModified("metadata"),await a.save(),s(o==="on"?`\u{1F44B} *WELCOME ENABLED*

\u2705 Welcome message enabled.

When a new member joins,
the bot will send a welcome message.`:`\u{1F44B} *WELCOME DISABLED*

\u{1F534} Welcome message disabled.`))}};
