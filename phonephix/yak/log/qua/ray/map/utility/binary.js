"use strict";module.exports={name:"binary",category:"utility",aliases:["tobinary"],description:'Encode/decode binary. Prefix with "decode " to decode.',usage:".binary <text> | .binary decode <0101...>",ownerOnly:!1,cooldown:3,async execute(r){const{sock:i,from:a,msg:s,args:e}=r,n=t=>i.sendMessage(a,{text:t},{quoted:s});if(!e||!e.length)return n("\u274C Usage: .binary <text>  or  .binary decode <binary>");if(e[0].toLowerCase()==="decode"){const t=e.slice(1).join(" ").split(/\s+/).filter(Boolean);try{const o=t.map(d=>String.fromCharCode(parseInt(d,2))).join("");return n(`\u{1F522} *DECODED*

${o}`)}catch{return n("\u274C Invalid binary input.")}}const c=e.join(" ").split("").map(t=>t.charCodeAt(0).toString(2).padStart(8,"0")).join(" ");return n(`\u{1F522} *BINARY*

${c}`)}};
