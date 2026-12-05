"use strict";const s=require("os"),m=require("../../../../../../../config/config"),$=require("moment-timezone");function a(t){if(!t)return"0 B";const r=1024,n=["B","KB","MB","GB","TB"],o=Math.floor(Math.log(t)/Math.log(r));return`${(t/Math.pow(r,o)).toFixed(2)} ${n[o]}`}function M(t){const r=Math.floor(t/86400),n=Math.floor(t%86400/3600),o=Math.floor(t%3600/60),c=Math.floor(t%60);return`${r}d ${n}h ${o}m ${c}s`}module.exports={name:"runtime",category:"general",aliases:["sysinfo","sys"],description:"Show detailed runtime and system info",usage:"runtime",cooldown:5,async run(t,{reply:r}){const n=process.memoryUsage(),o=s.totalmem(),c=s.freemem(),p=o-c,i=s.cpus()?.[0]||{},u=$().tz(m.bot.timezone).format("HH:mm:ss"),l=$().tz(m.bot.timezone).format("ddd, DD MMM YYYY");let e=`\u256D\u2501\u2501\u2501\u3014 *${m.bot.name.toUpperCase()}* \u3015\u2501\u2501\u2501
`;return e+=`\u2503 \u23F1\uFE0F *RUNTIME INFO*
`,e+=`\u2503
`,e+=`\u2503 \u{1F550} Time     : ${u}
`,e+=`\u2503 \u{1F4C5} Date     : ${l}
`,e+=`\u2503 \u{1F30D} Timezone : ${m.bot.timezone}
`,e+=`\u2570\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501

`,e+=`\u2699\uFE0F *PROCESS*
`,e+=`\u250C\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
`,e+=`\u2502 \u{1F7E2} Node     : ${process.version}
`,e+=`\u2502 \u{1F522} PID      : ${process.pid}
`,e+=`\u2502 \u23F1\uFE0F Uptime   : ${M(process.uptime())}
`,e+=`\u2502 \u{1F4BE} RSS      : ${a(n.rss)}
`,e+=`\u2502 \u{1F4BE} Heap     : ${a(n.heapUsed)} / ${a(n.heapTotal)}
`,e+=`\u2514\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500

`,e+=`\u{1F5A5}\uFE0F *SYSTEM*
`,e+=`\u250C\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
`,e+=`\u2502 \u{1F4BB} OS       : ${s.type()} ${s.release()}
`,e+=`\u2502 \u{1F3D7}\uFE0F Arch     : ${s.arch()}
`,e+=`\u2502 \u{1F9E0} CPU      : ${i.model?.slice(0,28)||"Unknown"}
`,e+=`\u2502 \u{1F522} Cores    : ${s.cpus()?.length||0}
`,e+=`\u2502 \u26A1 Speed    : ${i.speed||0} MHz
`,e+=`\u2502 \u{1F4BE} RAM      : ${a(p)} / ${a(o)}
`,e+=`\u2514\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
`,e+=`
_${m.bot.footer}_`,r(t,e)}};
