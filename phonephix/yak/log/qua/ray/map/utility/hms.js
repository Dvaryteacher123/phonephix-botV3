"use strict";module.exports={name:"hms",category:"utility",aliases:[],description:"Seconds to hours:minutes:seconds",usage:".hms 3725",emoji:"\u23F1\uFE0F",ownerOnly:!1,cooldown:3,async execute(c){const{sock:m,from:u,msg:g,args:n}=c,o=e=>m.sendMessage(u,{text:String(e)},{quoted:g}),h=(n||[]).join(" ").trim(),s=parseInt(n[0],10);if(!Number.isFinite(s)||s<0)return o("\u274C Usage: .hms 3725");const r=Math.floor(s/3600),i=Math.floor(s%3600/60),a=s%60,t=e=>String(e).padStart(2,"0");return o(`\u23F1\uFE0F *TIME*

`+r+"h "+i+"m "+a+`s
`+t(r)+":"+t(i)+":"+t(a))}};
