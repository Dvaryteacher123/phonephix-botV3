"use strict";module.exports={name:"digitsum",category:"utility",aliases:["digitalroot"],description:"Calculate the digit sum and digital root of a number",usage:".digitsum <number>",ownerOnly:!1,cooldown:5,async execute(e){const n=t=>e.sock.sendMessage(e.from,{text:String(t)},{quoted:e.msg}),r=String(e.args?.[0]||"").replace(/[^\d]/g,"");if(!r)return n(`\u274C Usage: ${e.prefix||"."}digitsum <number>`);let u=r.split("").reduce((t,s)=>t+Number(s),0),i=u;for(;i>=10;)i=String(i).split("").reduce((t,s)=>t+Number(s),0);return n(`\u{1F522} *DIGIT SUM*

Number: ${r}
Digit sum: ${u}
Digital root: ${i}`)}};
