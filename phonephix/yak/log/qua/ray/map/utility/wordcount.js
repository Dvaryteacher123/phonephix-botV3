"use strict";module.exports={name:"wordcount",category:"utility",aliases:["wc"],description:"Count words and characters in text",usage:".wordcount <text>",ownerOnly:!1,cooldown:3,async execute(s){const{sock:n,from:o,msg:r,args:c}=s,e=d=>n.sendMessage(o,{text:d},{quoted:r}),t=(c||[]).join(" ");if(!t)return e("\u274C Usage: .wordcount <text>");const a=t.trim().split(/\s+/).filter(Boolean).length,l=t.length,i=t.replace(/\s/g,"").length;return e(`\u{1F4CA} *TEXT STATS*

Words: ${a}
Characters: ${l}
Characters (no spaces): ${i}`)}};
