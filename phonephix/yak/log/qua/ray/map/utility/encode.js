"use strict";module.exports={name:"encode",category:"utility",aliases:["urlencode"],description:"Encode text for use in URLs",usage:".encode hello world",ownerOnly:!1,cooldown:3,async execute(n){const o=async e=>{await n.sock.sendMessage(n.from,{text:String(e)},{quoted:n.msg})};try{const e=Array.isArray(n.args)?n.args.join(" "):"";if(!e.trim())return o(`\u274C Please provide text to encode.

Example:
\`.encode hello world\``);const r=encodeURIComponent(e);return o(`\u{1F510} *URL ENCODE*

\u{1F4DD} Input:
${e}

\u{1F511} Encoded:
${r}`)}catch(e){return console.error("[ENCODE ERROR]",e),o(`\u274C Encoding failed.

${e?.message||e}`)}}};
