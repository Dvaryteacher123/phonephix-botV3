"use strict";const a=require("../../../../../../../utils/groupKit");module.exports=a({name:"lockdown",emoji:"\u{1F6A8}",aliases:["emergency","panic"],description:"\u{1F6A8} Emergency mode: only admins can chat AND edit group info",admin:!0,botAdmin:!0,cooldown:10,async run({sock:n,from:e,reply:o,prefix:t}){return await n.groupSettingUpdate(e,"announcement"),await n.groupSettingUpdate(e,"locked"),o(`\u{1F6A8} *LOCKDOWN ACTIVATED* \u{1F512}

\u{1F4AC} Only admins can send messages.
\u270F\uFE0F Only admins can edit group info.

Use *${t}liftlockdown* to go back to normal.`)}});
