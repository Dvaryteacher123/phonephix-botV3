"use strict";const m=require("../../../../../../../utils/groupKit");module.exports=m({name:"delrule",emoji:"\u2702\uFE0F",aliases:["removerule","deleterule"],description:"\u2702\uFE0F Delete one rule by its number",usage:"delrule <number>",admin:!0,cooldown:3,async run({store:u,args:i,reply:n,prefix:s}){const t=parseInt(i[0],10),{gs:l,save:o}=await u(),e=String(l.rules||"").split(`
`).filter(r=>r.trim());if(!e.length)return n("\u{1F4DC} This group has no rules yet.");if(!Number.isInteger(t)||t<1||t>e.length)return n(`\u274C Enter a rule number from 1 to ${e.length} \u2702\uFE0F

Example: ${s}delrule 2`);const a=e.splice(t-1,1)[0];let d=0;return l.rules=e.map(r=>/^\d+\.\s/.test(r)?`${++d}. ${r.replace(/^\d+\.\s/,"")}`:r).join(`
`),await o(),n(`\u2702\uFE0F Deleted rule:
_${a}_

Use *${s}rules* to view the updated list \u{1F4DC}`)}});
