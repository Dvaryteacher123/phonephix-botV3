"use strict";module.exports={name:"invertcase",category:"utility",aliases:["togglecase"],description:"Flip the case of every letter in a text",usage:".invertcase <text>",ownerOnly:!1,cooldown:5,async execute(t){const s=e=>t.sock.sendMessage(t.from,{text:String(e)},{quoted:t.msg}),n=String(t.args?.join(" ")||"").trim();if(!n)return s(`\u274C Usage: ${t.prefix||"."}invertcase <text>`);const r=n.split("").map(e=>e===e.toUpperCase()?e.toLowerCase():e.toUpperCase()).join("");return s(`\u{1F524} *INVERTED CASE*

${r}`)}};
