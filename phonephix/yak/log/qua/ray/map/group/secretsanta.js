"use strict";const f=require("../../../../../../../utils/groupKit"),i=a=>{const e=[...a];for(let t=e.length-1;t>0;t--){const n=Math.floor(Math.random()*(t+1));[e[t],e[n]]=[e[n],e[t]]}return e};module.exports=f({name:"secretsanta",emoji:"\u{1F385}",aliases:["santa","giftdraw"],description:"\u{1F385} Draw Secret Santa pairs (mention 3+ people, or use a number for random members)",usage:"secretsanta @a @b @c  |  secretsanta 6",cooldown:10,async run({mentioned:a,pool:e,args:t,num:n,reply:c}){let r=a.length>=3?[...new Set(a)]:null;if(!r){const o=Math.min(Math.max(parseInt(t[0],10)||6,3),20);r=i(e).slice(0,o)}if(r.length<3)return c("\u274C Need at least 3 people for Secret Santa \u{1F385}");const s=i(r),l=s.map((o,u)=>`\u{1F381} @${n(o)} \u27A1\uFE0F @${n(s[(u+1)%s.length])}`);return c(`\u{1F385} *SECRET SANTA*

${l.join(`
`)}

\u{1F92B} Keep who you got a secret! \u{1F384}`,s)}});
