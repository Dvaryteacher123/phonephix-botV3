"use strict";const d=require("crypto");module.exports={name:"password",category:"utility",aliases:["pass","genpass"],description:"Generate a secure random password",usage:".password 16",ownerOnly:!1,cooldown:5,async execute(s){const a=async e=>{await s.sock.sendMessage(s.from,{text:String(e)},{quoted:s.msg})};try{let e=Number(Array.isArray(s.args)?s.args[0]:16);if(Number.isInteger(e)||(e=16),e<8)return a("\u274C Password length must be at least 8 characters.");if(e>128)return a("\u274C Password length cannot exceed 128 characters.");const t="abcdefghijklmnopqrstuvwxyz",o="ABCDEFGHIJKLMNOPQRSTUVWXYZ",c="0123456789",l="!@#$%^&*()_+-=[]{}<>?",u=t+o+c+l,r=i=>i[d.randomInt(0,i.length)];let n=r(t)+r(o)+r(c)+r(l);for(;n.length<e;)n+=r(u);return n=n.split("").sort(()=>d.randomInt(0,2)*2-1).join(""),a(`\u{1F510} *SECURE PASSWORD*

\u{1F511} Password:
\`${n}\`

\u{1F4CF} Length: ${e} characters
\u{1F6E1}\uFE0F Contains uppercase, lowercase, numbers and symbols.`)}catch(e){return console.error("[PASSWORD ERROR]",e),a(`\u274C Password generation failed.

${e?.message||e}`)}}};
