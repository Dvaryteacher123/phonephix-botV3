"use strict";const a=require("../../../../../../../utils/cmdKit");module.exports=a({name:"primefactors",category:"utility",aliases:[],description:"Break a number into prime factors",usage:"primefactors <number>",needsInput:!0,lines:!1,run:({args:o})=>{let r=Math.floor(Number(o[0]));if(!Number.isFinite(r)||r<2||r>1e12)throw new Error("Usage: .primefactors <number from 2 to 1000000000000>");const n=r,t={};for(let e=2;e*e<=r;e+=e===2?1:2)for(;r%e===0;)t[e]=(t[e]||0)+1,r/=e;r>1&&(t[r]=(t[r]||0)+1);const i=Object.entries(t).map(([e,s])=>s>1?`${e}^${s}`:e);return`\u{1F522} *PRIME FACTORS*

${n} = ${i.join(" \xD7 ")}${i.length===1&&t[n]===1?`

\u2705 It is a prime number`:""}`}});
