"use strict";module.exports={name:"decode",category:"utility",aliases:["urldecode"],description:"Decode URL-encoded text",usage:".decode hello%20world",ownerOnly:!1,cooldown:3,async execute(o){const n=async e=>{await o.sock.sendMessage(o.from,{text:String(e)},{quoted:o.msg})};try{const e=Array.isArray(o.args)?o.args.join(" "):"";if(!e.trim())return n(`\u274C Please provide encoded text.

Example:
\`.decode hello%20world\``);const r=decodeURIComponent(e);return n(`\u{1F513} *URL DECODE*

\u{1F511} Encoded:
${e}

\u{1F4DD} Result:
${r}`)}catch(e){return console.error("[DECODE ERROR]",e),n("\u274C Invalid encoded text.")}}};
