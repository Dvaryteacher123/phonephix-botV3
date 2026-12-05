"use strict";module.exports={name:"luckyday",category:"fun",aliases:[],description:"Find your luckiest day of the week",usage:".luckyday [@user]",emoji:"\u{1F4C5}",ownerOnly:!1,cooldown:3,async execute(t){const{sock:n,from:a,msg:d,args:o}=t,u=r=>n.sendMessage(a,{text:String(r)},{quoted:d}),c=(o||[]).join(" ").trim(),e=require("../../../../../../../utils/funKit"),s=e.target(t),y=["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"][e.seed(s+"luckyday")%7];return n.sendMessage(a,{text:`\u{1F4C5} *LUCKIEST DAY*

`+e.tag(s)+`
Your lucky day is *`+y+"*",mentions:[s]},{quoted:d})}};
