"use strict";module.exports={name:"rectarea",category:"utility",aliases:[],description:"Area, perimeter and diagonal of a rectangle",usage:".rectarea 5 3",emoji:"\u{1F4D0}",ownerOnly:!1,cooldown:3,async execute(s){const{sock:i,from:c,msg:g,args:r}=s,o=n=>i.sendMessage(c,{text:String(n)},{quoted:g}),m=(r||[]).join(" ").trim(),e=Number(r[0]),t=Number(r[1]);if(!(e>0)||!(t>0))return o("\u274C Usage: .rectarea <width> <height>");const a=n=>Number(n.toPrecision(10));return o(`\u{1F4D0} *RECTANGLE*

Area: `+a(e*t)+`
Perimeter: `+a(2*(e+t))+`
Diagonal: `+a(Math.hypot(e,t)))}};
