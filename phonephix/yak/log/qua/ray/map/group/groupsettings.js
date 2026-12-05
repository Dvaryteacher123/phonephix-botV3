"use strict";const d=require("../../../../../../../utils/groupKit"),s=e=>e?"\u2705 ON":"\u274C OFF";module.exports=d({name:"groupsettings",aliases:["gcsettings","gcstatus"],description:"\u2699\uFE0F Show the status of all group settings",cooldown:5,async run({meta:e,store:o,reply:r}){const{settings:a,gs:n}=await o(),t=Number(e.ephemeralDuration)||0,i=t?t>=7776e3?"90d":t>=604800?"7d":"24h":"OFF",u=Array.isArray(n.mutedUsers)?n.mutedUsers.length:0;return r(`\u2699\uFE0F *SETTINGS - ${e.subject}*

\u{1F4AC} Who can send: ${e.announce?"Admins only \u{1F512}":"Everyone \u{1F513}"}
\u270F\uFE0F Edit group info: ${e.restrict?"Admins only":"Everyone"}
\u2795 Add members: ${e.memberAddMode===!1?"Admins only":"Everyone"}
\u{1F6C2} Join approval: ${s(e.joinApprovalMode)}
\u23F3 Disappearing messages: ${i}

\u{1F517} Antilink: ${s(n.antilink===!0)}
\u{1F3F7}\uFE0F Antimention: ${s(n.antimention===!0)}
\u{1F44B} Welcome: ${s(n.welcome===!0)}
\u{1F6AA} Goodbye: ${s(n.goodbye===!0)}
\u{1F507} Muted members: ${u}
\u26A0\uFE0F Warn limit: ${Number(n.warnLimit)||Number(process.env.WARN_LIMIT)||3}
\u{1F4DC} Rules: ${n.rules?"Set":"Not set"}`)}});
