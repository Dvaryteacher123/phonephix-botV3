"use strict";module.exports={name:"atbash",category:"utility",aliases:[],description:"Encode/decode text using the Atbash cipher",usage:".atbash <text>",ownerOnly:!1,cooldown:5,async execute(e){const s=t=>e.sock.sendMessage(e.from,{text:String(t)},{quoted:e.msg}),r=String(e.args?.join(" ")||"").trim();if(!r)return s(`\u274C Usage: ${e.prefix||"."}atbash <text>`);const n=r.replace(/[a-zA-Z]/g,t=>{const o=t===t.toUpperCase()?65:97,a=25-(t.toUpperCase().charCodeAt(0)-65);return String.fromCharCode(o+a)});return s(`\u{1F510} *ATBASH*

${n}`)}};
