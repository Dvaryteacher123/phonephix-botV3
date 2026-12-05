"use strict";module.exports={name:"mock",category:"fun",aliases:["spongebob","mockingcase"],description:"Convert text to sPoNgEbOb mOcKiNg case",usage:".mock <text>",ownerOnly:!1,cooldown:3,async execute(t){const{sock:n,from:c,msg:a,args:r}=t,o=e=>n.sendMessage(c,{text:e},{quoted:a}),s=(r||[]).join(" ");if(!s)return o("\u274C Usage: .mock <text>");const g=s.split("").map((e,i)=>i%2===0?e.toLowerCase():e.toUpperCase()).join("");return o(`\u{1F438} *MOCKING TEXT*

${g}`)}};
