"use strict";module.exports={name:"botinfo",category:"general",aliases:["info","aboutbot"],description:"Show bot information",usage:".botinfo",ownerOnly:!1,cooldown:5,async execute(n){const e=Date.now(),o=process.uptime(),s=Math.floor(o/86400),t=Math.floor(o%86400/3600),a=Math.floor(o%3600/60),r=Math.floor(o%60),c=(process.memoryUsage().rss/1024/1024).toFixed(1),i=`\u{1F916} *PHONEPHIX BOT*

\u256D\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
\u2502 \u{1F468}\u200D\u{1F4BB} Developer: Dvary
\u2502 \u26A1 Version: 1.0.0
\u2502 \u{1F7E2} Status: Online
\u2502 \u{1F4E1} Response: ${Date.now()-e}ms
\u2502 \u{1F4BE} RAM: ${c} MB
\u2502 \u23F1\uFE0F Uptime: ${s}d ${t}h ${a}m ${r}s
\u2502 \u{1F5C4}\uFE0F Database: MongoDB
\u2502 \u{1F50C} Engine: Baileys
\u2570\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500

\u{1F680} *Powered by Dvary*`;return n.sock.sendMessage(n.from,{text:i},{quoted:n.msg})}};
