"use strict";const o=require("os"),m=e=>{const t=Math.floor(e/86400),s=Math.floor(e%86400/3600),n=Math.floor(e%3600/60);return`${t}d ${s}h ${n}m`},r=e=>`${(e/1048576).toFixed(0)} MB`;module.exports={name:"botstats",category:"utility",aliases:["server","ram"],description:"Server info: RAM, CPU, uptime, commands",usage:".botstats",emoji:"\u{1F5A5}\uFE0F",cooldown:5,async execute(e){const t=process.memoryUsage(),s=o.totalmem(),n=o.freemem(),a=typeof e.getCommands=="function"?e.getCommands().length:"-";return e.reply(`\u{1F5A5}\uFE0F *BOT STATS*

\u23F1\uFE0F Bot uptime: ${m(process.uptime())}
\u{1F5A7} Server uptime: ${m(o.uptime())}
\u{1F9E0} Bot RAM: ${r(t.rss)} (heap ${r(t.heapUsed)})
\u{1F4BE} Server RAM: ${r(s-n)} / ${r(s)}
\u2699\uFE0F CPU: ${o.cpus().length} core(s), load ${o.loadavg()[0].toFixed(2)}
\u{1F7E2} Node: ${process.version}
\u{1F4DC} Commands: ${a}
\u{1F9E9} Platform: ${o.platform()} ${o.arch()}`)}};
