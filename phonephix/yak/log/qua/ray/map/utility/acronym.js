"use strict";module.exports={name:"acronym",category:"utility",aliases:[],description:"Build an acronym from a phrase",usage:".acronym <phrase>",ownerOnly:!1,cooldown:3,async execute(a){const{sock:n,from:o,msg:t,args:c}=a,e=s=>n.sendMessage(o,{text:s},{quoted:t}),r=(c||[]).join(" ").trim();if(!r)return e("\u274C Usage: .acronym <phrase>");const i=r.split(/\s+/).map(s=>s[0]?.toUpperCase()||"").join("");return e(`\u{1F520} *ACRONYM*

${i}`)}};
