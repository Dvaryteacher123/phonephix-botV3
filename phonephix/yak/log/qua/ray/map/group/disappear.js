"use strict";const d=require("../../../../../../../utils/groupKit"),r={off:0,"24h":86400,"7d":604800,"90d":7776e3};module.exports=d({name:"disappear",aliases:["ephemeral","disappearing"],description:"\u23F3 Turn disappearing messages on/off (off, 24h, 7d, 90d)",usage:"disappear off|24h|7d|90d",admin:!0,botAdmin:!0,async run({sock:n,from:i,args:p,reply:s,prefix:e}){const a=String(p[0]||"").toLowerCase();return a in r?(await n.groupToggleEphemeral(i,r[a]),s(a==="off"?"\u2705 Disappearing messages *turned off*.":`\u2705 Messages will now disappear after *${a}*.`)):s(`\u23F3 *DISAPPEARING MESSAGES*

${e}disappear off
${e}disappear 24h
${e}disappear 7d
${e}disappear 90d`)}});
