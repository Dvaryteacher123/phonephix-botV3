"use strict";module.exports={name:"time",category:"utility",aliases:["saa"],description:"Show current time",usage:".time Tanzania",ownerOnly:!1,cooldown:5,async execute(n){const t=async e=>{await n.sock.sendMessage(n.from,{text:String(e)},{quoted:n.msg})};try{const e="Africa/Dar_es_Salaam",a=new Date,i=new Intl.DateTimeFormat("en-GB",{timeZone:e,hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:!1}).format(a),o=new Intl.DateTimeFormat("en-GB",{timeZone:e,day:"2-digit",month:"2-digit",year:"numeric"}).format(a);return t(`\u256D\u2501\u2501\u2501\u3014 \u{1F550} TIME \u3015\u2501\u2501\u2501\u256E
\u2503
\u2503 \u{1F1F9}\u{1F1FF} Tanzania
\u2503 \u{1F4C5} Date: ${o}
\u2503 \u23F0 Time: ${i}
\u2503 \u{1F30D} Zone: Africa/Dar_es_Salaam
\u2503
\u2570\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u256F`)}catch(e){return console.error("[TIME ERROR]",e),t(`\u274C Time failed.

${e?.message||e}`)}}};
