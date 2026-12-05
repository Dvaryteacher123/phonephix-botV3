"use strict";module.exports={name:"consonants",category:"utility",aliases:[],description:"Count the consonants in a piece of text",usage:".consonants <text>",ownerOnly:!1,cooldown:5,async execute(n){const e=o=>n.sock.sendMessage(n.from,{text:String(o)},{quoted:n.msg}),t=String(n.args?.join(" ")||"").trim();if(!t)return e(`\u274C Usage: ${n.prefix||"."}consonants <text>`);const s=t.match(/[b-df-hj-np-tv-z]/gi);return e(`\u{1F524} *CONSONANT COUNT*

"${t}"
Consonants: ${s?s.length:0}`)}};
