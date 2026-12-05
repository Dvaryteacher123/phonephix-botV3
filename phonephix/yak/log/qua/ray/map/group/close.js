"use strict";module.exports={name:"close",category:"group",aliases:["lock"],description:"Close the group for members",usage:".close",ownerOnly:!1,cooldown:5,async execute(e){const s=async o=>{await e.sock.sendMessage(e.from,{text:String(o)},{quoted:e.msg})};try{return e.isGroup?(await e.sock.groupSettingUpdate(e.from,"announcement"),s(`\u{1F512} *GROUP CLOSED*

Only group admins can send messages now.`)):s("\u274C This command can only be used in a group.")}catch(o){return console.error("[CLOSE ERROR]",o),s(`\u274C Failed to close the group.

${o?.message||o}`)}}};
