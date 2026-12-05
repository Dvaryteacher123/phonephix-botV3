"use strict";const p=require("../../../../../../../utils/groupKit"),{codeOf:b}=require("../../../../../../../utils/countryCodes");module.exports=p({name:"countrystats",emoji:"\u{1F30D}",aliases:["countries","gcountries"],description:"\u{1F30D} Member count per country (by phone code)",cooldown:8,async run({meta:i,parts:u,botNums:$,partId:a,phoneOf:d,num:l,reply:r}){const c={};let s=0;for(const e of u){if($.includes(l(a(e))))continue;const n=b(d(e)),t=`${n.name} (+${n.code})`;c[t]=(c[t]||0)+1,s+=1}const o=Object.entries(c).sort((e,n)=>n[1]-e[1]);if(!o.length)return r("\u274C No members found \u{1F605}");const m=o.slice(0,15).map(([e,n],t)=>`${t+1}. \u{1F310} ${e}: *${n}* (${(n/s*100).toFixed(1)}%)`),f=o.length>15?`

\u2026and ${o.length-15} more countries`:"";return r(`\u{1F30D} *COUNTRIES - ${i.subject}*

${m.join(`
`)}${f}

\u{1F465} Total: *${s}*`)}});
