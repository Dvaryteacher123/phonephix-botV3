"use strict";const m=require("../../../../../../../utils/groupKit"),g=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];module.exports=m({name:"birthdays",emoji:"\u{1F382}",aliases:["upcomingbirthdays","bdays"],description:"\u{1F382} Upcoming birthdays in this group",cooldown:6,async run({store:d,num:c,reply:a,prefix:u}){const{gs:y}=await d(),i=Object.entries(y.birthdays||{});if(!i.length)return a(`\u{1F382} No birthdays saved yet.

Members can use *${u}setbirthday DD/MM* \u{1F388}`);const n=new Date,o=new Date(n.getFullYear(),n.getMonth(),n.getDate()),r=i.map(([t,e])=>{let s=new Date(n.getFullYear(),e.m-1,e.d);return s<o&&(s=new Date(n.getFullYear()+1,e.m-1,e.d)),{phone:t,b:e,jid:e.jid||`${t}@s.whatsapp.net`,days:Math.round((s-o)/864e5)}}).sort((t,e)=>t.days-e.days).slice(0,12),l=r.map(t=>{const e=t.days===0?"\u{1F389} *TODAY!* \u{1F382}":t.days===1?"tomorrow":`in ${t.days} days`;return`\u{1F388} @${c(t.jid)} \u2014 ${t.b.d} ${g[t.b.m-1]} (${e})`});return a(`\u{1F382} *UPCOMING BIRTHDAYS*

${l.join(`
`)}`,r.map(t=>t.jid))}});
