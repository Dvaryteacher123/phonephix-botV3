"use strict";module.exports={name:"aura",category:"fun",aliases:[],description:"Check your aura points for today",usage:".aura [@user]",emoji:"\u2728",ownerOnly:!1,cooldown:3,async execute(s){const{sock:n,from:o,msg:a,args:r}=s,d=i=>n.sendMessage(o,{text:String(i)},{quoted:a}),g=(r||[]).join(" ").trim(),e=require("../../../../../../../utils/funKit"),t=e.target(s),u=e.seed(t+"|"+e.day()+"|aura")%101,c=`\u2728 *AURA CHECK*

`+e.tag(t)+`
\u{1F52E} Aura today: *{n}/100*`;return n.sendMessage(o,{text:c.replace("{n}",u),mentions:[t]},{quoted:a})}};
