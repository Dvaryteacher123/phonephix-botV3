"use strict";module.exports={name:"zodiaccompat",category:"fun",aliases:["zodiacmatch"],description:"Fun zodiac compatibility between two signs",usage:".zodiaccompat leo aries",ownerOnly:!1,cooldown:3,async execute(a){const{sock:n,from:i,msg:r,args:d}=a,s=t=>n.sendMessage(i,{text:t},{quoted:r}),[e,o]=d||[];if(!e||!o)return s("\u274C Usage: .zodiaccompat <sign1> <sign2>");let c=0;for(const t of(e+o).toLowerCase())c+=t.charCodeAt(0);const g=40+c%61;return s(`\u2648 *ZODIAC COMPATIBILITY*

${e} + ${o} = ${g}% match`)}};
