"use strict";const p=require("../../../../../../../utils/groupKit");module.exports=p({name:"couple",aliases:["ship","wapenzi"],description:"\u{1F498} Pick a random couple (just for fun)",cooldown:5,async run({parts:a,partId:i,num:n,sock:e,reply:t}){const l=[e.user?.id,e.user?.lid].filter(Boolean).map(n),o=a.map(i).filter(u=>!l.includes(n(u)));if(o.length<2)return t("\u274C Not enough members.");const r=o.splice(Math.floor(Math.random()*o.length),1)[0],s=o.splice(Math.floor(Math.random()*o.length),1)[0],c=50+Math.floor(Math.random()*51);return t(`\u{1F498} *COUPLE OF THE DAY*

@${n(r)} \u2764\uFE0F @${n(s)}

Love: *${c}%*

_(Just for fun \u{1F604})_`,[r,s])}});
