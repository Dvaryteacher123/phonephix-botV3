"use strict";module.exports={name:"rizz",category:"fun",aliases:[],description:"Check your rizz level for today",usage:".rizz [@user]",emoji:"\u{1F60E}",ownerOnly:!1,cooldown:3,async execute(s){const{sock:n,from:o,msg:r,args:i}=s,d=u=>n.sendMessage(o,{text:String(u)},{quoted:r}),l=(i||[]).join(" ").trim(),e=require("../../../../../../../utils/funKit"),t=e.target(s),a=e.seed(t+"|"+e.day()+"|rizz")%101,c=`\u{1F60E} *RIZZ METER*

`+e.tag(t)+`
\u{1F4AC} Rizz level: *{n}%*`;return n.sendMessage(o,{text:c.replace("{n}",a),mentions:[t]},{quoted:r})}};
