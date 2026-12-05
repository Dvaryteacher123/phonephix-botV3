"use strict";const p=require("crypto");module.exports={name:"passgen",category:"utility",aliases:["genpassword"],description:"Generate a random secure password",usage:".passgen [length]",ownerOnly:!1,cooldown:3,async execute(r){const{sock:o,from:a,msg:c,args:l}=r,g=s=>o.sendMessage(a,{text:s},{quoted:c});let e=parseInt(l?.[0],10);(!e||e<4)&&(e=12),e>64&&(e=64);const t="ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789!@#$%^&*";let n="";const i=p.randomBytes(e);for(let s=0;s<e;s++)n+=t[i[s]%t.length];return g(`\u{1F511} *GENERATED PASSWORD*

${n}`)}};
