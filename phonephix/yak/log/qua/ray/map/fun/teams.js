"use strict";const r=require("../../../../../../../utils/cmdKit");module.exports=r({name:"teams",category:"fun",aliases:[],description:"Split names into random teams",usage:"teams <number of teams> <names>",needsInput:!0,lines:!1,run:({args:s})=>{const t=parseInt(s[0],10),n=s.slice(1).join(" ").split(/[,\s]+/).filter(Boolean);if(!t||t<2||t>10||n.length<t)throw new Error("Usage: .teams <2-10> <name1 name2 name3 ...> (need at least one name per team)");for(let e=n.length-1;e>0;e--){const a=Math.floor(Math.random()*(e+1));[n[e],n[a]]=[n[a],n[e]]}const o=Array.from({length:t},()=>[]);return n.forEach((e,a)=>o[a%t].push(e)),`\u{1F465} *RANDOM TEAMS*

`+o.map((e,a)=>`*Team ${a+1}:* ${e.join(", ")}`).join(`
`)}});
