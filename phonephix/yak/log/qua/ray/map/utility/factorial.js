"use strict";module.exports={name:"factorial",category:"utility",aliases:[],description:"Calculate factorial of a number",usage:".factorial <n>",ownerOnly:!1,cooldown:3,async execute(a){const{sock:s,from:o,msg:c,args:i}=a,n=t=>s.sendMessage(o,{text:t},{quoted:c}),e=parseInt(i?.[0],10);if(!Number.isInteger(e)||e<0||e>170)return n("\u274C Usage: .factorial <n> (0-170)");let r=1n;for(let t=2n;t<=BigInt(e);t++)r*=t;return n(`\u{1F522} *FACTORIAL*

${e}! = ${r.toString()}`)}};
