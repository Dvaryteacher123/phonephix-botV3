"use strict";const n=require("../../../../../../../utils/cmdKit");module.exports=n({name:"dateadd",category:"utility",aliases:[],description:"Add or subtract days from a date",usage:"dateadd <YYYY-MM-DD> <days>",needsInput:!0,lines:!1,run:({args:t})=>{const e=new Date(String(t[0]||"")+"T00:00:00Z"),a=parseInt(t[1],10);if(Number.isNaN(e.getTime())||Number.isNaN(a))throw new Error("Usage: .dateadd <YYYY-MM-DD> <days (can be negative)>");e.setUTCDate(e.getUTCDate()+a);const d=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];return`\u{1F4C5} *DATE ADD*

${t[0]} ${a>=0?"+":"-"} ${Math.abs(a)} day(s)
= ${e.toISOString().slice(0,10)} (${d[e.getUTCDay()]})`}});
