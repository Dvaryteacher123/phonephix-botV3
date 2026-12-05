"use strict";const p=require("../../../../../../../utils/groupKit");module.exports=p({name:"tagcode",emoji:"\u{1F4E3}",aliases:["tagcountry","tagbycode"],description:"\u{1F4E3} Tag members whose number starts with a country code",usage:"tagcode <code> [message]",admin:!0,cooldown:10,async run({parts:c,botNums:a,partId:o,phoneOf:i,num:s,args:d,raw:m,send:u,reply:r,prefix:g}){const e=String(d[0]||"").replace(/\D/g,"");if(!e)return r(`\u274C Enter a country code \u{1F4E3}

Example: ${g}tagcode 255 Meeting at 8pm`);const l=m.replace(/^\s*\+?\d+\s*/,"").trim()||"Attention please! \u{1F4E2}",n=c.filter(t=>!a.includes(s(o(t)))&&i(t).startsWith(e)).map(o).slice(0,150);return n.length?u({text:`\u{1F4E3} *+${e} MEMBERS*

${l}

${n.map(t=>`@${s(t)}`).join(" ")}`,mentions:n}):r(`\u{1F4E3} No members found with code *+${e}*.`)}});
