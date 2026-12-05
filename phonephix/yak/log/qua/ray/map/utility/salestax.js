"use strict";const n=require("../../../../../../../utils/cmdKit");module.exports=n({name:"salestax",category:"utility",aliases:[],description:"Add sales tax to a price",usage:"salestax <price> <rate%>",needsInput:!0,lines:!1,run:({args:s})=>{const e=Number(s[0]),t=Number(s[1]);if(!Number.isFinite(e)||!Number.isFinite(t)||e<0||t<0)throw new Error("Usage: .salestax <price> <rate%>");const r=a=>a.toLocaleString("en-US",{maximumFractionDigits:2}),i=e*t/100;return`\u{1F9FE} *SALES TAX*

Price: ${r(e)}
Tax (${t}%): ${r(i)}
Total: ${r(e+i)}`}});
