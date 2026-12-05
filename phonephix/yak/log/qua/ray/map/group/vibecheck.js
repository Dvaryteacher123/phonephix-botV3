"use strict";const u=require("../../../../../../../utils/groupKit");module.exports=u({name:"vibecheck",emoji:"\u2728",aliases:["vibe","vibes"],description:"\u2728 Check someone's vibe level",usage:"vibecheck [@user]",cooldown:4,async run({resolveTarget:s,meJid:r,pick:d,num:a,reply:t}){const n=s({allowNumber:!1}),o=n?n.jid:r;if(!o)return t("\u274C Could not find that member \u{1F605}");const e=Math.floor(Math.random()*101),c=e>=85?"Immaculate vibes! \u{1F60E}\u{1F525}":e>=60?"Good vibes only \u270C\uFE0F":e>=35?"Mid... but we love you \u{1F605}":"Needs a coffee \u2615\u{1F634}",i="\u{1F7E9}".repeat(Math.round(e/10))+"\u2B1C".repeat(10-Math.round(e/10));return t(`\u2728 *VIBE CHECK*

@${a(o)}
${i}
*${e}%* \u2014 ${c}`,[o])}});
