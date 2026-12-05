"use strict";module.exports={name:"listgc",category:"group",aliases:["mygroups","groups","gclist"],description:"List all groups the bot is in, with their IDs",usage:".listgc",emoji:"\u{1F4CB}",ownerOnly:!0,cooldown:10,async execute(n){const r=await n.sock.groupFetchAllParticipating(),o=Object.values(r||{}).sort((t,i)=>String(t.subject).localeCompare(String(i.subject)));if(!o.length)return n.reply("\u2139\uFE0F This account is not in any group.");const c=o.map((t,i)=>`${i+1}. *${t.subject||"Unnamed"}*
   \u{1F465} ${(t.participants||[]).length}  \u{1F194} ${t.id}`),e=[];let s=`\u{1F4CB} *MY GROUPS (${o.length})*

`;for(const t of c)(s+t).length>3e3&&(e.push(s),s=""),s+=t+`

`;s.trim()&&e.push(s);for(const t of e)await n.reply(t.trimEnd())}};
