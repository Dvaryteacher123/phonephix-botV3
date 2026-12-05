"use strict";module.exports={name:"coinflip",category:"fun",aliases:["flipcoin"],description:"Flip a coin",usage:".coinflip",ownerOnly:!1,cooldown:3,async execute(e){const{sock:s,from:n,msg:o}=e,c=i=>s.sendMessage(n,{text:i},{quoted:o}),a=Math.random()<.5?"Heads \u{1FA99}":"Tails \u{1FA99}";return c(`\u{1FA99} *COIN FLIP*

${a}`)}};
