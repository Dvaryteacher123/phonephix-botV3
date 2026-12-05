"use strict";const o=require("../../../../../../../utils/cmdKit");module.exports=o({name:"rate",category:"fun",aliases:[],description:"Rate anything from 0 to 100%",usage:"rate <anything>",needsInput:!0,lines:!1,run:({text:t})=>{let e=0;for(const a of t.toLowerCase())e=e*31+a.charCodeAt(0)>>>0;const n=e%101,r=Math.round(n/10);return`\u2B50 *RATING*

"${t}"
${"\u2588".repeat(r)}${"\u2591".repeat(10-r)} ${n}%`}});
