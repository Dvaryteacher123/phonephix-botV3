"use strict";const c=require("../../../../../../../utils/groupKit");module.exports=c({name:"linkinfo",aliases:["checklink","gcinfo"],description:"\u{1F50E} View group info from its invite link",usage:"linkinfo <link>",groupOnly:!1,meta:!1,cooldown:5,async run({sock:t,raw:o,reply:e,prefix:a}){const i=o.match(/chat\.whatsapp\.com\/([A-Za-z0-9]{10,})/);if(!i)return e(`\u274C Provide a group link.

Example: ${a}linkinfo https://chat.whatsapp.com/xxxxxxxx`);const n=await t.groupGetInviteInfo(i[1]),s=n.creation?new Date(n.creation*1e3).toISOString().slice(0,10):"-";return e(`\u{1F50E} *${n.subject}*

Members: ${n.size??(n.participants||[]).length}
Created: ${s}
ID: ${n.id}

`+`${n.desc?`\u{1F4DD} ${String(n.desc).slice(0,500)}`:""}`.trimEnd())}});
