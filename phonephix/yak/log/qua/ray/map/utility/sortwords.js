"use strict";const r=require("../../../../../../../utils/cmdKit");module.exports=r({name:"sortwords",category:"utility",aliases:[],description:"Sort words alphabetically",usage:"sortwords <words>",needsInput:!0,lines:!1,run:({text:e})=>`\u{1F524} *SORTED WORDS*

`+e.split(/\s+/).filter(Boolean).sort((s,o)=>s.localeCompare(o)).join(" ")});
