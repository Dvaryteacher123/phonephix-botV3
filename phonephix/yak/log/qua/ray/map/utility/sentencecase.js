"use strict";const n=require("../../../../../../../utils/cmdKit");module.exports=n({name:"sentencecase",category:"utility",aliases:[],description:"Capitalize the first letter of each sentence",usage:"sentencecase <text>",needsInput:!0,lines:!1,run:({text:e})=>`\u{1F524} *SENTENCE CASE*

`+e.toLowerCase().replace(new RegExp("(^\\s*|[.!?]\\s+)(\\p{L})","gu"),(a,t,s)=>t+s.toUpperCase())});
