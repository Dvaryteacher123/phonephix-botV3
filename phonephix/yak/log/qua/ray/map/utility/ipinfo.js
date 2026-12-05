"use strict";const o=require("../../../../../../../utils/http");module.exports={name:"ipinfo",category:"utility",aliases:["ip","iplookup"],description:"Look up the location and provider of an IP address",usage:".ipinfo <ip>",emoji:"\u{1F310}",cooldown:5,async execute(i){const n=((i.args||[])[0]||"").trim();if(!/^[0-9a-fA-F:.]{3,45}$/.test(n))return i.reply(`\u274C Usage: ${i.prefix||"."}ipinfo 8.8.8.8`);const e=await o.get(`https://ipwho.is/${encodeURIComponent(n)}`);return!e||e.success===!1?i.reply("\u274C Invalid or unknown IP address."):i.reply(`\u{1F310} *IP INFO*

\u{1F522} IP: ${e.ip}
\u{1F30D} Country: ${e.country} ${e.flag?.emoji||""}
\u{1F3D9}\uFE0F Region/City: ${e.region||"-"} / ${e.city||"-"}
\u{1F3E2} ISP: ${e.connection?.isp||"-"}
\u{1F552} Timezone: ${e.timezone?.id||"-"}
\u{1F4CD} ${e.latitude}, ${e.longitude}`)}};
