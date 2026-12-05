"use strict";module.exports={name:"emi",category:"utility",aliases:["loanemi"],description:"Calculate a fixed monthly loan installment (EMI)",usage:".emi <principal> <annual_rate%> <months>",ownerOnly:!1,cooldown:5,async execute(e){const s=r=>e.sock.sendMessage(e.from,{text:String(r)},{quoted:e.msg}),[a,o,n]=(e.args||[]).map(parseFloat);if(!a||!o||!n)return s(`\u274C Usage: ${e.prefix||"."}emi <principal> <annual_rate%> <months>`);const t=o/12/100,i=t===0?a/n:a*t*Math.pow(1+t,n)/(Math.pow(1+t,n)-1),l=i*n;return s(`\u{1F4B0} *LOAN EMI*

Principal: ${a}
Rate: ${o}% p.a.
Tenure: ${n} months

Monthly EMI: ${i.toFixed(2)}
Total payable: ${l.toFixed(2)}`)}};
