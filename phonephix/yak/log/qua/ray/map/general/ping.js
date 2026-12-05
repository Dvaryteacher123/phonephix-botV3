"use strict";module.exports={name:"ping",category:"general",aliases:["p"],description:"Check bot response speed",usage:".ping",ownerOnly:!1,cooldown:3,async execute(e){try{const s=Date.now();await e.sock.sendMessage(e.from,{text:"\u{1F3D3} *Pinging...*"},{quoted:e.msg});const n=Date.now()-s;await e.sock.sendMessage(e.from,{text:`\u{1F3D3} *PONG!*

\u26A1 Response: *${n}ms*
\u{1F916} PHONEPHIX BOT`},{quoted:e.msg})}catch(s){console.error("[PING ERROR]",s)}}};
