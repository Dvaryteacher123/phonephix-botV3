"use strict";const d=require("../../../../../../../utils/groupKit");module.exports=d({name:"sendinvite",aliases:["invitelink","alika"],description:"\u{1F4E9} Send the group link to a number (inbox)",usage:"sendinvite <number>",admin:!0,botAdmin:!0,cooldown:10,async run({sock:e,from:i,meta:o,args:a,reply:t,prefix:s}){const n=String(a[0]||"").replace(/[^\d]/g,"");if(n.length<7)return t(`\u274C Enter a number with the country code.

Example: ${s}sendinvite 255712345678`);const r=`${n}@s.whatsapp.net`,u=await e.groupInviteCode(i);return await e.sendMessage(r,{text:`\u{1F4E9} *Invitation*

You have been invited to join the group *${o.subject}*

https://chat.whatsapp.com/${u}`}),t(`\u2705 Invitation sent to +${n}`)}});
