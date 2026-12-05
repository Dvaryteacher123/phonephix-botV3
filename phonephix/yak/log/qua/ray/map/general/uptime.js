"use strict";const p=require("../../../../../../../config/config");function a(o){const s=Math.floor(o/86400),i=Math.floor(o%86400/3600),r=Math.floor(o%3600/60),n=Math.floor(o%60),e=[];return s&&e.push(`${s}d`),i&&e.push(`${i}h`),r&&e.push(`${r}m`),e.push(`${n}s`),e.join(" ")}module.exports={name:"uptime",category:"general",aliases:["up"],description:"Show how long the bot has been running",usage:"uptime",cooldown:3,async run(o,{reply:s}){const i=a(process.uptime()),r=a((o.manager?.getSessionCount,0)),n=o.manager?.getSession?.(o.sessionId),e=n&&n.getUptime?a(n.getUptime()/1e3):"0s";let t=`\u256D\u2501\u2501\u2501\u3014 *${p.bot.name.toUpperCase()}* \u3015\u2501\u2501\u2501
`;return t+=`\u2503 \u23F1\uFE0F *UPTIME*
`,t+=`\u2503 \u{1F5A5}\uFE0F Process  : ${i}
`,t+=`\u2503 \u{1F50C} Session  : ${e}
`,t+=`\u2503 \u{1F4E6} Sessions : ${o.manager?.getSessionCount?.()??0} active
`,t+=`\u2570\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501
`,t+=`
_${p.bot.footer}_`,s(o,t)}};
