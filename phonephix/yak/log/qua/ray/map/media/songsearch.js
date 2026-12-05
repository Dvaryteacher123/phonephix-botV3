"use strict";const l=require("../../../../../../../utils/musicKit"),f=s=>s?Math.floor(s/60)+":"+String(s%60).padStart(2,"0"):"";module.exports={name:"songsearch",aliases:["findsong","musicsearch","trackinfo"],category:"media",description:"Search songs and see the top results",usage:".songsearch <song or artist>",ownerOnly:!1,cooldown:5,async execute(s){const{sock:a,msg:i,from:c,args:g}=s,o=s.prefix||".",n=t=>a.sendMessage(c,{text:t},{quoted:i}),e=(g||[]).join(" ").trim();if(!e)return n(`\u{1F50E} Usage: *${o}songsearch <song or artist>*`);const r=await l.searchList(e,8);if(!r.length)return n("\u274C No songs found.");const u=r.map((t,d)=>`${d+1}. *${t.title}* \u2014 ${t.artist}${t.duration?" ("+f(t.duration)+")":""}`);return n(`\u{1F3B6} *RESULTS FOR "${e}"*

${u.join(`
`)}

Get one with: ${o}play <artist> <title>`)}};
