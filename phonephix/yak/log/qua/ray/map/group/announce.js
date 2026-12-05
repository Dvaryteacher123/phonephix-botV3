"use strict";const i=require("../../../../../../../utils/groupKit");module.exports=i({name:"announce",emoji:"\u{1F4E2}",aliases:["announcement","broadcastgc"],description:"\u{1F4E2} Post a formatted announcement (notifies everyone silently)",usage:"announce <message>",admin:!0,cooldown:20,async run({pool:t,meJid:n,meta:o,raw:e,num:a,send:s,reply:r,prefix:c}){if(!e)return r(`\u274C Write the announcement \u{1F4E2}

Example: ${c}announce Exams start Monday`);const u=n?`

\u270D\uFE0F By @${a(n)}`:"";return s({text:`\u{1F4E2} *ANNOUNCEMENT*
\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501

${e.slice(0,2500)}

\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501
\u{1F465} ${o.subject}${u}`,mentions:[...new Set([...t,n].filter(Boolean))]})}});
