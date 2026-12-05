"use strict";const s=require("../../../../../../../utils/cmdKit");module.exports=s({name:"squeeze",category:"utility",aliases:[],description:"Collapse extra spaces and line breaks",usage:"squeeze <text>",needsInput:!0,lines:!0,run:({text:e})=>{const n=e.replace(/\s+/g," ").trim();return`\u{1F9F9} *SQUEEZED*

Saved ${e.length-n.length} character(s)

${n}`}});
