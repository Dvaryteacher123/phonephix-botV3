"use strict";const r=require("../../../../../../../utils/groupKit");module.exports=r({name:"addmode",aliases:["whocanadd"],description:"\u2795 Choose who can add members: admins only or everyone",usage:"addmode admin|all",admin:!0,botAdmin:!0,async run({sock:n,from:m,args:o,reply:e,prefix:a}){const d=String(o[0]||"").toLowerCase();return["admin","all"].includes(d)?(await n.groupMemberAddMode(m,d==="admin"?"admin_add":"all_member_add"),e(d==="admin"?"\u2705 Only *admins* can add members now.":"\u2705 *All members* can add members now.")):e(`\u2795 Usage:
${a}addmode admin
${a}addmode all`)}});
