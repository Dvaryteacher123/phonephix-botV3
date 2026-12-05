"use strict";module.exports={name:"rot47",category:"utility",aliases:["r47"],description:"Encode/decode text using ROT47 cipher",usage:".rot47 <text>",ownerOnly:!1,cooldown:5,async execute(e){const r=t=>e.sock.sendMessage(e.from,{text:String(t)},{quoted:e.msg}),o=String(e.args?.join(" ")||"").trim();if(!o)return r(`\u274C Usage: ${e.prefix||"."}rot47 <text>`);const n=o.replace(/[!-~]/g,t=>{const s=t.charCodeAt(0);return String.fromCharCode(33+(s+14)%94)});return r(`\u{1F510} *ROT47*

${n}`)}};
