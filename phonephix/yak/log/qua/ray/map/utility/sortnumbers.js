"use strict";const o=require("../../../../../../../utils/cmdKit");module.exports=o({name:"sortnumbers",category:"utility",aliases:[],description:'Sort numbers (add "desc" for high to low)',usage:"sortnumbers <numbers> [desc]",needsInput:!0,lines:!1,run:({text:s})=>{const r=/\bdesc\b/i.test(s),e=s.split(/[\s,;]+/).filter(Boolean).map(Number).filter(Number.isFinite);if(!e.length)throw new Error("Usage: .sortnumbers 5 2 9 1 [desc]");return e.sort((n,t)=>r?t-n:n-t),`\u{1F522} *SORTED NUMBERS* (${r?"high \u2192 low":"low \u2192 high"})

${e.join(", ")}`}});
