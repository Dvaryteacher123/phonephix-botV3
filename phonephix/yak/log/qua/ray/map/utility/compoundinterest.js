"use strict";module.exports={name:"compoundinterest",category:"utility",aliases:["ci"],description:"Calculate compound interest: .compoundinterest <principal> <rate%> <years>",usage:".compoundinterest 1000 5 3",ownerOnly:!1,cooldown:3,async execute(r){const{sock:i,from:c,msg:p,args:e}=r,s=l=>i.sendMessage(c,{text:l},{quoted:p}),t=parseFloat(e?.[0]),o=parseFloat(e?.[1]),a=parseFloat(e?.[2]);if(isNaN(t)||isNaN(o)||isNaN(a))return s("\u274C Usage: .compoundinterest <principal> <rate%> <years>");const n=t*Math.pow(1+o/100,a);return s(`\u{1F4B0} *COMPOUND INTEREST*

Total: ${n.toFixed(2)}
Interest earned: ${(n-t).toFixed(2)}`)}};
