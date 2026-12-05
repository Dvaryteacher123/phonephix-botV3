"use strict";const h=require("youtube-dl-exec");module.exports={name:"ytsearch",aliases:["yts","searchsong"],category:"media",description:"Search YouTube and list the top 5 results",usage:".ytsearch <name>",ownerOnly:!1,groupOnly:!1,privateOnly:!1,adminOnly:!1,botAdminOnly:!1,cooldown:0,async execute(l){const{sock:s,msg:c,from:a,args:u}=l,r=t=>s.sendMessage(a,{text:t},{quoted:c}),o=(u||[]).join(" ").trim();if(!o)return r("\u274C Usage: *.ytsearch <name>*");try{s.sendPresenceUpdate("composing",a).catch(()=>{});const t=await h("ytsearch5:"+o,{dumpSingleJson:!0,flatPlaylist:!0,noWarnings:!0,quiet:!0}),i=t&&t.entries||[];if(!i.length)return r("\u274C No results.");let n=`\u{1F50E} *YOUTUBE RESULTS*

`;return i.slice(0,5).forEach((e,d)=>{const y=e.duration?Math.floor(e.duration/60)+":"+String(Math.floor(e.duration%60)).padStart(2,"0"):"--";n+=d+1+". *"+(e.title||"Untitled")+`*
   \u23F1 `+y+"  \u2022  https://youtu.be/"+e.id+`

`}),n+="Download: *.ytmp3 <link>*  or  *.ytmp4 <link>*",r(n)}catch{return r("\u274C Search failed. Try again later.")}}};
