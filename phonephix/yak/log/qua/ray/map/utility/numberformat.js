"use strict";module.exports={name:"numberformat",category:"utility",aliases:[],description:"Format a number with commas",usage:".numberformat 1234567.89",emoji:"\u{1F522}",ownerOnly:!1,cooldown:3,async execute(n){const{sock:o,from:s,msg:i,args:e}=n,t=a=>o.sendMessage(s,{text:String(a)},{quoted:i}),m=(e||[]).join(" ").trim(),r=Number(String(e[0]||"").replace(/,/g,""));return!e[0]||!Number.isFinite(r)?t("\u274C Usage: .numberformat 1234567.89"):t(`\u{1F522} *NUMBER FORMAT*

`+r.toLocaleString("en-US",{maximumFractionDigits:6}))}};
