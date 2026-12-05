"use strict";module.exports={name:"percentage",category:"utility",aliases:["percent"],description:"Calculate X percent of Y: .percentage <percent> <value>",usage:".percentage 20 150",ownerOnly:!1,cooldown:3,async execute(n){const{sock:r,from:c,msg:o,args:s}=n,a=p=>r.sendMessage(c,{text:p},{quoted:o}),e=parseFloat(s?.[0]),t=parseFloat(s?.[1]);if(isNaN(e)||isNaN(t))return a("\u274C Usage: .percentage <percent> <value>");const l=e/100*t;return a(`\u{1F4D0} *PERCENTAGE*

${e}% of ${t} = ${l}`)}};
