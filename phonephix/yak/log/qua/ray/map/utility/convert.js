"use strict";const e={kmtomiles:t=>t*.621371,milestokm:t=>t/.621371,kgtolbs:t=>t*2.20462,lbstokg:t=>t/2.20462,ctof:t=>t*9/5+32,ftoc:t=>(t-32)*5/9,mtoft:t=>t*3.28084,fttom:t=>t/3.28084};module.exports={name:"convert",category:"utility",aliases:["unitconvert"],description:"Convert units: kmtomiles, milestokm, kgtolbs, lbstokg, ctof, ftoc, mtoft, fttom",usage:".convert kmtomiles 10",ownerOnly:!1,cooldown:3,async execute(t){const{sock:r,from:l,msg:i,args:s}=t,n=a=>r.sendMessage(l,{text:a},{quoted:i}),c=(s?.[0]||"").toLowerCase(),o=parseFloat(s?.[1]);if(!e[c]||isNaN(o))return n(`\u274C Usage: .convert <type> <value>

Types: ${Object.keys(e).join(", ")}`);const m=e[c](o);return n(`\u{1F504} *CONVERSION*

${o} \u2192 ${m.toFixed(2)}`)}};
