"use strict";const h=require("../../../../../../../utils/groupKit");module.exports=h({name:"raffle",emoji:"\u{1F39F}\uFE0F",aliases:["draw","giveaway"],description:"\u{1F39F}\uFE0F Draw random winners (1-10) for a prize",usage:"raffle [winners] [prize]",admin:!0,cooldown:10,async run({pool:t,raw:i,args:s,num:a,send:r}){const o=Math.min(Math.max(parseInt(s[0],10)||1,1),10),l=i.replace(/^\s*\d+\s*/,"").trim()||"a surprise gift",e=[...t],n=[];for(;n.length<o&&e.length;)n.push(e.splice(Math.floor(Math.random()*e.length),1)[0]);if(!n.length)return r({text:"\u274C No members to draw from \u{1F605}"});const c=n.map((m,p)=>`${["\u{1F947}","\u{1F948}","\u{1F949}"][p]||"\u{1F3C5}"} @${a(m)}`).join(`
`);return r({text:`\u{1F39F}\uFE0F *RAFFLE DRAW*

\u{1F381} Prize: *${l}*

${c}

\u{1F389} Congratulations to the winner${n.length>1?"s":""}!`,mentions:n})}});
