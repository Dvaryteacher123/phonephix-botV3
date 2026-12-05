"use strict";const a=require("../../../../../../../database/models/Setting");module.exports={name:"mode",category:"owner",aliases:["botmode"],description:"Change bot mode between public and private",usage:".mode private | .mode public",ownerOnly:!1,cooldown:3,async execute(e){const o=async n=>e.sock.sendMessage(e.from,{text:String(n)},{quoted:e.msg});try{if(!e.sessionId)return o(`\u274C *Session Error*

Session ID haijapatikana.`);const n=String(e.args?.[0]||"").trim().toLowerCase();if(n!=="private"&&n!=="public")return o(`\u274C *Invalid Mode*

Tumia:

\u{1F512} ${e.prefix||"."}mode private
\u{1F310} ${e.prefix||"."}mode public`);const r=await a.getOrCreate(e.sessionId,e.userId);return r.mode=n,await r.save(),o(n==="private"?`\u{1F512} *PRIVATE MODE ENABLED*

\u{1F916} Bot mode: *PRIVATE*

\u{1F464} Only the person who paired this bot can use it.
\u{1F451} Global bot owner is also allowed.

\u{1F310} To make the bot public again:
${e.prefix||"."}mode public`:`\u{1F310} *PUBLIC MODE ENABLED*

\u{1F916} Bot mode: *PUBLIC*

\u{1F465} Everyone can use available commands.
\u{1F6E1}\uFE0F Admin commands remain protected.
\u{1F451} Owner commands remain protected.

\u{1F512} To make the bot private again:
${e.prefix||"."}mode private`)}catch(n){return console.error("[MODE ERROR]",n),o(`\u274C *Mode Error*

${n?.message||String(n)}`)}}};
