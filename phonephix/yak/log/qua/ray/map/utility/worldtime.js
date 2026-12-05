"use strict";const t=require("moment-timezone"),c=[["Nairobi","Africa/Nairobi"],["Dar es Salaam","Africa/Dar_es_Salaam"],["Kampala","Africa/Kampala"],["Johannesburg","Africa/Johannesburg"],["Lagos","Africa/Lagos"],["Dubai","Asia/Dubai"],["London","Europe/London"],["New York","America/New_York"],["Tokyo","Asia/Tokyo"]];module.exports={name:"worldtime",category:"utility",aliases:["wtime","timeat"],description:"Time in any city (e.g. .worldtime Tokyo) or in the main cities",usage:".worldtime [city]",emoji:"\u{1F30D}",cooldown:3,async execute(e){const a=(e.args||[]).join("_").trim().toLowerCase();if(!a){const o=c.map(([s,m])=>`\u2022 ${s}: ${t().tz(m).format("ddd HH:mm")}`);return e.reply(`\u{1F30D} *WORLD TIME*

${o.join(`
`)}

Try: ${e.prefix||"."}worldtime Paris`)}const i=t.tz.names(),r=i.find(o=>o.toLowerCase()===a)||i.find(o=>o.toLowerCase().split("/").pop()===a)||i.find(o=>o.toLowerCase().includes(a));if(!r)return e.reply("\u274C City/timezone not found. Try a big city name, e.g. Tokyo, Paris, Nairobi.");const n=t().tz(r);return e.reply(`\u{1F30D} *${r.replace(/_/g," ")}*

\u{1F552} ${n.format("HH:mm:ss")}
\u{1F4C5} ${n.format("dddd, D MMMM YYYY")}
\u{1F9ED} UTC${n.format("Z")}`)}};
