"use strict";module.exports={name:"spaceout",category:"utility",aliases:[],description:"Put spaces between letters",usage:".spaceout hello",emoji:"\u2194\uFE0F",ownerOnly:!1,cooldown:3,async execute(s){const{sock:o,from:n,msg:r,args:a}=s,e=c=>o.sendMessage(n,{text:String(c)},{quoted:r}),t=(a||[]).join(" ").trim();return e(t?`\u2194\uFE0F *SPACED*

`+[...t].join(" "):"\u274C Usage: .spaceout <text>")}};
