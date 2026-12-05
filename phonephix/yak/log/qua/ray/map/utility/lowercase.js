"use strict";module.exports={name:"lowercase",category:"utility",aliases:[],description:"Make text lowercase",usage:".lowercase <text>",emoji:"\u{1F521}",ownerOnly:!1,cooldown:3,async execute(s){const{sock:o,from:r,msg:a,args:n}=s,e=c=>o.sendMessage(r,{text:String(c)},{quoted:a}),t=(n||[]).join(" ").trim();return e(t?`\u{1F521} *LOWERCASE*

`+t.toLowerCase():"\u274C Usage: .lowercase <text>")}};
