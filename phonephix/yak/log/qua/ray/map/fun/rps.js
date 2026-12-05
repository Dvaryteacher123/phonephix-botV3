"use strict";const e=["rock","paper","scissors"],k={rock:"scissors",paper:"rock",scissors:"paper"},t={rock:"\u{1FAA8}",paper:"\u{1F4C4}",scissors:"\u2702\uFE0F"};module.exports={name:"rps",category:"fun",aliases:["rockpaperscissors"],description:"Play rock-paper-scissors against the bot",usage:".rps <rock|paper|scissors>",ownerOnly:!1,cooldown:3,async execute(n){const{sock:a,from:i,msg:p,args:l}=n,c=u=>a.sendMessage(i,{text:u},{quoted:p}),s=(l?.[0]||"").toLowerCase();if(!e.includes(s))return c("\u274C Usage: .rps <rock|paper|scissors>");const o=e[Math.floor(Math.random()*e.length)];let r;return s===o?r="It's a tie! \u{1F91D}":k[s]===o?r="You win! \u{1F389}":r="I win! \u{1F60E}",c(`${t[s]} vs ${t[o]}

You: ${s}
Bot: ${o}

${r}`)}};
