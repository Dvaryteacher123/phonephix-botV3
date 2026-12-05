"use strict";module.exports={name:"primes",category:"utility",aliases:[],description:"List prime numbers up to N",usage:".primes 50",emoji:"\u{1F522}",ownerOnly:!1,cooldown:3,async execute(c){const{sock:u,from:a,msg:l,args:o}=c,i=e=>u.sendMessage(a,{text:String(e)},{quoted:l}),p=(o||[]).join(" ").trim(),t=parseInt(o[0],10);if(!Number.isFinite(t)||t<2||t>1e5)return i("\u274C Usage: .primes 50  (2 to 100000)");const r=new Uint8Array(t+1),s=[];for(let e=2;e<=t;e++)if(!r[e]){s.push(e);for(let n=e*e;n<=t;n+=e)r[n]=1}const m=s.slice(0,150).join(", ");return i("\u{1F522} *PRIMES UP TO "+t+`*

Count: `+s.length+`

`+m+(s.length>150?" ...":""))}};
