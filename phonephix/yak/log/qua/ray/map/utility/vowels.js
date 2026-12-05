"use strict";module.exports={name:"vowels",category:"utility",aliases:["countvowels"],description:"Count vowels and consonants in text",usage:".vowels <text>",ownerOnly:!1,cooldown:3,async execute(a){const{sock:c,from:l,msg:r,args:i}=a,s=e=>c.sendMessage(l,{text:e},{quoted:r}),t=(i||[]).join(" ");if(!t)return s("\u274C Usage: .vowels <text>");const n=t.toLowerCase().match(/[a-z]/g)||[],o=n.filter(e=>"aeiou".includes(e)).length,u=n.length-o;return s(`\u{1F524} *LETTER COUNT*

Vowels: ${o}
Consonants: ${u}`)}};
