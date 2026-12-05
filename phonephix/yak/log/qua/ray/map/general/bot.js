"use strict";const i=require("../../../../../../../config/config"),g=require("../../../../../../../database/models/Session");module.exports={name:"bot",category:"general",aliases:["status","mysession"],description:"Show current bot session status",usage:"bot",cooldown:5,async run(n,{reply:r}){let e=null;try{e=await g.findBySessionId(n.sessionId)}catch{}const o=n.manager?.getSession?.(n.sessionId),t=o?.getStatus?.()||e?.status||"unknown",a=o?.getUptime?Math.floor(o.getUptime()/1e3):0,c=Math.floor(a/3600),m=Math.floor(a%3600/60),u=Math.floor(a%60),d=t==="connected"?"\u{1F7E2}":t==="connecting"?"\u{1F7E1}":t==="pairing"?"\u{1F535}":"\u{1F534}";let s=`\u256D\u2501\u2501\u2501\u3014 *${i.bot.name.toUpperCase()}* \u3015\u2501\u2501\u2501
`;return s+=`\u2503 ${d} *STATUS: ${String(t).toUpperCase()}*
`,s+=`\u2503
`,s+=`\u2503 \u{1F194} Session  : ${n.sessionId}
`,s+=`\u2503 \u{1F4DE} Phone    : ${e?.phoneNumber?`+${e.phoneNumber}`:"N/A"}
`,s+=`\u2503 \u{1F464} Push     : ${e?.pushName||"N/A"}
`,s+=`\u2503 \u23F1\uFE0F Uptime   : ${c}h ${m}m ${u}s
`,s+=`\u2503 \u{1F4E8} Sent     : ${e?.messagesSent||0}
`,s+=`\u2503 \u{1F4E5} Received : ${e?.messagesReceived||0}
`,s+=`\u2503 \u26A1 Commands : ${e?.commandsUsed||0}
`,s+=`\u2570\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501
`,s+=`
_${i.bot.footer}_`,r(n,s)}};
