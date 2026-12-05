"use strict";module.exports={name:"setname",category:"group",aliases:["groupname"],description:"Change group subject/name",usage:".setname New Group Name",ownerOnly:!1,cooldown:5,async execute(r){const n=async e=>{await r.sock.sendMessage(r.from,{text:String(e)},{quoted:r.msg})};try{if(!r.isGroup)return n("\u274C This command can only be used in groups.");const e=Array.isArray(r.args)?r.args.join(" ").trim():"";return e?e.length>100?n(`\u274C The group name is too long.
Please use 100 characters or fewer.`):(await r.sock.groupUpdateSubject(r.from,e),n(`\u2705 *GROUP NAME UPDATED*

\u{1F4DB} New name: *${e}*`)):n(`\u274C Enter the new group name.

Example:
\`.setname PHONEPHIX FAMILY\``)}catch(e){return console.error("[SETNAME ERROR]",e),n(`\u274C Failed to change the group name.

${e?.message||e}`)}}};
