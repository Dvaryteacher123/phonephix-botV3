"use strict";const $=require("../../../../../../../utils/groupKit");module.exports=$({name:"listcode",emoji:"\u{1F4DE}",aliases:["listcountry","bycode"],description:"\u{1F4DE} List members whose number starts with a country code",usage:"listcode <code>  (e.g. listcode 255)",admin:!0,cooldown:6,async run({parts:i,botNums:s,partId:r,phoneOf:c,num:d,args:a,reply:o,prefix:l}){const t=String(a[0]||"").replace(/\D/g,"");if(!t)return o(`\u274C Enter a country code \u{1F4DE}

Example: ${l}listcode 255`);const n=i.filter(e=>!s.includes(d(r(e)))).map(e=>({phone:c(e),admin:!!e.admin})).filter(e=>e.phone.startsWith(t));if(!n.length)return o(`\u{1F4DE} No members found with code *+${t}*.`);const m=n.slice(0,80).map((e,h)=>`${h+1}. +${e.phone}${e.admin?" \u{1F451}":""}`),u=n.length>80?`

\u2026and ${n.length-80} more`:"";return o(`\u{1F4DE} *+${t} MEMBERS (${n.length})*

${m.join(`
`)}${u}`)}});
