"use strict";const r=require("../../../../../../../utils/cmdKit");module.exports=r({name:"countlines",category:"utility",aliases:[],description:"Count lines, words and characters",usage:"countlines <text>",needsInput:!0,lines:!0,run:({text:n})=>{const e=n.split(/\r?\n/).filter(t=>t.trim()).length,s=n.split(/\s+/).filter(Boolean).length;return`\u{1F4CF} *TEXT COUNT*

Lines: ${e}
Words: ${s}
Characters: ${n.length}`}});
