"use strict";const s=require("../../../../../../../utils/cmdKit");module.exports=s({name:"splitbill",category:"utility",aliases:[],description:"Split a bill between people (optional tip %)",usage:"splitbill <total> <people> [tip%]",needsInput:!0,lines:!1,run:({args:t})=>{const e=Number(t[0]),i=Math.floor(Number(t[1])),n=t[2]===void 0?0:Number(t[2]);if(!Number.isFinite(e)||e<=0||!i||i<1||!Number.isFinite(n)||n<0)throw new Error("Usage: .splitbill <total> <people> [tip%]");const l=p=>p.toLocaleString("en-US",{maximumFractionDigits:2}),o=e*(1+n/100);return`\u{1F37D}\uFE0F *SPLIT BILL*

Total: ${l(e)}
Tip: ${n}%
Grand total: ${l(o)}
People: ${i}

\u{1F4B0} Each pays: ${l(o/i)}`}});
