"use strict";module.exports={name:"readingtime",category:"utility",aliases:["readtime"],description:"Estimate how long it takes to read a piece of text",usage:".readingtime <text>",ownerOnly:!1,cooldown:5,async execute(e){const t=a=>e.sock.sendMessage(e.from,{text:String(a)},{quoted:e.msg}),i=String(e.args?.join(" ")||"").trim();if(!i)return t(`\u274C Usage: ${e.prefix||"."}readingtime <text>`);const n=i.split(/\s+/).filter(Boolean).length,s=Math.max(1,Math.ceil(n/200));return t(`\u23F1\uFE0F *READING TIME*

Words: ${n}
Estimated time: ~${s} min (at 200 wpm)`)}};
