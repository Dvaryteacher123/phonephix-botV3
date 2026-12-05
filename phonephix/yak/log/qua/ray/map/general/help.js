"use strict";const s=require("../../../../../../../config/config"),{getCommand:$,listCommands:y}=require("../../../../../../../bot/handler"),h={general:"\u{1F4CB}",media:"\u{1F3A8}",group:"\u{1F465}",utility:"\u{1F6E0}\uFE0F",owner:"\u{1F451}"};function d(t){return`\u256D\u2501\u2501\u2501\u3014 *${t}* \u3015\u2501\u2501\u2501
`}function m(){return"\u2570\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501"}function b(){return`\u250C\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
`}function u(){return`\u2514\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
`}module.exports={name:"help",category:"general",aliases:["h","info"],description:"Show detailed help for a command",usage:"help <command>",cooldown:3,async run(t,{reply:l}){const r=t.prefix||s.bot.defaultPrefix,c=(t.args[0]||"").toLowerCase();if(!c){const p=y().length;let e=d(s.bot.name.toUpperCase());return e+=`\u2503 \u{1F9E9} Version : ${s.bot.version}
`,e+=`\u2503 \u2699\uFE0F Prefix  : ${r}
`,e+=`\u2503 \u{1F464} Owner   : ${s.bot.owner}
`,e+=`\u2503 \u{1F4E6} Total   : ${p} commands
`,e+=m()+`

`,e+=`\u{1F4A1} *Usage:*
`,e+=`\u250C\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
`,e+=`\u2502 ${r}help <command>
`,e+=`\u2502   _Show detailed info about a command_
`,e+=`\u2502
`,e+=`\u2502 ${r}menu [category]
`,e+=`\u2502   _List all commands by category_
`,e+=u(),e+=`
_${s.bot.footer}_`,l(t,e)}const n=$(c);if(!n){let i=d("\u274C COMMAND NOT FOUND");return i+=`\u2503 The command *${c}* does not exist.
`,i+=`\u2503 Try *${r}menu* to see all commands.
`,i+=m(),l(t,i)}const f=h[n.category]||"\u{1F4C1}",g=n.usage?`${r}${n.usage}`:`${r}${n.name}`;let o=d(`\u2139\uFE0F HELP: ${n.name.toUpperCase()}`);o+=`\u2503 ${f} Category : ${n.category.toUpperCase()}
`,o+=`\u2503 \u{1F4DD} Usage    : ${g}
`,n.cooldown&&(o+=`\u2503 \u23F1\uFE0F Cooldown : ${n.cooldown}s
`);const a=[];if(n.ownerOnly&&a.push("\u{1F451} Owner only"),n.groupOnly&&a.push("\u{1F465} Group only"),n.privateOnly&&a.push("\u{1F4AC} Private only"),n.adminOnly&&a.push("\u{1F6E1}\uFE0F Admin only"),n.botAdminOnly&&a.push("\u{1F916} Bot admin required"),a.length&&(o+=`\u2503 \u{1F512} Restrict : ${a.join(", ")}
`),o+=m()+`

`,o+=`\u{1F4D6} *Description*
`,o+=`\u250C\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
`,o+=`\u2502 ${n.description||"No description."}
`,o+=u(),n.aliases&&n.aliases.length){o+=`
\u{1F517} *Aliases*
`,o+=`\u250C\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
`;for(const i of n.aliases)o+=`\u2502 ${r}${i}
`;o+=u()}return o+=`
_${s.bot.footer}_`,l(t,o)}};
