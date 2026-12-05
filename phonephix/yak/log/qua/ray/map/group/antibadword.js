"use strict";const i=require("../../../../../../../utils/groupKit");module.exports=i({name:"antibadword",aliases:["antibad","badwordfilter"],description:"\u{1F6AB} Delete messages that contain banned words",usage:"antibadword on/off",emoji:"\u{1F6AB}",admin:!0,meta:!0,async run({args:e,reply:o,store:r,prefix:n,botIsAdmin:s}){const{gs:d,save:w}=await r(),a=String(e[0]||"").toLowerCase();if(a==="on"||a==="off"){if(d.antibadword=a==="on",await w(),a==="off")return o("\u{1F6AB} *ANTIBADWORD* \u{1F534} OFF");const t=(d.badwords||[]).length;return o(`\u{1F6AB} *ANTIBADWORD* \u{1F7E2} ON

`+(t?`Banned words: ${t}
`:`No words yet. Add some: ${n}addbadword word1 word2
`)+(s?"":`
\u26A0\uFE0F Make me a group *admin* so I can delete the messages.`))}return o(`\u{1F6AB} *ANTIBADWORD*

Status: ${d.antibadword?"\u{1F7E2} ON":"\u{1F534} OFF"}
Words: ${(d.badwords||[]).length}

\u2022 ${n}antibadword on / off
\u2022 ${n}addbadword <words>
\u2022 ${n}delbadword <word>
\u2022 ${n}badwords`)}});
