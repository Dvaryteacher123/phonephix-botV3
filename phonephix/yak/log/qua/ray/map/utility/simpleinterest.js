"use strict";module.exports={name:"simpleinterest",category:"utility",aliases:["si"],description:"Calculate simple interest: .simpleinterest <principal> <rate%> <years>",usage:".simpleinterest 1000 5 3",ownerOnly:!1,cooldown:3,async execute(n){const{sock:o,from:l,msg:p,args:e}=n,t=c=>o.sendMessage(l,{text:c},{quoted:p}),s=parseFloat(e?.[0]),r=parseFloat(e?.[1]),a=parseFloat(e?.[2]);if(isNaN(s)||isNaN(r)||isNaN(a))return t("\u274C Usage: .simpleinterest <principal> <rate%> <years>");const i=s*r*a/100;return t(`\u{1F4B0} *SIMPLE INTEREST*

Interest: ${i.toFixed(2)}
Total: ${(s+i).toFixed(2)}`)}};
