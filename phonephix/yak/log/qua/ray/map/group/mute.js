"use strict";module.exports={name:"mute",category:"group",aliases:["silence"],description:"Mute a group member",usage:".mute @user",ownerOnly:!1,cooldown:5,async execute(e){const r=async(s,a=[])=>{await e.sock.sendMessage(e.from,{text:String(s),mentions:a},{quoted:e.msg})};try{if(!e.isGroup)return r("\u274C This command can only be used in groups.");let a=(e.msg?.message?.extendedTextMessage?.contextInfo?.mentionedJid||[])[0];if(a||(a=e.msg?.message?.extendedTextMessage?.contextInfo?.participant),!a)return r(`\u274C Please mention or reply to the member you want to mute.

Example: ${e.prefix||"."}mute @user`);const t=await require("../../../../../../../database/models/Setting").getOrCreate(e.sessionId,e.userId);t.metadata||(t.metadata={}),t.metadata.groups||(t.metadata.groups={}),t.metadata.groups[e.from]||(t.metadata.groups[e.from]={});const n=t.metadata.groups[e.from];Array.isArray(n.mutedUsers)||(n.mutedUsers=[]);const o=String(a).split(":")[0];return n.mutedUsers.includes(o)||n.mutedUsers.push(o),t.markModified("metadata"),await t.save(),r(`\u{1F507} *MEMBER MUTED*

@${o.split("@")[0]} has been muted.

Their messages will be automatically deleted.`,[o])}catch(s){return console.error("[MUTE ERROR]",s),r(`\u274C Failed to mute the member.

${s?.message||s}`)}}};
