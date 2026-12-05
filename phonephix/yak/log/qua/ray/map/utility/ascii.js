"use strict";module.exports={name:"ascii",category:"utility",aliases:["charcode"],description:"Show the ASCII code(s) for a character or word",usage:".ascii <text>",ownerOnly:!1,cooldown:5,async execute(e){const t=s=>e.sock.sendMessage(e.from,{text:String(s)},{quoted:e.msg}),o=String(e.args?.join(" ")||"").trim();if(!o)return t(`\u274C Usage: ${e.prefix||"."}ascii <text>`);const r=o.split("").map(s=>`${s} = ${s.charCodeAt(0)}`).join(`
`);return t(`\u{1F522} *ASCII CODES*

${r}`)}};
