"use strict";module.exports={name:"sigma",category:"fun",aliases:[],description:"Check your sigma rating for today",usage:".sigma [@user]",emoji:"\u{1F43A}",ownerOnly:!1,cooldown:3,async execute(t){const{sock:n,from:o,msg:a,args:r}=t,m=c=>n.sendMessage(o,{text:String(c)},{quoted:a}),u=(r||[]).join(" ").trim(),e=require("../../../../../../../utils/funKit"),s=e.target(t),i=e.seed(s+"|"+e.day()+"|sigma")%101,g=`\u{1F43A} *SIGMA RATING*

`+e.tag(s)+`
\u{1F43A} Sigma rating: *{n}%*`;return n.sendMessage(o,{text:g.replace("{n}",i),mentions:[s]},{quoted:a})}};
