"use strict";const r=require("../../../../../../../utils/cmdKit");module.exports=r({name:"greet",category:"general",aliases:["salamu"],description:"Friendly greeting based on the time of day",usage:"greet",needsInput:!1,lines:!1,run:({ctx:e})=>{const n=Number(new Intl.DateTimeFormat("en-GB",{timeZone:"Africa/Dar_es_Salaam",hour:"2-digit",hour12:!1}).format(new Date))%24,a=n>=4&&n<12?"Good morning":n<16?"Good afternoon":n<19?"Good evening":"Good night",o=e&&e.msg&&e.msg.pushName||"";return`\u{1F44B} *${a}${o?", "+o:""}!*

Welcome! Type ${e.prefix||"."}menu to see all commands.`}});
