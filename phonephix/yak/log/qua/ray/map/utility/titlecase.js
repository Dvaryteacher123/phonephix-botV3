"use strict";module.exports={name:"titlecase",category:"utility",aliases:[],description:"Convert text to Title Case",usage:".titlecase <text>",ownerOnly:!1,cooldown:3,async execute(o){const{sock:a,from:n,msg:r,args:c}=o,t=e=>a.sendMessage(n,{text:e},{quoted:r}),s=(c||[]).join(" ");if(!s)return t("\u274C Usage: .titlecase <text>");const i=s.toLowerCase().replace(/\b\w/g,e=>e.toUpperCase());return t(`\u{1F520} *TITLE CASE*

${i}`)}};
