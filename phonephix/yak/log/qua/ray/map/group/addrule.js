"use strict";const a=require("../../../../../../../utils/groupKit");module.exports=a({name:"addrule",emoji:"\u{1F4CC}",aliases:["newrule","appendrule"],description:"\u{1F4CC} Add one rule to the group rules",usage:"addrule <rule>",admin:!0,cooldown:3,async run({store:t,raw:n,reply:r,prefix:s}){if(!n)return r(`\u274C Write the rule \u{1F4CC}

Example: ${s}addrule No spam or advertising`);const{gs:l,save:u}=await t(),e=String(l.rules||"").split(`
`).filter(i=>i.trim());return e.length>=40?r("\u274C Too many rules (max 40) \u{1F4DC}"):(e.push(`${e.length+1}. ${n.replace(/\s+/g," ").slice(0,300)}`),l.rules=e.join(`
`).slice(0,3e3),await u(),r(`\u{1F4CC} Rule *#${e.length}* added \u2705

Use *${s}rules* to view all.`))}});
