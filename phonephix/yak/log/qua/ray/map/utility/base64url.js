"use strict";module.exports={name:"base64url",category:"utility",aliases:[],description:"URL-safe base64 encode/decode. .base64url decode <text>",usage:".base64url <text> | .base64url decode <text>",ownerOnly:!1,cooldown:3,async execute(o){const{sock:n,from:a,msg:c,args:e}=o,t=r=>n.sendMessage(a,{text:r},{quoted:c});if(!e||!e.length)return t("\u274C Usage: .base64url <text>");if(e[0].toLowerCase()==="decode"){const r=e.slice(1).join(" ");try{const s=Buffer.from(r.replace(/-/g,"+").replace(/_/g,"/"),"base64").toString("utf8");return t(`\u{1F513} *DECODED*

${s}`)}catch{return t("\u274C Invalid base64url string.")}}const u=e.join(" "),l=Buffer.from(u,"utf8").toString("base64").replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"");return t(`\u{1F512} *ENCODED*

${l}`)}};
