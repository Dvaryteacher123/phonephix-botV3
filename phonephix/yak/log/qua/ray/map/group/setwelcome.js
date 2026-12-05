"use strict";const u=require("../../../../../../../utils/groupKit");module.exports=u({name:"setwelcome",emoji:"\u{1F4AC}",aliases:["setwelcometext"],description:"\u{1F4AC} Set a custom welcome message (use {user} {group} {count})",usage:"setwelcome <text>  |  setwelcome reset",admin:!0,cooldown:4,async run({store:m,raw:t,reply:o,prefix:e}){const{gs:n,save:s}=await m();return t?t.toLowerCase()==="reset"?(delete n.welcomeText,await s(),o("\u267B\uFE0F Back to the default message \u2705")):(n.welcomeText=t.slice(0,1e3),await s(),o(`\u{1F4AC} Saved \u2705

Remember to enable it with *${e}welcome on* \u{1F7E2}`)):o(`\u{1F4AC} *SETWELCOME*

Write your message. You can use:
\u2022 {user} \u2014 mentions the member
\u2022 {group} \u2014 group name
\u2022 {count} \u2014 member count

Example:
${e}setwelcome Hello {user}, welcome to {group}! \u{1F389}

Reset to default: ${e}setwelcome reset
Turn on/off: ${e}welcome on|off`)}});
