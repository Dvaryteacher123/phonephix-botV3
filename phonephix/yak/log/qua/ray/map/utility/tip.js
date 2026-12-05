"use strict";module.exports={name:"tip",category:"utility",aliases:["tipcalc"],description:"Calculate tip amount: .tip <bill> <percent>",usage:".tip 50 15",ownerOnly:!1,cooldown:3,async execute(l){const{sock:n,from:o,msg:c,args:e}=l,s=p=>n.sendMessage(o,{text:p},{quoted:c}),t=parseFloat(e?.[0]),i=parseFloat(e?.[1]||10);if(isNaN(t))return s("\u274C Usage: .tip <bill> [percent]");const a=t*i/100;return s(`\u{1F4B5} *TIP CALCULATOR*

Bill: ${t}
Tip (${i}%): ${a.toFixed(2)}
Total: ${(t+a).toFixed(2)}`)}};
