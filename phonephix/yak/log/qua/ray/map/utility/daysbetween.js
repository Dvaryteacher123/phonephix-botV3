"use strict";module.exports={name:"daysbetween",category:"utility",aliases:[],description:"Calculate the number of days between two dates (YYYY-MM-DD)",usage:".daysbetween <YYYY-MM-DD> <YYYY-MM-DD>",ownerOnly:!1,cooldown:5,async execute(e){const t=r=>e.sock.sendMessage(e.from,{text:String(r)},{quoted:e.msg}),[s,a]=e.args||[],n=new Date(s),Y=new Date(a);if(!s||!a||isNaN(n)||isNaN(Y))return t(`\u274C Usage: ${e.prefix||"."}daysbetween <YYYY-MM-DD> <YYYY-MM-DD>`);const o=Math.round(Math.abs(Y-n)/864e5);return t(`\u{1F4C5} *DAYS BETWEEN*

${s} \u2192 ${a}
${o} day(s)`)}};
