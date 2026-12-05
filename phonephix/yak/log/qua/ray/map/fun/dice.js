"use strict";module.exports={name:"dice",category:"fun",aliases:["roll"],description:"Roll a six-sided die",usage:".dice",ownerOnly:!1,cooldown:3,async execute(e){const{sock:o,from:s,msg:n}=e,r=a=>o.sendMessage(s,{text:a},{quoted:n}),t=Math.floor(Math.random()*6)+1;return r(`\u{1F3B2} *DICE ROLL*

You rolled a ${t}!`)}};
