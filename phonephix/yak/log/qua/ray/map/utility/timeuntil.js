"use strict";module.exports={name:"timeuntil",category:"utility",aliases:[],description:"Show how much time is left until a given date (YYYY-MM-DD)",usage:".timeuntil <YYYY-MM-DD>",ownerOnly:!1,cooldown:5,async execute(e){const s=r=>e.sock.sendMessage(e.from,{text:String(r)},{quoted:e.msg}),t=String(e.args?.[0]||"").trim(),i=new Date(t);if(!t||isNaN(i))return s(`\u274C Usage: ${e.prefix||"."}timeuntil <YYYY-MM-DD>`);const n=i.getTime()-Date.now();if(n<=0)return s(`\u{1F4C5} *TIME UNTIL*

${t} has already passed.`);const a=Math.floor(n/864e5),o=Math.floor(n%864e5/36e5);return s(`\u{1F4C5} *TIME UNTIL*

${t} is ${a}d ${o}h away.`)}};
