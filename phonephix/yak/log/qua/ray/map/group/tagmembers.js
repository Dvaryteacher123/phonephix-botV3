"use strict";const o=require("../../../../../../../utils/groupKit");module.exports=o({name:"tagmembers",aliases:["tagnonadmins","tagmem"],description:"\u{1F4E2} Tag all non-admin members",usage:"tagmembers [message]",admin:!0,cooldown:5,async run({send:n,members:t,partId:s,num:m,raw:a}){const e=t.map(s).filter(Boolean);return e.length?n({text:`\u{1F4E2} *MEMBERS*

${a||"Attention!"}

${e.map(r=>`@${m(r)}`).join(" ")}`,mentions:e}):n({text:"\u274C No regular members found."})}});
