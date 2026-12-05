"use strict";const s={I:1,V:5,X:10,L:50,C:100,D:500,M:1e3};module.exports={name:"romandecode",category:"utility",aliases:["fromroman"],description:"Convert Roman numerals to a number",usage:".romandecode <numeral>",ownerOnly:!1,cooldown:3,async execute(a){const{sock:c,from:l,msg:m,args:u}=a,r=t=>c.sendMessage(l,{text:t},{quoted:m}),e=(u?.[0]||"").toUpperCase();if(!e||!/^[IVXLCDM]+$/.test(e))return r("\u274C Usage: .romandecode <numeral>");let n=0;for(let t=0;t<e.length;t++){const o=s[e[t]];s[e[t+1]]>o?n-=o:n+=o}return r(`\u{1F3DB}\uFE0F *DECODED*

${e} = ${n}`)}};
