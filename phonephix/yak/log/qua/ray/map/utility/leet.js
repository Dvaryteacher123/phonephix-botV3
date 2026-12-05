"use strict";const l={a:"4",e:"3",i:"1",o:"0",s:"5",t:"7",b:"8",g:"9"};module.exports={name:"leet",category:"utility",aliases:["1337"],description:"Convert text to leetspeak",usage:".leet <text>",ownerOnly:!1,cooldown:3,async execute(o){const{sock:n,from:r,msg:a,args:i}=o,t=e=>n.sendMessage(r,{text:e},{quoted:a}),s=(i||[]).join(" ").trim();if(!s)return t("\u274C Usage: .leet <text>");const c=s.toLowerCase().split("").map(e=>l[e]||e).join("");return t(`\u{1F579}\uFE0F *LEETSPEAK*

${c}`)}};
