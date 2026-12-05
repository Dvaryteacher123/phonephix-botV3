"use strict";module.exports={name:"add",category:"group",aliases:["invite"],description:"Add a member to the group",usage:".add 2557xxxxxxxx",ownerOnly:!1,cooldown:5,async execute(e){const n=async r=>{await e.sock.sendMessage(e.from,{text:String(r)},{quoted:e.msg})};try{if(!e.isGroup)return n("\u274C This command can only be used in groups.");const r=e.args?.[0];if(!r)return n(`\u274C Usage:
${e.prefix||"."}add 2557xxxxxxxx`);const a=String(r).replace(/\D/g,"");if(a.length<8||a.length>15)return n("\u274C Invalid phone number.");const s=`${a}@s.whatsapp.net`;return await e.sock.groupParticipantsUpdate(e.from,[s],"add"),n(`\u2705 Add request sent for @${a}.`)}catch(r){return console.error("[ADD ERROR]",r),n(`\u274C Failed to add member.

${r.message}`)}}};
