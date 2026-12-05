"use strict";module.exports={name:"uppercase",category:"utility",aliases:[],description:"Make text UPPERCASE",usage:".uppercase <text>",emoji:"\u{1F520}",ownerOnly:!1,cooldown:3,async execute(s){const{sock:r,from:n,msg:o,args:a}=s,e=c=>r.sendMessage(n,{text:String(c)},{quoted:o}),t=(a||[]).join(" ").trim();return e(t?`\u{1F520} *UPPERCASE*

`+t.toUpperCase():"\u274C Usage: .uppercase <text>")}};
