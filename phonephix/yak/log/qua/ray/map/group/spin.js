"use strict";const i=require("../../../../../../../utils/groupKit");module.exports=i({name:"spin",emoji:"\u{1F37E}",aliases:["spinbottle","bottle"],description:"\u{1F37E} Spin the bottle and pick two random members",cooldown:5,async run({pool:e,pick:n,num:o,reply:r}){if(e.length<2)return r("\u274C Not enough members to spin the bottle \u{1F605}");const s=n(e);let t=n(e);for(;t===s;)t=n(e);return r(`\u{1F37E} *SPIN THE BOTTLE*

The bottle spins... \u{1F300}\u{1F300}\u{1F300}

@${o(s)} \u{1F633} \u27A1\uFE0F \u{1F618} @${o(t)}

_Just for fun!_ \u{1F389}`,[s,t])}});
