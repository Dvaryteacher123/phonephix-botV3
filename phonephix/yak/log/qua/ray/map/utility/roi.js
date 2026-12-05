"use strict";const s=require("../../../../../../../utils/cmdKit");module.exports=s({name:"roi",category:"utility",aliases:[],description:"Return on investment",usage:"roi <amount invested> <amount returned>",needsInput:!0,lines:!1,run:({args:r})=>{const e=Number(r[0]),n=Number(r[1]);if(!Number.isFinite(e)||!Number.isFinite(n)||e<=0)throw new Error("Usage: .roi <amount invested> <amount returned>");const t=o=>o.toLocaleString("en-US",{maximumFractionDigits:2}),i=(n-e)/e*100;return`\u{1F4C8} *ROI*

Invested: ${t(e)}
Returned: ${t(n)}
Net: ${t(n-e)}
ROI: ${i.toFixed(2)}%`}});
