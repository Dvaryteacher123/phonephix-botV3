"use strict";module.exports={name:"shufflewords",category:"fun",aliases:[],description:"Shuffle the order of words in a sentence",usage:".shufflewords <sentence>",ownerOnly:!1,cooldown:5,async execute(n){const o=e=>n.sock.sendMessage(n.from,{text:String(e)},{quoted:n.msg}),r=String(n.args?.join(" ")||"").trim();if(!r)return o(`\u274C Usage: ${n.prefix||"."}shufflewords <sentence>`);const s=r.split(/\s+/);for(let e=s.length-1;e>0;e--){const t=Math.floor(Math.random()*(e+1));[s[e],s[t]]=[s[t],s[e]]}return o(`\u{1F500} *SHUFFLED*

${s.join(" ")}`)}};
