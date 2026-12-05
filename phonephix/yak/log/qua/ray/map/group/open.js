"use strict";module.exports={name:"open",category:"group",aliases:["unlock"],description:"Open the group for all members",usage:".open",ownerOnly:!1,cooldown:5,async execute(e){const o=async n=>{await e.sock.sendMessage(e.from,{text:String(n)},{quoted:e.msg})};try{return e.isGroup?(await e.sock.groupSettingUpdate(e.from,"not_announcement"),o(`\u{1F513} *GROUP OPENED*

\u2705 All members can now send messages.`)):o("\u274C This command can only be used in a group.")}catch(n){return console.error("[OPEN ERROR]",n),o(`\u274C Failed to open the group.

${n?.message||n}`)}}};
