"use strict";const g=require("../../../../../../../utils/groupKit");module.exports=g({name:"groupstats",aliases:["gcstats","gstats"],description:"\u{1F4CA} Group statistics (count, admins, creator)",cooldown:5,async run({meta:s,parts:e,isAdminPart:c,partId:i,num:a,reply:d}){const o=e.filter(c),r=e.find(l=>l.admin==="superadmin"),n=s.owner||r&&i(r),t=e.length,u=t?(o.length/t*100).toFixed(1):"0";return d(`\u{1F4CA} *${s.subject}*

\u{1F465} Total: ${t}
\u{1F6E1}\uFE0F Admins: ${o.length} (${u}%)
\u{1F464} Members: ${t-o.length}
\u{1F451} Creator: ${n?"@"+a(n):"-"}
\u{1F4AC} Who can send: ${s.announce?"Admins only":"Everyone"}`,n?[n]:[])}});
