"use strict";const o=require("../../../../../../../utils/cmdKit");module.exports=o({name:"idealweight",category:"utility",aliases:[],description:"Estimate ideal body weight (Devine formula)",usage:"idealweight <male|female> <height cm>",needsInput:!0,lines:!1,run:({args:i})=>{const a=String(i[0]||"").toLowerCase(),e=Number(i[1]);if(!["male","female"].includes(a)||!Number.isFinite(e)||e<100||e>250)throw new Error("Usage: .idealweight <male|female> <height in cm 100-250>");const n=Math.max(0,e/2.54-60),t=(a==="male"?50:45.5)+2.3*n;return`\u2696\uFE0F *IDEAL WEIGHT*

Estimate: ${t.toFixed(1)} kg
Range: ${(t*.9).toFixed(1)} - ${(t*1.1).toFixed(1)} kg

_Rough estimate only, not medical advice._`}});
