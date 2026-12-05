"use strict";const a=require("../../../../../../../utils/cmdKit");module.exports=a({name:"htmlescape",category:"utility",aliases:[],description:"Escape special characters for HTML",usage:"htmlescape <text>",needsInput:!0,lines:!1,run:({text:e})=>`\u{1F9FE} *HTML ESCAPED*

`+e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")});
