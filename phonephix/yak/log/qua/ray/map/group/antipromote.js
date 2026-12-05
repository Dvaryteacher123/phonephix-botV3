"use strict";const s=require("../../../../../../../utils/groupKit");module.exports=s({name:"antipromote",aliases:[],description:"\u{1F6E1}\uFE0F Undo promotions made by normal admins",usage:"antipromote on/off",emoji:"\u{1F6E1}\uFE0F",admin:!0,botAdmin:!0,meta:!0,async run({args:e,reply:n,store:r,prefix:t}){const{gs:a,save:i}=await r(),o=String(e[0]||"").toLowerCase();return o==="on"||o==="off"?(a.antipromote=o==="on",await i(),n(`\u{1F6E1}\uFE0F *ANTIPROMOTE* ${o==="on"?"\u{1F7E2} ON":"\u{1F534} OFF"}`)):n(`\u{1F6E1}\uFE0F *ANTIPROMOTE*

Status: ${a.antipromote?"\u{1F7E2} ON":"\u{1F534} OFF"}

\u2022 ${t}antipromote on
\u2022 ${t}antipromote off

Undo promotions made by normal admins. The bot owner is always allowed.`)}});
