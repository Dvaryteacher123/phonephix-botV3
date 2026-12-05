"use strict";const c=require("../../../../../../../utils/groupKit");module.exports=c({name:"groupowner",aliases:["gcowner","creator"],description:"\u{1F451} Show who created the group",async run({meta:o,parts:t,partId:s,num:u,reply:n}){const e=t.find(i=>i.admin==="superadmin"),r=o.owner||e&&s(e);return r?n(`\u{1F451} *GROUP CREATOR*

@${u(r)}`,[r]):n("\u274C Group creator not found.")}});
