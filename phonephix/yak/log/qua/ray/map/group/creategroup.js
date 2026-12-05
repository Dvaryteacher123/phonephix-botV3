"use strict";const p=require("../../../../../../../utils/groupKit");module.exports=p({name:"creategroup",aliases:["newgroup","gcnew"],description:"\u{1F195} Create a new group with you inside (owner only)",usage:"creategroup <name>",owner:!0,groupOnly:!1,meta:!1,cooldown:10,async run({ctx:t,sock:r,raw:e,num:o,reply:n,prefix:i}){if(!e)return n(`\u274C Enter a group name.

Example: ${i}creategroup Phonephix Fans`);const a=o(t.senderJid)||o(t.senderPhone);if(!a)return n("\u274C Your number could not be found.");const s=await r.groupCreate(e.slice(0,100),[`${a}@s.whatsapp.net`]);let u=`\u2705 *Group created*

Name: ${s.subject||e}`;try{const c=await r.groupInviteCode(s.id);u+=`
Link: https://chat.whatsapp.com/${c}`}catch{}return n(u)}});
