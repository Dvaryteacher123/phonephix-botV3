"use strict";module.exports={name:"secretmessage",category:"fun",aliases:[],description:"Hide text between random symbols for fun",usage:".secretmessage <text>",ownerOnly:!1,cooldown:3,async execute(t){const{sock:n,from:o,msg:r,args:a}=t,e=c=>n.sendMessage(o,{text:c},{quoted:r}),s=(a||[]).join(" ");return e(s?`\u{1F575}\uFE0F \u2022\xB0\u2022\xB0\u2022

${s.split("").join("\u200B")}

\u2022\xB0\u2022\xB0\u2022`:"\u274C Usage: .secretmessage <text>")}};
