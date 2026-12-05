"use strict";const i=require("../../../../../../../database/models/Setting");module.exports={name:"mode",aliases:["botmode"],category:"general",description:"Change the bot between public and private mode",usage:`.mode public
.mode private
.mode status`,ownerOnly:!1,cooldown:3,async execute(e){const n=async o=>{try{return await e.sock.sendMessage(e.from,{text:String(o)},{quoted:e.msg})}catch(a){console.error("[MODE REPLY ERROR]",a)}};if(!e.isSessionOwner)return n(`\u274C *Access Denied*

\u{1F451} Only the person who paired this bot session can change the mode.`);const t=String(e.args?.[0]||"").toLowerCase().trim();let s=String(e.settings?.mode||"public").toLowerCase();if(t==="status")return n(`\u2699\uFE0F *BOT MODE STATUS*

Current Mode: ${s==="private"?"\u{1F512} PRIVATE":"\u{1F30D} PUBLIC"}

\u{1F30D} *PUBLIC*
Everyone can use the bot.

\u{1F512} *PRIVATE*
Only the person who paired this session can use the bot.`);if(t!=="public"&&t!=="private")return n(`\u2699\uFE0F *BOT MODE*

Use one of these commands:

\u{1F30D} \`.mode public\`
Allow everyone to use the bot.

\u{1F512} \`.mode private\`
Allow only the session owner to use the bot.

\u{1F4CA} \`.mode status\`
Show the current mode.`);let r=e.settings;if(!r)try{r=await i.getOrCreate(e.sessionId,e.userId)}catch(o){return console.error("[MODE SETTINGS ERROR]",o),n("\u274C Failed to load bot settings.")}try{r.mode=t,await r.save()}catch(o){return console.error("[MODE SAVE ERROR]",o),n(`\u274C Failed to save bot mode.

Please try again.`)}if(t==="public")return n(`\u{1F30D} *PUBLIC MODE ENABLED* \u2705

\u{1F465} Everyone can use this bot now.

Use:
\`.mode private\`
to make the bot private again.`);if(t==="private")return n(`\u{1F512} *PRIVATE MODE ENABLED* \u2705

\u{1F451} Only the person who paired this session can use the bot.

\u{1F6AB} Other users will be denied access.

Use:
\`.mode public\`
to allow everyone again.`)}};
