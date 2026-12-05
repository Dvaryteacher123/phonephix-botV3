"use strict";module.exports={name:"fibonacci",category:"utility",aliases:["fib"],description:"Print the fibonacci sequence up to N terms",usage:".fibonacci <count>",ownerOnly:!1,cooldown:3,async execute(n){const{sock:o,from:c,msg:i,args:r}=n,a=s=>o.sendMessage(c,{text:s},{quoted:i});let e=parseInt(r?.[0],10);(!e||e<1)&&(e=10),e>50&&(e=50);const t=[0,1];for(let s=2;s<e;s++)t.push(t[s-1]+t[s-2]);return a(`\u{1F522} *FIBONACCI (${e})*

${t.slice(0,e).join(", ")}`)}};
