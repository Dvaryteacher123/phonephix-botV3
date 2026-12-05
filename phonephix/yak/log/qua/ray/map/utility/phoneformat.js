"use strict";module.exports={name:"phoneformat",category:"utility",aliases:[],description:"Clean and format a phone number (digits + country code check)",usage:".phoneformat <number>",ownerOnly:!1,cooldown:5,async execute(e){const o=s=>e.sock.sendMessage(e.from,{text:String(s)},{quoted:e.msg}),n=String(e.args?.[0]||"").trim();if(!n)return o(`\u274C Usage: ${e.prefix||"."}phoneformat <number>`);const t=n.replace(/\D/g,""),r=t.length>=8&&t.length<=15;return o(`\u{1F4DE} *PHONE FORMAT*

Input: ${n}
Digits only: +${t}
${r?"\u2705 Valid length":"\u274C Invalid length (needs country code, 8-15 digits)"}`)}};
