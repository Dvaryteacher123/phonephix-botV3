"use strict";module.exports={name:"coinstreak",category:"fun",aliases:[],description:"Flip many coins at once (1-30)",usage:".coinstreak [count]",emoji:"\u{1FA99}",ownerOnly:!1,cooldown:3,async execute(a){const{sock:i,from:r,msg:c,args:t}=a,l=e=>i.sendMessage(r,{text:String(e)},{quoted:c}),m=(t||[]).join(" ").trim();let n=parseInt(t[0],10);Number.isFinite(n)||(n=10),n=Math.max(1,Math.min(30,n));const s=Array.from({length:n},()=>Math.random()<.5?"H":"T"),o=s.filter(e=>e==="H").length;return l("\u{1FA99} *COIN STREAK* ("+n+`)

`+s.join(" ")+`

\u{1F7E1} Heads: `+o+`
\u26AA Tails: `+(n-o))}};
