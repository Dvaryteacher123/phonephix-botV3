"use strict";const s=require("../../../../../../../utils/cmdKit");module.exports=s({name:"uniquewords",category:"utility",aliases:[],description:"List the unique words in a text",usage:"uniquewords <text>",needsInput:!0,lines:!1,run:({text:t})=>{const e=t.toLowerCase().replace(/[^\p{L}\p{N}'\s-]/gu,"").split(/\s+/).filter(Boolean),n=[...new Set(e)];return`\u{1F520} *UNIQUE WORDS*

Total words: ${e.length}
Unique: ${n.length}

${n.slice(0,100).join(", ")}`}});
