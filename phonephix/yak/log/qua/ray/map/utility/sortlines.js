"use strict";const i=require("../../../../../../../utils/cmdKit");module.exports=i({name:"sortlines",category:"utility",aliases:[],description:"Sort lines (or comma separated items) A-Z",usage:"sortlines <lines or a, b, c>",needsInput:!0,lines:!0,run:({text:e})=>`\u{1F524} *SORTED*

`+(e.includes(`
`)?e.split(/\r?\n/):e.split(/\s*[,|]\s*/)).map(s=>s.trim()).filter(Boolean).sort((s,n)=>s.localeCompare(n)).join(`
`)});
