"use strict";const h=require("../../../../../../../utils/groupKit"),{parseDuration:f,human:p}=require("../../../../../../../utils/duration");let o=0;module.exports=h({name:"remindall",emoji:"\u23F0",aliases:["groupreminder","remindgc"],description:"\u23F0 Set a reminder that notifies the whole group later (10s - 24h)",usage:"remindall 30m <message>",admin:!0,cooldown:5,async run({sock:m,from:s,pool:c,args:u,raw:d,timers:r,reply:i,prefix:l}){const e=f(u[0]),n=d.replace(/^\s*\S+\s*/,"").trim();if(!e||!n)return i(`\u274C Give a time and a message \u23F0

Example: ${l}remindall 30m Meeting starts now
(from 10 seconds up to 24 hours)

\u26A0\uFE0F Reminders are lost if the bot restarts.`);o+=1;const a=`remind:${s}:${o}`,g=[...c],t=setTimeout(async()=>{r.delete(a);try{await m.sendMessage(s,{text:`\u23F0 *REMINDER*

${n.slice(0,1500)}`,mentions:g})}catch{}},e);return t.unref&&t.unref(),r.set(a,t),i(`\u23F0 *REMINDER SET*

\u{1F4DD} ${n.slice(0,200)}
\u23F3 In: *${p(e)}*

\u26A0\uFE0F Lost if the bot restarts.`)}});
