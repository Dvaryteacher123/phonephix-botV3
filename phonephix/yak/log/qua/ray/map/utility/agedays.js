"use strict";module.exports={name:"agedays",category:"utility",aliases:[],description:"Calculate age in total days from a birth date (YYYY-MM-DD)",usage:".agedays <YYYY-MM-DD>",ownerOnly:!1,cooldown:5,async execute(e){const t=o=>e.sock.sendMessage(e.from,{text:String(o)},{quoted:e.msg}),a=String(e.args?.[0]||"").trim(),s=new Date(a);if(!a||isNaN(s))return t(`\u274C Usage: ${e.prefix||"."}agedays <YYYY-MM-DD>`);const n=Math.floor((Date.now()-s.getTime())/864e5);return t(`\u{1F382} *AGE IN DAYS*

${a} \u2192 ${n.toLocaleString()} days old`)}};
