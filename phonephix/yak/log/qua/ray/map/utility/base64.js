"use strict";module.exports={name:"base64",category:"utility",aliases:["b64"],description:"Encode text to Base64",usage:".base64 hello world",ownerOnly:!1,cooldown:3,async execute(n){const r=async e=>{await n.sock.sendMessage(n.from,{text:String(e)},{quoted:n.msg})};try{const e=Array.isArray(n.args)?n.args.join(" "):"";if(!e.trim())return r(`\u274C Please provide text to encode.

Example:
\`.base64 hello world\``);const o=Buffer.from(e,"utf8").toString("base64");return r(`\u{1F510} *BASE64 ENCODE*

\u{1F4DD} Input:
${e}

\u{1F511} Encoded:
${o}`)}catch(e){return console.error("[BASE64 ERROR]",e),r(`\u274C Encoding failed.

${e?.message||e}`)}}};
