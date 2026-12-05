"use strict";const n=require("../../../../../../../config/config"),f=require("../../../../../../../utils/logger");module.exports={name:"broadcast",category:"owner",aliases:["bc","announce"],description:"Broadcast a message to all chats",usage:"broadcast <message>",ownerOnly:!0,cooldown:30,async run(t,{reply:c,replyError:i}){try{const a=t.query;if(!a){let e=`\u256D\u2501\u2501\u2501\u3014 *${n.bot.name.toUpperCase()}* \u3015\u2501\u2501\u2501
`;return e+=`\u2503 \u{1F4E2} *BROADCAST*
`,e+=`\u2503
`,e+=`\u2503 Usage : ${t.prefix}broadcast <message>
`,e+=`\u2503 Info  : Sends to all your chats
`,e+=`\u2570\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501

`,e+=`_${n.bot.footer}_`,c(t,e)}const b=t.store?.chats||[],r=t.sock;let s=[];try{if(typeof r.groupFetchAllParticipating=="function"){const e=await r.groupFetchAllParticipating();s=Object.keys(e||{})}}catch{}if(!s.length)return i(t,"No chats found to broadcast to.");let l=0,d=0;const u=`${`\u256D\u2501\u2501\u2501\u3014 *${n.bot.name.toUpperCase()}* \u3015\u2501\u2501\u2501
\u2503 \u{1F4E2} *BROADCAST*
\u2503
`}\u2503 ${a}
\u2570\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501

_${n.bot.footer}_`;for(const e of s)try{await r.sendMessage(e,{text:u}),l++,await new Promise(g=>setTimeout(g,1500))}catch{d++}let o=`\u256D\u2501\u2501\u2501\u3014 *${n.bot.name.toUpperCase()}* \u3015\u2501\u2501\u2501
`;return o+=`\u2503 \u{1F4E2} *BROADCAST COMPLETE*
`,o+=`\u2503
`,o+=`\u2503 \u2705 Sent   : ${l}
`,o+=`\u2503 \u274C Failed : ${d}
`,o+=`\u2503 \u{1F4E6} Total  : ${s.length}
`,o+=`\u2570\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501

`,o+=`_${n.bot.footer}_`,c(t,o)}catch(a){return f.error(`[broadcast] ${a.message}`),i(t,`Broadcast failed: ${a.message}`)}}};
