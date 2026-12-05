"use strict";const e=require("../../../../../../../config/config");module.exports={name:"version",category:"general",aliases:["v","ver"],description:"Show bot version and build info",usage:"version",cooldown:5,async run(o,{reply:s}){let n=`\u256D\u2501\u2501\u2501\u3014 *${e.bot.name.toUpperCase()}* \u3015\u2501\u2501\u2501
`;return n+=`\u2503 \u{1F9E9} *VERSION INFO*
`,n+=`\u2503
`,n+=`\u2503 \u{1F4E6} Version  : ${e.bot.version}
`,n+=`\u2503 \u{1F310} Node.js  : ${process.version}
`,n+=`\u2503 \u{1F4BB} Platform : ${process.platform}
`,n+=`\u2503 \u{1F3D7}\uFE0F Build    : Stable
`,n+=`\u2503 \u{1F464} Author   : ${e.bot.owner}
`,n+=`\u2570\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501

`,n+=`\u2728 *HIGHLIGHTS*
`,n+=`\u250C\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
`,n+=`\u2502 \u{1F50C} Multi-user sessions
`,n+=`\u2502 \u{1F4BE} MongoDB auth storage
`,n+=`\u2502 \u{1F310} Web pairing panel
`,n+=`\u2502 \u26A1 Real-time updates
`,n+=`\u2502 \u{1F6E1}\uFE0F Rate limiting + bans
`,n+=`\u2514\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
`,n+=`
_${e.bot.footer}_`,s(o,n)}};
