"use strict";const i=require("../../../../../../../config/config"),g=require("../../../../../../../utils/logger");function u(o){if(!o)return"N/A";const t=Math.floor((Date.now()/1e3-o)/86400);if(t>0)return`${t} days ago`;const r=Math.floor((Date.now()/1e3-o)/3600);return r>0?`${r} hours ago`:"Recently"}module.exports={name:"groupinfo",category:"group",aliases:["ginfo","gcinfo"],description:"Show current group information",usage:"groupinfo",groupOnly:!0,cooldown:5,async run(o,{reply:t,replyError:r}){try{const e=await o.sock.groupMetadata(o.from),s=(e.participants||[]).filter(a=>a.admin==="admin"||a.admin==="superadmin"),c=e.creation?new Date(e.creation*1e3).toLocaleString():"Unknown";let n=`\u256D\u2501\u2501\u2501\u3014 *${i.bot.name.toUpperCase()}* \u3015\u2501\u2501\u2501
`;n+=`\u2503 \u{1F465} *GROUP INFO*
`,n+=`\u2503
`,n+=`\u2503 \u{1F4DB} Name    : ${(e.subject||"Unknown").slice(0,40)}
`,n+=`\u2503 \u{1F194} ID      : ${o.from}
`,n+=`\u2503 \u{1F464} Members : ${e.participants?.length||0}
`,n+=`\u2503 \u{1F6E1}\uFE0F Admins  : ${s.length}
`,n+=`\u2503 \u{1F4C5} Created : ${c}
`,n+=`\u2503 \u{1F451} Owner   : ${e.owner?e.owner.split("@")[0]:"Unknown"}
`,n+=`\u2570\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501

`,e.desc&&(n+=`\u{1F4DD} *Description*
`,n+=`\u250C\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
`,n+=`\u2502 ${String(e.desc).slice(0,400)}
`,n+=`\u2514\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500

`),n+=`_${i.bot.footer}_`,await o.sock.sendMessage(o.from,{text:n},{quoted:o.msg})}catch(e){return g.error(`[groupinfo] ${e.message}`),r(o,`Failed to fetch group info: ${e.message}`)}}};
