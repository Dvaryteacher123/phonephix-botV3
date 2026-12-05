"use strict";module.exports={name:"yearleft",category:"utility",aliases:[],description:"How much of this year is left",usage:".yearleft",emoji:"\u{1F4C6}",ownerOnly:!1,cooldown:3,async execute(i){const{sock:l,from:d,msg:m,args:y}=i,f=c=>l.sendMessage(d,{text:String(c)},{quoted:m}),x=(y||[]).join(" ").trim(),u=process.env.BOT_TIMEZONE||"Africa/Dar_es_Salaam";let e;try{e=new Intl.DateTimeFormat("en-CA",{timeZone:u}).format(new Date)}catch{e=new Date().toISOString().slice(0,10)}const[t,p,D]=e.split("-").map(Number),s=Date.UTC(t,0,1),g=Date.UTC(t+1,0,1),h=Date.UTC(t,p-1,D),a=Math.round((g-s)/864e5),n=Math.round((h-s)/864e5)+1,r=a-n,o=(n/a*100).toFixed(1),w="\u2588".repeat(Math.round(o/10))+"\u2591".repeat(10-Math.round(o/10));return f("\u{1F4C6} *YEAR "+t+`*

`+w+" "+o+`%

\u2705 Day `+n+" of "+a+`
\u23F3 Days left: `+r+`
\u{1F5D3}\uFE0F Weeks left: `+(r/7).toFixed(1))}};
