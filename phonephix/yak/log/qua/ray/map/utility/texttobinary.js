"use strict";module.exports={name:"texttobinary",category:"utility",aliases:["text2bin"],description:"Convert text into binary code",usage:".texttobinary <text>",ownerOnly:!1,cooldown:5,async execute(t){const n=e=>t.sock.sendMessage(t.from,{text:String(e)},{quoted:t.msg}),o=String(t.args?.join(" ")||"").trim();if(!o)return n(`\u274C Usage: ${t.prefix||"."}texttobinary <text>`);const r=o.split("").map(e=>e.charCodeAt(0).toString(2).padStart(8,"0")).join(" ");return n(`\u{1F524} *TEXT \u2192 BINARY*

${r}`)}};
