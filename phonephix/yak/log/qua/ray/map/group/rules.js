"use strict";const t=require("../../../../../../../utils/groupKit");module.exports=t({name:"rules",aliases:["sheria","grouprules"],description:"\u{1F4DC} Show the group rules",async run({meta:r,store:u,reply:e,prefix:n}){const{gs:s}=await u();return s.rules?e(`\u{1F4DC} *RULES - ${r.subject}*

${s.rules}`):e(`\u{1F4DC} This group has no rules yet.
An admin can use *${n}setrules*`)}});
