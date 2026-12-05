"use strict";const f=require("../../../../../../../utils/groupKit");module.exports=f({name:"splitteams",emoji:"\u26BD",aliases:["teamsplit","maketeams"],description:"\u26BD Split all members into random teams (2-6)",usage:"splitteams [2-6]",cooldown:10,async run({parts:r,botNums:m,partId:i,phoneOf:l,num:c,args:h,reply:s}){const o=Math.min(Math.max(parseInt(h[0],10)||2,2),6),n=r.filter(e=>!m.includes(c(i(e)))).map(e=>l(e)).filter(Boolean).slice(0,120);if(n.length<o)return s("\u274C Not enough members for that many teams \u{1F605}");for(let e=n.length-1;e>0;e--){const t=Math.floor(Math.random()*(e+1));[n[e],n[t]]=[n[t],n[e]]}const a=Array.from({length:o},()=>[]);n.forEach((e,t)=>a[t%o].push(`+${e}`));const p=["\u{1F534}","\u{1F535}","\u{1F7E2}","\u{1F7E1}","\u{1F7E3}","\u{1F7E0}"],u=a.map((e,t)=>`${p[t]} *Team ${t+1}* (${e.length})
${e.join(`
`)}`).join(`

`);return s(`\u26BD *RANDOM TEAMS*

${u}

\u{1F3C6} Good luck everyone!`)}});
