"use strict";const d=require("../../../../../../../utils/cmdKit");module.exports=d({name:"d20",category:"fun",aliases:[],description:"Roll dice (default one 20-sided die)",usage:"d20 [sides] [count]",needsInput:!1,lines:!1,run:({args:n})=>{const t=Math.min(1e3,Math.max(2,parseInt(n[0],10)||20)),e=Math.min(20,Math.max(1,parseInt(n[1],10)||1)),s=Array.from({length:e},()=>1+Math.floor(Math.random()*t)),a=s.reduce((o,r)=>o+r,0);return`\u{1F3B2} *D${t} x${e}*

${s.join(", ")}${e>1?`

Total: ${a}`:""}`}});
