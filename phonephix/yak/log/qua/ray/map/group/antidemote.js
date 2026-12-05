"use strict";const d=require("../../../../../../../utils/groupKit");module.exports=d({name:"antidemote",aliases:[],description:"\u{1F6E1}\uFE0F Undo demotions made by normal admins",usage:"antidemote on/off",emoji:"\u{1F6E1}\uFE0F",admin:!0,botAdmin:!0,meta:!0,async run({args:a,reply:e,store:i,prefix:o}){const{gs:t,save:s}=await i(),n=String(a[0]||"").toLowerCase();return n==="on"||n==="off"?(t.antidemote=n==="on",await s(),e(`\u{1F6E1}\uFE0F *ANTIDEMOTE* ${n==="on"?"\u{1F7E2} ON":"\u{1F534} OFF"}`)):e(`\u{1F6E1}\uFE0F *ANTIDEMOTE*

Status: ${t.antidemote?"\u{1F7E2} ON":"\u{1F534} OFF"}

\u2022 ${o}antidemote on
\u2022 ${o}antidemote off

Undo demotions made by normal admins. The bot owner is always allowed.`)}});
