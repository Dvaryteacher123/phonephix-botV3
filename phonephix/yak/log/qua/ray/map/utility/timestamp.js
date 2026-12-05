"use strict";module.exports={name:"timestamp",category:"utility",aliases:["unixtime"],description:"Get current unix timestamp or convert one",usage:".timestamp [unix_time]",ownerOnly:!1,cooldown:3,async execute(s){const{sock:o,from:i,msg:r,args:n}=s,t=e=>o.sendMessage(i,{text:e},{quoted:r});if(n?.[0]){const e=parseInt(n[0],10);if(isNaN(e))return t("\u274C Provide a valid unix timestamp (seconds).");const c=new Date(e*1e3);return t(`\u{1F550} *TIMESTAMP*

${e} \u2192 ${c.toUTCString()}`)}const a=Math.floor(Date.now()/1e3);return t(`\u{1F550} *CURRENT TIMESTAMP*

${a}`)}};
