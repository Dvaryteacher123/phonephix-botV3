"use strict";const c=require("../../../../../../../utils/cmdKit");module.exports=c({name:"stats",category:"utility",aliases:[],description:"Mean, median, min, max and spread of numbers",usage:"stats <numbers>",needsInput:!0,lines:!1,run:({text:u})=>{const e=u.split(/[\s,;]+/).filter(Boolean).map(Number).filter(Number.isFinite);if(!e.length)throw new Error("Usage: .stats 4 8 15 16 23 42");const n=[...e].sort((t,r)=>t-r),o=e.reduce((t,r)=>t+r,0),i=o/e.length,a=Math.floor(n.length/2),l=n.length%2?n[a]:(n[a-1]+n[a])/2,m=e.reduce((t,r)=>t+(r-i)**2,0)/e.length,s=t=>Number(t.toFixed(4));return`\u{1F4CA} *STATS*

Count: ${e.length}
Sum: ${s(o)}
Mean: ${s(i)}
Median: ${s(l)}
Min: ${n[0]}
Max: ${n[n.length-1]}
Range: ${s(n[n.length-1]-n[0])}
Std dev: ${s(Math.sqrt(m))}`}});
