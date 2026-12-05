"use strict";const i=require("../../../../../../../utils/groupKit");module.exports=i({name:"setdesc",aliases:["setgcdesc","changedesc"],description:"\u{1F4DD} Change the group description",usage:"setdesc <text>",admin:!0,botAdmin:!0,async run({sock:s,from:r,raw:e,reply:t,prefix:n}){return e?(await s.groupUpdateDescription(r,e.slice(0,2e3)),t("\u2705 *Group description updated.*")):t(`\u274C Enter the new description.

Example: ${n}setdesc Welcome to our group`)}});
