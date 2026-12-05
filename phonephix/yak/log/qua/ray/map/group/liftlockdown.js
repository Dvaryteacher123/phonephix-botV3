"use strict";const a=require("../../../../../../../utils/groupKit");module.exports=a({name:"liftlockdown",emoji:"\u2705",aliases:["endlockdown","unlockdown"],description:"\u2705 End lockdown: everyone can chat and edit group info again",admin:!0,botAdmin:!0,cooldown:10,async run({sock:n,from:e,reply:o}){return await n.groupSettingUpdate(e,"not_announcement"),await n.groupSettingUpdate(e,"unlocked"),o(`\u2705 *LOCKDOWN LIFTED* \u{1F513}

\u{1F4AC} Everyone can send messages again.
\u270F\uFE0F Everyone can edit group info again.`)}});
