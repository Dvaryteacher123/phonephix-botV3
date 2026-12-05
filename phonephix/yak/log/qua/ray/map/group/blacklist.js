"use strict";const f=require("../../../../../../../utils/groupKit");module.exports=f({name:"blacklist",emoji:"\u26D4",aliases:["banlist","banuser"],description:"\u26D4 Blacklist a number: removed now and auto-removed whenever it rejoins",usage:"blacklist @user  |  blacklist 2557xxxxxxxx",admin:!0,cooldown:4,async run({sock:r,from:s,resolveTarget:l,store:o,botIsAdmin:c,num:u,reply:t,prefix:m}){const e=l();if(!e)return t(`\u274C Mention, reply to, or type the number \u26D4

Example: ${m}blacklist 255712345678`);if(e.isBot)return t("\u274C I can't blacklist myself \u{1F604}");if(e.isAdmin)return t("\u274C You cannot blacklist an admin.");const{gs:a,save:b}=await o();if(Array.isArray(a.blacklist)||(a.blacklist=[]),a.blacklist.length>=200)return t("\u274C Blacklist is full (200) \u26D4");const d=[...new Set([e.phone,e.part?u(e.part.jid||""):""].filter(Boolean))];for(const n of d)a.blacklist.includes(n)||a.blacklist.push(n);await b();let i="";if(e.part&&c)try{await r.groupParticipantsUpdate(s,[e.jid],"remove"),i=`
\u{1F6AB} Removed from the group.`}catch{}else e.part&&(i=`
\u26A0\uFE0F Make me an admin so I can remove them.`);return t(`\u26D4 *BLACKLISTED*

+${e.phone}${i}

They will be removed automatically if they join again.`)}});
