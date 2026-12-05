"use strict";const i=require("../../../../../../../utils/groupKit");module.exports=i({name:"thankyou",emoji:"\u{1F64F}",aliases:["thanks","thankmember"],description:"\u{1F64F} Thank a member publicly",usage:"thankyou @user [reason]",cooldown:4,async run({resolveTarget:t,meJid:n,rest:o,num:a,reply:r,prefix:s}){const e=t({allowNumber:!1});if(!e)return r(`\u274C Mention or reply to who you want to thank \u{1F64F}

Example: ${s}thankyou @user for the help`);const u=n?`

\u{1F48C} From @${a(n)}`:"";return r(`\u{1F64F} *THANK YOU*

@${a(e.jid)} \u{1F496}${o?`

\u2728 ${o}`:""}

You are appreciated!${u}`,[e.jid,n].filter(Boolean))}});
