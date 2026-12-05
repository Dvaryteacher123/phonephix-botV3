"use strict";module.exports={name:"randomnum",category:"utility",aliases:["rand"],description:"Generate a random number between min and max",usage:".randomnum <min> <max>",ownerOnly:!1,cooldown:3,async execute(r){const{sock:t,from:o,msg:m,args:a}=r,s=c=>t.sendMessage(o,{text:c},{quoted:m}),n=parseInt(a?.[0],10),e=parseInt(a?.[1],10);if(isNaN(n)||isNaN(e)||n>e)return s("\u274C Usage: .randomnum <min> <max>");const i=Math.floor(Math.random()*(e-n+1))+n;return s(`\u{1F3B2} *RANDOM NUMBER*

${i}`)}};
