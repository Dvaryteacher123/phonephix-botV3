"use strict";const s=require("../../../../../../../utils/http");module.exports={name:"npm",category:"utility",aliases:["npmjs","npmpkg"],description:"Show info about an npm package",usage:".npm <package>",emoji:"\u{1F4E6}",cooldown:5,async execute(n){const t=((n.args||[])[0]||"").trim();if(!/^(@[a-z0-9-~][a-z0-9-._~]*\/)?[a-z0-9-~][a-z0-9-._~]*$/i.test(t))return n.reply(`\u274C Usage: ${n.prefix||"."}npm axios`);const e=await s.get(`https://registry.npmjs.org/${t.replace("/","%2F")}/latest`);let o="-";try{const a=await s.get(`https://api.npmjs.org/downloads/point/last-week/${t}`);a&&a.downloads!==void 0&&(o=Number(a.downloads).toLocaleString("en-US"))}catch{}return n.reply(`\u{1F4E6} *${e.name}* v${e.version}

${e.description||""}

\u2B07\uFE0F Weekly downloads: ${o}
\u{1F4DC} License: ${e.license||"-"}
`+(e.homepage?`\u{1F517} ${e.homepage}
`:"")+`
\u{1F4BB} npm i ${e.name}`)}};
