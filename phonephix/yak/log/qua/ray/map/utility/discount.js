"use strict";module.exports={name:"discount",category:"utility",aliases:[],description:"Calculate discounted price: .discount <price> <percent_off>",usage:".discount 100 20",ownerOnly:!1,cooldown:3,async execute(o){const{sock:i,from:r,msg:a,args:t}=o,n=u=>i.sendMessage(r,{text:u},{quoted:a}),e=parseFloat(t?.[0]),s=parseFloat(t?.[1]);if(isNaN(e)||isNaN(s))return n("\u274C Usage: .discount <price> <percent_off>");const c=e*s/100;return n(`\u{1F3F7}\uFE0F *DISCOUNT*

Original: ${e}
Discount: ${s}% (-${c.toFixed(2)})
Final price: ${(e-c).toFixed(2)}`)}};
