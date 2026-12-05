"use strict";const a=require("../../../../../../../utils/groupKit");module.exports=a({name:"setrules",aliases:["setsheria"],description:"\u{1F4DC} Set the group rules",usage:"setrules <rules>",admin:!0,async run({raw:e,store:r,reply:s,prefix:t}){if(!e)return s(`\u274C Enter the rules.

Example:
${t}setrules 1. Respect everyone
2. No spam`);const{gs:u,save:n}=await r();return u.rules=e.slice(0,3e3),await n(),s(`\u2705 Rules saved. Use *${t}rules* to view them.`)}});
