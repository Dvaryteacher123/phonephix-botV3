"use strict";const m=require("../../../../../../../utils/groupKit");module.exports=m({name:"tagadmins",aliases:["calladmins","pingadmins"],description:"\u{1F6A8} Tag all group admins",usage:"tagadmins [message]",cooldown:10,async run({send:e,admins:s,partId:a,num:i,raw:t}){const n=s.map(a).filter(Boolean);return n.length?e({text:`\u{1F6A8} *ADMINS*

${t||"Help needed!"}

${n.map(o=>`@${i(o)}`).join(" ")}`,mentions:n}):e({text:"\u274C No admins found."})}});
