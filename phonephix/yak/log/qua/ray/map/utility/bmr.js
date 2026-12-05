"use strict";module.exports={name:"bmr",category:"utility",aliases:[],description:"Estimate Basal Metabolic Rate (Mifflin-St Jeor formula)",usage:".bmr <male/female> <kg> <cm> <age>",ownerOnly:!1,cooldown:5,async execute(e){const a=d=>e.sock.sendMessage(e.from,{text:String(d)},{quoted:e.msg}),[l,m,i,c]=e.args||[],t=String(l||"").toLowerCase(),s=parseFloat(m),n=parseFloat(i),o=parseFloat(c);if(!["male","female"].includes(t)||!s||!n||!o)return a(`\u274C Usage: ${e.prefix||"."}bmr <male/female> <kg> <cm> <age>`);const r=10*s+6.25*n-5*o,g=t==="male"?r+5:r-161;return a(`\u{1F525} *ESTIMATED BMR*

\u2248 ${Math.round(g)} kcal/day at rest

_Rough estimate only, not medical advice._`)}};
