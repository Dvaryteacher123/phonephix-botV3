"use strict";const h=require("../../../../../../../utils/groupKit"),p=Number(process.env.WARN_LIMIT)||3;module.exports=h({name:"warn",aliases:["onya","warnuser"],description:"\u26A0\uFE0F Warn a member (removed when the limit is reached)",usage:"warn @user [reason]",admin:!0,async run({sock:u,from:w,resolveTarget:d,store:c,rest:o,reply:e,num:i,botIsAdmin:$,prefix:f}){const n=d({allowNumber:!1});if(!n)return e(`\u274C Mention or reply to a member.

Example: ${f}warn @user spam`);if(n.isBot)return e("\u274C I can't warn myself \u{1F604}");if(n.isAdmin)return e("\u274C You cannot warn an admin.");if(!n.part)return e("\u274C That person is not in this group.");const{gs:a,save:m}=await c();(!a.warns||typeof a.warns!="object")&&(a.warns={});const r=Number(a.warnLimit)||p,t=(Number(a.warns[n.phone])||0)+1,s=o?`
\u{1F4DD} Reason: ${o}`:"";if(t>=r){if(delete a.warns[n.phone],await m(),$){await e(`\u{1F6AB} @${i(n.jid)} reached *${r}/${r}* warnings and is being removed.${s}`,[n.jid]),await u.groupParticipantsUpdate(w,[n.jid],"remove");return}return e(`\u{1F6AB} @${i(n.jid)} reached *${r}/${r}* warnings.
\u26A0\uFE0F Make me an admin so I can remove them.${s}`,[n.jid])}return a.warns[n.phone]=t,await m(),e(`\u26A0\uFE0F *WARNING* @${i(n.jid)}

Warning: *${t}/${r}*${s}`,[n.jid])}});
