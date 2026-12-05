"use strict";module.exports={name:"urlcheck",category:"utility",aliases:["validurl"],description:"Check whether text looks like a valid URL format",usage:".urlcheck <url>",ownerOnly:!1,cooldown:5,async execute(e){const l=s=>e.sock.sendMessage(e.from,{text:String(s)},{quoted:e.msg}),r=String(e.args?.[0]||"").trim();if(!r)return l(`\u274C Usage: ${e.prefix||"."}urlcheck <url>`);let t=!1;try{new URL(r),t=!0}catch{t=!1}return l(`\u{1F517} *URL FORMAT CHECK*

${r}
${t?"\u2705 Looks valid":"\u274C Not a valid URL"}`)}};
