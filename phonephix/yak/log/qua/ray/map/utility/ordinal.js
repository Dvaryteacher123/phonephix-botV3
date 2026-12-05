"use strict";module.exports={name:"ordinal",category:"utility",aliases:[],description:"Number to ordinal (1st, 2nd, 3rd)",usage:".ordinal 23",emoji:"\u{1F947}",ownerOnly:!1,cooldown:3,async execute(r){const{sock:a,from:i,msg:c,args:n}=r,s=l=>a.sendMessage(i,{text:String(l)},{quoted:c}),u=(n||[]).join(" ").trim(),t=parseInt(n[0],10);if(!Number.isFinite(t))return s("\u274C Usage: .ordinal 23");const e=Math.abs(t),o=e%100,d=o>=11&&o<=13?"th":{1:"st",2:"nd",3:"rd"}[e%10]||"th";return s(`\u{1F947} *ORDINAL*

`+t+d)}};
