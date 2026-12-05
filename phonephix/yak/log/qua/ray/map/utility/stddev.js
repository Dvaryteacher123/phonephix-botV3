"use strict";module.exports={name:"stddev",category:"utility",aliases:[],description:"Mean and standard deviation of numbers",usage:".stddev 4 8 15 16 23 42",emoji:"\u{1F4CA}",ownerOnly:!1,cooldown:3,async execute(c){const{sock:l,from:u,msg:d,args:o}=c,r=e=>l.sendMessage(u,{text:String(e)},{quoted:d}),m=(o||[]).join(" ").trim(),t=o.join(" ").split(/[\s,]+/).filter(Boolean).map(Number);if(t.length<2||t.some(e=>!Number.isFinite(e)))return r("\u274C Usage: .stddev 4 8 15 16 23 42  (at least 2 numbers)");const a=t.reduce((e,s)=>e+s,0)/t.length,i=t.reduce((e,s)=>e+(s-a)**2,0),n=e=>Number(e.toPrecision(8));return r(`\u{1F4CA} *STANDARD DEVIATION*

Count: `+t.length+`
Mean: `+n(a)+`
Population \u03C3: `+n(Math.sqrt(i/t.length))+`
Sample s: `+n(Math.sqrt(i/(t.length-1))))}};
