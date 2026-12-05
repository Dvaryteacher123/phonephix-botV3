"use strict";module.exports={name:"lovecalc",category:"fun",aliases:["lovemeter"],description:"Calculate a fun love percentage between two names",usage:".lovecalc <name1> <name2>",ownerOnly:!1,cooldown:3,async execute(c){const{sock:t,from:r,msg:l,args:m}=c,n=a=>t.sendMessage(r,{text:a},{quoted:l}),[e,o]=m||[];if(!e||!o)return n("\u274C Usage: .lovecalc <name1> <name2>");let s=0;for(const a of(e+o).toLowerCase())s+=a.charCodeAt(0);const u=s%101;return n(`\u{1F498} *LOVE CALCULATOR*

${e} + ${o} = ${u}%`)}};
