"use strict";const m=require("../../../../../../../utils/groupKit");module.exports=m({name:"membercount",aliases:["totalmembers","gcount"],description:"\u{1F465} Number of group members",async run({meta:t,parts:e,isAdminPart:r,reply:s}){const n=e.filter(r);return s(`\u{1F465} *${t.subject}*

\u2022 Total: ${e.length}
\u2022 Admins: ${n.length}
\u2022 Members: ${e.length-n.length}`)}});
