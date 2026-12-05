"use strict";module.exports={name:"say",category:"general",aliases:["repeat"],description:"Make the bot repeat your message",usage:".say <message>",ownerOnly:!1,cooldown:3,async execute(s){const a=async e=>{await s.sock.sendMessage(s.from,{text:String(e)},{quoted:s.msg})};try{const e=s.args?.join(" ").trim();return a(e||`\u274C *Usage:* ${s.prefix||"."}say <message>

Example: ${s.prefix||"."}say Hello everyone!`)}catch(e){return console.error("[SAY ERROR]",e),a(`\u274C Failed to execute the say command.

${e?.message||e}`)}}};
