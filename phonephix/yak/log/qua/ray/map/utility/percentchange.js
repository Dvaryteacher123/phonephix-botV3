"use strict";const s=require("../../../../../../../utils/cmdKit");module.exports=s({name:"percentchange",category:"utility",aliases:[],description:"Percent increase or decrease between two numbers",usage:"percentchange <old> <new>",needsInput:!0,lines:!1,run:({args:r})=>{const e=Number(r[0]),n=Number(r[1]);if(!Number.isFinite(e)||!Number.isFinite(n)||e===0)throw new Error("Usage: .percentchange <old> <new> (old cannot be 0)");const t=(n-e)/Math.abs(e)*100;return`\u{1F4C8} *PERCENT CHANGE*

${e} \u2192 ${n}
${t>=0?"\u2B06\uFE0F Increase":"\u2B07\uFE0F Decrease"} of ${Math.abs(t).toFixed(2)}%`}});
