"use strict";const t=require("../../../../../../../utils/cmdKit");module.exports=t({name:"dedupe",category:"utility",aliases:[],description:"Remove duplicate lines or items",usage:"dedupe <lines or a, b, a>",needsInput:!0,lines:!0,run:({text:e})=>{const n=(e.includes(`
`)?e.split(/\r?\n/):e.split(/\s*[,|]\s*/)).map(s=>s.trim()).filter(Boolean),i=[...new Set(n)];return`\u{1F9F9} *DEDUPE*

Removed ${n.length-i.length} duplicate(s)

${i.join(`
`)}`}});
