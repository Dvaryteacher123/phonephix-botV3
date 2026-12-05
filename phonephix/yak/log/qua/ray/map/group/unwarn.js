"use strict";const m=require("../../../../../../../utils/groupKit");module.exports=m({name:"unwarn",aliases:["delwarn","removewarn"],description:"\u2705 Remove one warning from a member",usage:"unwarn @user",admin:!0,async run({resolveTarget:s,store:o,reply:a,num:t,prefix:i}){const e=s({allowNumber:!1});if(!e)return a(`\u274C Mention or reply to a member.

Example: ${i}unwarn @user`);const{gs:n,save:u}=await o(),r=Number(n.warns&&n.warns[e.phone])||0;return r?(r<=1?delete n.warns[e.phone]:n.warns[e.phone]=r-1,await u(),a(`\u2705 Warning removed for @${t(e.jid)}.
Now: *${Math.max(r-1,0)}*`,[e.jid])):a("\u2705 That member has no warnings.")}});
