"use strict";const o=require("../../../../../../../utils/cmdKit");module.exports=o({name:"profit",category:"utility",aliases:[],description:"Profit, margin and markup from cost and selling price",usage:"profit <cost> <selling price>",needsInput:!0,lines:!1,run:({args:r})=>{const e=Number(r[0]),i=Number(r[1]);if(!Number.isFinite(e)||!Number.isFinite(i)||e<=0||i<=0)throw new Error("Usage: .profit <cost> <selling price>");const n=s=>s.toLocaleString("en-US",{maximumFractionDigits:2}),t=i-e;return`\u{1F4B9} *PROFIT*

Cost: ${n(e)}
Selling: ${n(i)}
${t>=0?"\u2705 Profit":"\u274C Loss"}: ${n(Math.abs(t))}
Margin: ${(t/i*100).toFixed(2)}%
Markup: ${(t/e*100).toFixed(2)}%`}});
