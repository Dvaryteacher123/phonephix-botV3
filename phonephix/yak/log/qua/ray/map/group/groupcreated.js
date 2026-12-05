"use strict";const s=require("../../../../../../../utils/groupKit");module.exports=s({name:"groupcreated",aliases:["gcage","groupage"],description:"\u{1F4C5} When the group was created",async run({meta:e,reply:t}){const r=Number(e.creation)||0;if(!r)return t("\u274C Creation date is not available.");const a=new Date(r*1e3),n=Math.floor((Date.now()-a.getTime())/864e5);return t(`\u{1F4C5} *${e.subject}*

Created: ${a.toISOString().slice(0,10)}
Age: ${n} days (~${(n/365).toFixed(1)} years)`)}});
