"use strict";module.exports={name:"collatz",category:"utility",aliases:[],description:"Collatz sequence of a number",usage:".collatz 27",emoji:"\u{1F300}",ownerOnly:!1,cooldown:3,async execute(a){const{sock:i,from:l,msg:c,args:n}=a,o=g=>i.sendMessage(l,{text:String(g)},{quoted:c}),m=(n||[]).join(" ").trim();let e=parseInt(n[0],10);if(!Number.isFinite(e)||e<1||e>1e12)return o("\u274C Usage: .collatz 27");const t=[e];let s=0;for(;e!==1&&s<5e3;)e=e%2?3*e+1:e/2,t.push(e),s++;const r=Math.max(...t),u=t.length>40?t.slice(0,40).join(" \u2192 ")+" \u2192 ...":t.join(" \u2192 ");return o(`\u{1F300} *COLLATZ*

Steps: `+s+`
Highest: `+r+`

`+u)}};
