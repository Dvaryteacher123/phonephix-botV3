"use strict";module.exports={name:"luckycolor",category:"fun",aliases:[],description:"Your lucky color for today",usage:".luckycolor [@user]",emoji:"\u{1F3A8}",ownerOnly:!1,cooldown:3,async execute(t){const{sock:n,from:s,msg:r,args:l}=t,i=u=>n.sendMessage(s,{text:String(u)},{quoted:r}),d=(l||[]).join(" ").trim(),e=require("../../../../../../../utils/funKit"),o=e.target(t),c=["\u{1F534} Red","\u{1F7E0} Orange","\u{1F7E1} Yellow","\u{1F7E2} Green","\u{1F535} Blue","\u{1F7E3} Purple","\u{1F7E4} Brown","\u26AB Black","\u26AA White","\u{1FA77} Pink"],a=c[e.seed(o+e.day()+"color")%c.length];return n.sendMessage(s,{text:`\u{1F3A8} *LUCKY COLOR TODAY*

`+e.tag(o)+`
`+a,mentions:[o]},{quoted:r})}};
