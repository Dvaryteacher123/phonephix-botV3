"use strict";const h=require("../../../../../../../utils/groupKit");module.exports=h({name:"whois",aliases:["userinfo","memberinfo"],description:"\u{1F50E} Member info (mention/reply, or yourself)",usage:"whois [@user]",cooldown:5,async run({resolveTarget:m,ctx:s,sock:l,parts:u,partId:t,num:i,send:c,reply:a}){let e=m();if(!e){const o=i(s.senderJid)||i(s.senderPhone),n=u.find(f=>i(t(f))===o);e=n?{jid:t(n),phone:o,part:n,isAdmin:n.admin==="admin"||n.admin==="superadmin",isCreator:n.admin==="superadmin"}:null}if(!e||!e.part)return a("\u274C That person is not in this group.");const p=e.isCreator?"Creator \u{1F451}":e.isAdmin?"Admin \u{1F6E1}\uFE0F":"Member \u{1F464}",d=`\u{1F50E} *WHOIS*

Tag: @${i(e.jid)}
Number: +${i(e.jid)}
Role: ${p}
Chat: wa.me/${i(e.jid)}`;let r=null;try{r=await l.profilePictureUrl(e.jid,"image")}catch{}return r?c({image:{url:r},caption:d,mentions:[e.jid]}):a(d,[e.jid])}});
