"use strict";module.exports={name:"zeropad",category:"utility",aliases:[],description:"Pad a number with leading zeros",usage:".zeropad 7 4",emoji:"0\uFE0F\u20E3",ownerOnly:!1,cooldown:3,async execute(o){const{sock:a,from:i,msg:c,args:s}=o,n=u=>a.sendMessage(i,{text:String(u)},{quoted:c}),g=(s||[]).join(" ").trim(),t=String(s[0]||""),e=parseInt(s[1],10);if(!/^-?\d+$/.test(t)||!Number.isFinite(e)||e<1||e>50)return n("\u274C Usage: .zeropad 7 4  (number, width up to 50)");const r=t.startsWith("-"),d=r?t.slice(1):t;return n(`0\uFE0F\u20E3 *ZERO PAD*

`+(r?"-":"")+d.padStart(e,"0"))}};
