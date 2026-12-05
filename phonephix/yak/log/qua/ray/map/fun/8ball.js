"use strict";const e=["Yes, definitely.","It is certain.","Without a doubt.","Yes.","Most likely.","Ask again later.","Cannot predict now.","Don't count on it.","My reply is no.","Very doubtful.","Outlook not so good."];module.exports={name:"8ball",category:"fun",aliases:["magic8ball"],description:"Ask the magic 8-ball a question",usage:".8ball <question>",ownerOnly:!1,cooldown:3,async execute(n){const{sock:s,from:a,msg:l,args:i}=n,o=c=>s.sendMessage(a,{text:c},{quoted:l}),t=(i||[]).join(" ").trim();if(!t)return o("\u274C Usage: .8ball <question>");const r=e[Math.floor(Math.random()*e.length)];return o(`\u{1F3B1} *MAGIC 8-BALL*

Q: ${t}
A: ${r}`)}};
