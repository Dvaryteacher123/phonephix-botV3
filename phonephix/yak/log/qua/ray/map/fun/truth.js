"use strict";module.exports={name:"truth",category:"fun",aliases:["t"],description:"Get a random truth question",usage:".truth",ownerOnly:!1,cooldown:5,async execute(e){const o=async(s,a=[])=>{await e.sock.sendMessage(e.from,{text:String(s),mentions:a},{quoted:e.msg})},t=["\u{1F914} What is one secret you have never told your friends?","\u{1F602} What is the most embarrassing thing you have ever done?","\u2764\uFE0F Have you ever had a crush on someone who did not know?","\u{1F605} What is the biggest lie you have ever told?","\u{1F440} Whose profile did you last check?","\u{1F525} What is one thing about you that most people do not know?"],n=t[Math.floor(Math.random()*t.length)];return o(`\u256D\u2501\u2501\u2501\u3014 \u{1F3AF} TRUTH \u3015\u2501\u2501\u2501\u256E
\u2503
\u2503 ${n}
\u2503
\u2570\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u256F`)}};
