"use strict";const o=require("../../../../../../../utils/groupKit");module.exports=o({name:"link",aliases:["grouplink","gclink","getlink"],description:"\u{1F517} Get the group invite link",admin:!0,botAdmin:!0,async run({sock:t,from:e,meta:n,reply:i}){const r=await t.groupInviteCode(e);return i(`\u{1F517} *${n.subject}*

https://chat.whatsapp.com/${r}`)}});
