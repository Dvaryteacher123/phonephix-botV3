"use strict";const s=require("../../../../../../../utils/cmdKit");module.exports=s({name:"numberlines",category:"utility",aliases:[],description:"Add numbers to each line or item",usage:"numberlines <lines or a, b, c>",needsInput:!0,lines:!0,run:({text:e})=>`\u{1F522} *NUMBERED*

`+(e.includes(`
`)?e.split(/\r?\n/):e.split(/\s*[,|]\s*/)).map(n=>n.trim()).filter(Boolean).map((n,i)=>`${i+1}. ${n}`).join(`
`)});
