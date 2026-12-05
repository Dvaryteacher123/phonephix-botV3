"use strict";module.exports={name:"alive",category:"general",aliases:["status"],description:"Check if the bot is online",usage:".alive",ownerOnly:!1,cooldown:3,async execute(o){try{const e=process.uptime(),s=Math.floor(e/86400),t=Math.floor(e%86400/3600),n=Math.floor(e%3600/60),a=Math.floor(e%60),r=`\u256D\u2501\u2501\u2501\u3014 \u{1F916} *PHONEPHIX BOT* \u3015\u2501\u2501\u2501\u256E
\u2503
\u2503 \u{1F7E2} *BOT IS ONLINE*
\u2503
\u2503 \u26A1 Status: Online
\u2503 \u23F1\uFE0F Uptime: ${s}d ${t}h ${n}m ${a}s
\u2503
\u2570\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u256F`;await o.sock.sendMessage(o.from,{text:r},{quoted:o.msg})}catch(e){console.error("[ALIVE ERROR]",e)}}};
