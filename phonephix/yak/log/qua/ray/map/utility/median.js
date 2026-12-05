"use strict";const o=require("../../../../../../../utils/cmdKit");module.exports=o({name:"median",category:"utility",aliases:[],description:"Find the median of a list of numbers",usage:"median <numbers>",needsInput:!0,lines:!1,run:({text:t})=>{const e=t.split(/[\s,;]+/).filter(Boolean).map(Number).filter(Number.isFinite).sort((r,s)=>r-s);if(!e.length)throw new Error("Usage: .median 4 8 15 16 23 42");const n=Math.floor(e.length/2),i=e.length%2?e[n]:(e[n-1]+e[n])/2;return`\u{1F4CA} *MEDIAN*

Numbers: ${e.join(", ")}
Median: ${i}`}});
