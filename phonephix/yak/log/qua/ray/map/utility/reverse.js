"use strict";module.exports={name:"reverse",category:"utility",aliases:["flip"],description:"Reverse the given text",usage:".reverse <text>",ownerOnly:!1,cooldown:3,async execute(t){const{sock:r,from:n,msg:o,args:i}=t,e=a=>r.sendMessage(n,{text:a},{quoted:o}),s=(i||[]).join(" ").trim();return e(s?`\u{1F501} *REVERSED*

${s.split("").reverse().join("")}`:"\u274C Usage: .reverse <text>")}};
