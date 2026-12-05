"use strict";module.exports={name:"ageyears",category:"utility",aliases:["calcage"],description:"Calculate age from a birth date (YYYY-MM-DD)",usage:".ageyears 2000-05-14",ownerOnly:!1,cooldown:3,async execute(o){const{sock:g,from:c,msg:l,args:a}=o,s=i=>g.sendMessage(c,{text:i},{quoted:l}),e=new Date(a?.[0]);if(!a?.[0]||isNaN(e.getTime()))return s("\u274C Usage: .ageyears YYYY-MM-DD");const t=new Date;let r=t.getFullYear()-e.getFullYear();const n=t.getMonth()-e.getMonth();return(n<0||n===0&&t.getDate()<e.getDate())&&r--,s(`\u{1F382} *AGE CALCULATOR*

You are ${r} years old.`)}};
