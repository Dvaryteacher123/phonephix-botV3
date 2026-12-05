"use strict";const $=require("axios"),i=require("../../../../../../../config/config"),h=require("../../../../../../../utils/logger");module.exports={name:"search",category:"utility",aliases:["google","ddg","web"],description:"Search the web for information",usage:"search <query>",cooldown:8,async run(n,{reply:l,replyError:f}){try{const t=n.query;if(!t){let r=`\u256D\u2501\u2501\u2501\u3014 *${i.bot.name.toUpperCase()}* \u3015\u2501\u2501\u2501
`;return r+=`\u2503 \u{1F50E} *WEB SEARCH*
`,r+=`\u2503
`,r+=`\u2503 Usage : ${n.prefix}search <query>
`,r+=`\u2503 Ex    : ${n.prefix}search Node.js tutorials
`,r+=`\u2570\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501

`,r+=`_${i.bot.footer}_`,l(n,r)}const s=(await $.get("https://api.duckduckgo.com/",{params:{q:t,format:"json",no_html:1,skip_disambig:1},timeout:2e4,headers:{"User-Agent":"Mozilla/5.0"}})).data||{},a=s.AbstractText||"",u=s.AbstractSource||"",g=s.AbstractURL||"",d=s.Heading||t,o=(s.RelatedTopics||[]).filter(r=>r.Text&&(r.FirstURL||r.URL)).slice(0,5);let e=`\u256D\u2501\u2501\u2501\u3014 *${i.bot.name.toUpperCase()}* \u3015\u2501\u2501\u2501
`;if(e+=`\u2503 \u{1F50E} *SEARCH RESULTS*
`,e+=`\u2503
`,e+=`\u2503 \u{1F50D} Query : ${t.slice(0,60)}
`,e+=`\u2570\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501
`,a&&(e+=`
\u{1F4D6} *${d}*
`,e+=`\u250C\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
`,e+=`\u2502 ${a.slice(0,700)}
`,e+=`\u2514\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
`,u&&(e+=`
\u{1F310} Source : ${u}
`),g&&(e+=`\u{1F517} Link   : ${g}
`)),o.length){e+=`
\u{1F517} *Related Topics*
`,e+=`\u250C\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
`;for(let r=0;r<o.length;r++){const c=o[r];e+=`\u2502 ${r+1}. ${String(c.Text).slice(0,100)}
`,c.FirstURL&&(e+=`\u2502    ${c.FirstURL}
`)}e+=`\u2514\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
`}return!a&&!o.length&&(e+=`
\u26A0\uFE0F No detailed results found.
`,e+=`Try: ${n.prefix}img ${t}
`),e+=`
_${i.bot.footer}_`,l(n,e)}catch(t){return h.error(`[search] ${t.message}`),f(n,`Search failed: ${t.message}`)}}};
