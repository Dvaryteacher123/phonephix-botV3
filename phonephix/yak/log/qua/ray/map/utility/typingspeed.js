"use strict";module.exports={name:"typingspeed",category:"utility",aliases:["wpm"],description:"Calculate typing speed (WPM) from word count and seconds taken",usage:".typingspeed <words> <seconds>",ownerOnly:!1,cooldown:5,async execute(s){const o=t=>s.sock.sendMessage(s.from,{text:String(t)},{quoted:s.msg}),n=parseFloat(s.args?.[0]),e=parseFloat(s.args?.[1]);if(!n||!e||e<=0)return o(`\u274C Usage: ${s.prefix||"."}typingspeed <words> <seconds>`);const r=(n/(e/60)).toFixed(1);return o(`\u2328\uFE0F *TYPING SPEED*

${n} words in ${e}s \u2248 ${r} WPM`)}};
