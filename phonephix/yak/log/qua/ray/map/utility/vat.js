"use strict";const u=require("../../../../../../../utils/cmdKit");module.exports=u({name:"vat",category:"utility",aliases:[],description:'VAT calculator (default 18%, add "inc" if price includes VAT)',usage:"vat <amount> [rate%] [inc]",needsInput:!0,lines:!1,run:({args:o})=>{const c=o.some(e=>String(e).toLowerCase()==="inc"),r=o.filter(e=>String(e).toLowerCase()!=="inc").map(Number),t=r[0],n=r[1]===void 0?18:r[1];if(!Number.isFinite(t)||!Number.isFinite(n)||t<0||n<0)throw new Error("Usage: .vat <amount> [rate%] [inc]");const i=e=>e.toLocaleString("en-US",{maximumFractionDigits:2}),a=c?t/(1+n/100):t,s=a*n/100;return`\u{1F9FE} *VAT (${n}%)*

Price ${c?"incl. VAT":"excl. VAT"}: ${i(t)}
Net: ${i(a)}
VAT: ${i(s)}
Total: ${i(a+s)}`}});
