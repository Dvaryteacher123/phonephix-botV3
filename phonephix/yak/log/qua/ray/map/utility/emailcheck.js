"use strict";module.exports={name:"emailcheck",category:"utility",aliases:["validemail"],description:"Check whether text looks like a valid email address format",usage:".emailcheck <email>",ownerOnly:!1,cooldown:5,async execute(e){const s=t=>e.sock.sendMessage(e.from,{text:String(t)},{quoted:e.msg}),a=String(e.args?.[0]||"").trim();if(!a)return s(`\u274C Usage: ${e.prefix||"."}emailcheck <email>`);const i=/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(a);return s(`\u{1F4E7} *EMAIL FORMAT CHECK*

${a}
${i?"\u2705 Looks valid":"\u274C Not a valid format"}`)}};
