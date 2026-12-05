"use strict";module.exports={name:"reversewords",category:"utility",aliases:[],description:"Reverse the order of words in a sentence (keeps each word intact)",usage:".reversewords <sentence>",ownerOnly:!1,cooldown:5,async execute(e){const s=n=>e.sock.sendMessage(e.from,{text:String(n)},{quoted:e.msg}),r=String(e.args?.join(" ")||"").trim();return s(r?`\u{1F501} *REVERSED WORD ORDER*

${r.split(/\s+/).reverse().join(" ")}`:`\u274C Usage: ${e.prefix||"."}reversewords <sentence>`)}};
