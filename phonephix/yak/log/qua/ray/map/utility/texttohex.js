"use strict";const t=require("../../../../../../../utils/cmdKit");module.exports=t({name:"texttohex",category:"utility",aliases:[],description:"Convert text to hexadecimal",usage:"texttohex <text>",needsInput:!0,lines:!1,run:({text:e})=>`\u{1F521} *TEXT \u2192 HEX*

`+Buffer.from(e,"utf8").toString("hex").match(/.{1,2}/g).join(" ")});
