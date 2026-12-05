"use strict";module.exports={name:"unmute",category:"group",aliases:["unsilence"],description:"Unmute a group member",usage:".unmute @user",ownerOnly:!1,cooldown:5,async execute(e){const t=async(n,s=[])=>{await e.sock.sendMessage(e.from,{text:String(n),mentions:s},{quoted:e.msg})};try{if(!e.isGroup)return t("\u274C This command can only be used in groups.");let s=(e.msg?.message?.extendedTextMessage?.contextInfo?.mentionedJid||[])[0];if(s||(s=e.msg?.message?.extendedTextMessage?.contextInfo?.participant),!s)return t(`\u274C Please mention or reply to the member you want to unmute.

Example: ${e.prefix||"."}unmute @user`);const a=String(s).split(":")[0],o=await require("../../../../../../../database/models/Setting").getOrCreate(e.sessionId,e.userId),r=o.metadata?.groups?.[e.from];return!r||!Array.isArray(r.mutedUsers)?t("\u274C This member is not muted."):(r.mutedUsers=r.mutedUsers.filter(i=>i!==a),o.markModified("metadata"),await o.save(),t(`\u{1F50A} *MEMBER UNMUTED*

@${a.split("@")[0]} can now send messages again.`,[a]))}catch(n){return console.error("[UNMUTE ERROR]",n),t(`\u274C Failed to unmute the member.

${n?.message||n}`)}}};
