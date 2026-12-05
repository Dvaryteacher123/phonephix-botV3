"use strict";const d=require("crypto");module.exports={name:"hash",category:"utility",aliases:["md5","sha256"],description:"Hash text using md5/sha1/sha256",usage:".hash <md5|sha1|sha256> <text>",ownerOnly:!1,cooldown:3,async execute(o){const{sock:n,from:h,msg:r,args:e}=o,t=i=>n.sendMessage(h,{text:i},{quoted:r}),s=(e?.[0]||"").toLowerCase(),a=(e||[]).slice(1).join(" ");if(!["md5","sha1","sha256"].includes(s)||!a)return t("\u274C Usage: .hash <md5|sha1|sha256> <text>");const c=d.createHash(s).update(a).digest("hex");return t(`\u{1F512} *${s.toUpperCase()} HASH*

${c}`)}};
