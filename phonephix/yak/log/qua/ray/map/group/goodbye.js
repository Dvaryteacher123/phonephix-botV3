"use strict";module.exports={name:"goodbye",category:"group",aliases:["goodye"],description:"Enable or disable goodbye messages",usage:".goodbye on / .goodbye off",ownerOnly:!1,cooldown:5,async execute(e){const s=async o=>{await e.sock.sendMessage(e.from,{text:String(o)},{quoted:e.msg})};try{if(!e.isGroup)return s("\u274C This command can only be used in a group.");const o=String(e.args?.[0]||"").toLowerCase();if(!["on","off"].includes(o))return s(`\u274C *Invalid option*

Usage: ${e.prefix||"."}goodbye on
Usage: ${e.prefix||"."}goodbye off`);const a=await require("../../../../../../../database/models/Setting").getOrCreate(e.sessionId,e.userId);return a.metadata||(a.metadata={}),a.metadata.groups||(a.metadata.groups={}),a.metadata.groups[e.from]||(a.metadata.groups[e.from]={}),a.metadata.groups[e.from].goodbye=o==="on",a.markModified("metadata"),await a.save(),s(o==="on"?`\u{1F44B} *GOODBYE ENABLED*

Goodbye messages are now enabled for this group.`:`\u{1F44B} *GOODBYE DISABLED*

Goodbye messages are now disabled for this group.`)}catch(o){return console.error("[GOODBYE ERROR]",o),s(`\u274C Failed to update goodbye settings.

${o?.message||o}`)}}};
