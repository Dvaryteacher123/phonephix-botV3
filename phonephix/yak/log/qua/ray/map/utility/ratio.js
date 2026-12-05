"use strict";const l=require("../../../../../../../utils/cmdKit");module.exports=l({name:"ratio",category:"utility",aliases:[],description:"Simplify a ratio between two numbers",usage:"ratio <a> <b>",needsInput:!0,lines:!1,run:({args:i})=>{const t=Number(i[0]),e=Number(i[1]);if(!Number.isFinite(t)||!Number.isFinite(e)||t<=0||e<=0)throw new Error("Usage: .ratio <a> <b> (positive numbers)");const m=Math.max((String(t).split(".")[1]||"").length,(String(e).split(".")[1]||"").length),r=Math.pow(10,Math.min(m,6)),s=Math.round(t*r),o=Math.round(e*r),a=(u,n)=>n?a(n,u%n):u,c=a(s,o);return`\u2696\uFE0F *RATIO*

${t} : ${e}  =  ${s/c} : ${o/c}

Decimal: ${(t/e).toFixed(4)}`}});
