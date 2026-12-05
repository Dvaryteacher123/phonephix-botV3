"use strict";const r=require("../../../../../../../utils/groupKit");module.exports=r({name:"poll",aliases:["kura","vote"],description:"\u{1F4CA} Create a poll",usage:"poll Question | option1 | option2 | ...",meta:!1,cooldown:10,async run({sock:p,from:u,raw:s,send:a,reply:o,prefix:i}){const t=s.split("|").map(e=>e.trim()).filter(Boolean);if(t.length<3)return o(`\u{1F4CA} Usage:
${i}poll Favorite food? | Rice | Chips | Pizza

(A question, then at least 2 options, separated by |)`);const[l,...n]=t;return n.length>12?o("\u274C Maximum 12 options."):a({poll:{name:l.slice(0,250),values:n.map(e=>e.slice(0,100)),selectableCount:1}})}});
