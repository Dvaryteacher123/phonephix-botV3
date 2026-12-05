"use strict";module.exports={name:"square",category:"utility",aliases:[],description:"Square and cube of a number",usage:".square 12",emoji:"\u2B1B",ownerOnly:!1,cooldown:3,async execute(o){const{sock:a,from:i,msg:u,args:s}=o,t=n=>a.sendMessage(i,{text:String(n)},{quoted:u}),c=(s||[]).join(" ").trim(),e=Number(s[0]);if(!s[0]||!Number.isFinite(e))return t("\u274C Usage: .square 12");const r=n=>Number(n.toPrecision(12));return t(`\u2B1B *SQUARE & CUBE*

`+e+"\xB2 = "+r(e*e)+`
`+e+"\xB3 = "+r(e*e*e))}};
