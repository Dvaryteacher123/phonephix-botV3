"use strict";module.exports={name:"slot",category:"fun",aliases:[],description:"Play the slot machine",usage:".slot",emoji:"\u{1F3B0}",ownerOnly:!1,cooldown:3,async execute(a){const{sock:r,from:l,msg:i,args:g}=a,m=h=>r.sendMessage(l,{text:String(h)},{quoted:i}),w=(g||[]).join(" ").trim(),e=["\u{1F352}","\u{1F34B}","\u{1F347}","\u{1F349}","\u2B50","\u{1F48E}","7\uFE0F\u20E3"],s=()=>e[Math.floor(Math.random()*e.length)],t=s(),o=s(),n=s(),c=t===o&&o===n,u=!c&&(t===o||o===n||t===n);return m(`\u{1F3B0} *SLOT MACHINE*

\u2503 `+t+" \u2503 "+o+" \u2503 "+n+` \u2503

`+(c?"\u{1F389} *JACKPOT!* You win!":u?"\u{1F62E} So close! Two match.":"\u{1F605} No luck. Try again!"))}};
