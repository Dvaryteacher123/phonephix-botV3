"use strict";const a=require("../../../../../../../utils/groupKit");module.exports=a({name:"setgoodbye",emoji:"\u{1F44B}",aliases:["setgoodbyetext"],description:"\u{1F44B} Set a custom goodbye message (use {user} {group} {count})",usage:"setgoodbye <text>  |  setgoodbye reset",admin:!0,cooldown:4,async run({store:u,raw:o,reply:t,prefix:e}){const{gs:n,save:s}=await u();return o?o.toLowerCase()==="reset"?(delete n.goodbyeText,await s(),t("\u267B\uFE0F Back to the default message \u2705")):(n.goodbyeText=o.slice(0,1e3),await s(),t(`\u{1F44B} Saved \u2705

Remember to enable it with *${e}goodbye on* \u{1F7E2}`)):t(`\u{1F44B} *SETGOODBYE*

Write your message. You can use:
\u2022 {user} \u2014 mentions the member
\u2022 {group} \u2014 group name
\u2022 {count} \u2014 member count

Example:
${e}setgoodbye Hello {user}, welcome to {group}! \u{1F389}

Reset to default: ${e}setgoodbye reset
Turn on/off: ${e}goodbye on|off`)}});
