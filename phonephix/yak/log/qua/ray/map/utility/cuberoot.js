"use strict";module.exports={name:"cuberoot",category:"utility",aliases:[],description:"Cube root of a number",usage:".cuberoot 27",emoji:"\u{1F9CA}",ownerOnly:!1,cooldown:3,async execute(r){const{sock:s,from:n,msg:c,args:e}=r,o=i=>s.sendMessage(n,{text:String(i)},{quoted:c}),u=(e||[]).join(" ").trim(),t=Number(e[0]);return!e[0]||!Number.isFinite(t)?o("\u274C Usage: .cuberoot 27"):o(`\u{1F9CA} *CUBE ROOT*

\u221B`+t+" = "+Number(Math.cbrt(t).toPrecision(12)))}};
