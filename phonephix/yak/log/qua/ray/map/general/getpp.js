"use strict";module.exports={name:"getpp",category:"general",aliases:["pp","profilepic","dp"],description:"Get profile picture of a user or group",usage:".getpp",ownerOnly:!1,cooldown:5,async execute(r){try{const{sock:e,from:s,msg:n,isGroup:p}=r;if(!e)return;let t=s;const o=n?.message?.extendedTextMessage?.contextInfo?.mentionedJid;Array.isArray(o)&&o.length>0&&(t=o[0]);const a=n?.message?.extendedTextMessage?.contextInfo?.participant;!o?.length&&a&&(t=a);let i;try{i=await e.profilePictureUrl(t,"image")}catch{i=null}if(!i){await e.sendMessage(s,{text:`\u274C *No profile picture found.*

\u{1F464} User: @${String(t).split("@")[0].split(":")[0]}`,mentions:[t]},{quoted:n});return}await e.sendMessage(s,{image:{url:i},caption:`\u{1F5BC}\uFE0F *PROFILE PICTURE*

\u{1F464} User: @${String(t).split("@")[0].split(":")[0]}

\u{1F916} *PHONEPHIX BOT*`,mentions:[t]},{quoted:n})}catch(e){console.error("[GETPP COMMAND ERROR]",e);try{await r.sock.sendMessage(r.from,{text:`\u274C Failed to get profile picture.

${e?.message||e}`},{quoted:r.msg})}catch{}}}};
