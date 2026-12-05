"use strict";const o=require("../../../../../../../utils/cmdKit");module.exports=o({name:"randomorder",category:"fun",aliases:[],description:"Shuffle a list into random order",usage:"randomorder <a, b, c>",needsInput:!0,lines:!1,run:({text:a})=>{const r=(/[,|\n]/.test(a)?a.split(/[,|\n]/):a.split(/\s+/)).map(e=>e.trim()).filter(Boolean);if(r.length<2)throw new Error("Give at least 2 items. Example: .randomorder ali juma neema");for(let e=r.length-1;e>0;e--){const n=Math.floor(Math.random()*(e+1));[r[e],r[n]]=[r[n],r[e]]}return`\u{1F500} *RANDOM ORDER*

`+r.map((e,n)=>`${n+1}. ${e}`).join(`
`)}});
