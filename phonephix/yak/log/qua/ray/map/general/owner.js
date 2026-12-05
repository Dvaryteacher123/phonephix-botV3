"use strict";const e=require("../../../../../../../config/config");module.exports={name:"owner",category:"general",aliases:["creator","dev"],description:"Show bot owner information",usage:".owner",ownerOnly:!1,cooldown:5,async execute(n){try{const o=e.owner?.number||e.owner?.phone||e.ownerNumber||"Not configured",r=`\u256D\u2501\u2501\u2501\u3014 \u{1F451} *BOT OWNER* \u3015\u2501\u2501\u2501\u256E
\u2503
\u2503 \u{1F464} Name: *${e.owner?.name||e.ownerName||"Dvary"}*
\u2503 \u{1F4DE} Number: *${o}*
\u2503
\u2503 \u{1F916} Bot: *PHONEPHIX BOT*
\u2503
\u2570\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u256F`;await n.sock.sendMessage(n.from,{text:r},{quoted:n.msg})}catch(o){console.error("[OWNER COMMAND ERROR]",o)}}};
