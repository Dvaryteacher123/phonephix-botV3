"use strict";const s=require("../../../../../../../utils/cmdKit");module.exports=s({name:"extractnumbers",category:"utility",aliases:[],description:"Pull all numbers out of a text",usage:"extractnumbers <text>",needsInput:!0,lines:!1,run:({text:t})=>{const e=t.match(/-?\d+(?:[.,]\d+)?/g)||[];if(!e.length)throw new Error("No numbers found");const n=e.reduce((r,u)=>r+Number(u.replace(",",".")),0);return`\u{1F522} *NUMBERS FOUND* (${e.length})

${e.join(", ")}

Sum: ${Number(n.toFixed(6))}`}});
