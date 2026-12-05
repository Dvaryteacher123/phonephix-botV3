"use strict";module.exports={name:"admins",category:"group",aliases:["adminlist"],description:"Show group administrators",usage:".admins",ownerOnly:!1,cooldown:5,async execute(n){const i=async(s,a=[])=>{await n.sock.sendMessage(n.from,{text:String(s),mentions:a},{quoted:n.msg})};try{if(!n.isGroup)return i("\u274C This command can only be used in groups.");const a=((await n.sock.groupMetadata(n.from)).participants||[]).filter(t=>t.admin==="admin"||t.admin==="superadmin");if(!a.length)return i("\u274C No admins found.");let e=`\u{1F451} *GROUP ADMINS*

`;const o=[];return a.forEach((t,d)=>{const r=t.id,m=r.split(":")[0].split("@")[0];o.push(r),e+=`${d+1}. @${m}`,t.admin==="superadmin"&&(e+=" \u{1F451}"),e+=`
`}),e+=`
\u{1F4CA} Total Admins: *${a.length}*`,i(e,o)}catch(s){return console.error("[ADMINS ERROR]",s),i(`\u274C Failed to fetch admins.

${s?.message||s}`)}}};
