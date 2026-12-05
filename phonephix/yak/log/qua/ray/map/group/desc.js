"use strict";const n=require("../../../../../../../utils/groupKit");module.exports=n({name:"desc",aliases:["gcdesc","groupdesc"],description:"\u{1F4DD} Show the group description",async run({meta:s,reply:r}){const e=String(s.desc||"").trim();return r(e?`\u{1F4DD} *${s.subject}*

${e}`:"\u{1F4DD} This group has no description.")}});
