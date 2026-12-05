"use strict";const l=require("../../../../../../../utils/groupKit");module.exports=l({name:"tagrandom",emoji:"\u{1F3B2}",aliases:["randomtag","pickmembers"],description:"\u{1F3B2} Tag a number of random members (1-30)",usage:"tagrandom [number] [message]",cooldown:8,async run({pool:o,raw:r,args:s,num:a,pick:u,send:t}){const m=Math.min(Math.max(parseInt(s[0],10)||3,1),30),c=r.replace(/^\s*\d+\s*/,"").trim()||"You were randomly selected! \u{1F389}",e=[],n=[...o];for(;e.length<m&&n.length;)e.push(n.splice(Math.floor(Math.random()*n.length),1)[0]);return e.length?t({text:`\u{1F3B2} *RANDOM PICK*

${c}

${e.map(i=>`@${a(i)}`).join(" ")}`,mentions:e}):t({text:"\u274C No members found \u{1F605}"})}});
