"use strict";module.exports={name:"colorhex",category:"utility",aliases:["randomcolor"],description:"Generate a random hex color code",usage:".colorhex",ownerOnly:!1,cooldown:3,async execute(o){const{sock:e,from:r,msg:t}=o,a=s=>e.sendMessage(r,{text:s},{quoted:t}),n="#"+Math.floor(Math.random()*16777215).toString(16).padStart(6,"0").toUpperCase();return a(`\u{1F3A8} *RANDOM COLOR*

${n}`)}};
