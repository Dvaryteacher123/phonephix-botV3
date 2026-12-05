"use strict";const d=require("../../../../../../../utils/groupKit");module.exports=d({name:"wishbday",emoji:"\u{1F382}",aliases:["happybirthday","hbd"],description:"\u{1F382} Send a birthday wish to a member",usage:"wishbday @user [message]",cooldown:5,async run({resolveTarget:t,meJid:e,rest:n,pick:o,num:r,reply:s,prefix:i}){const a=t({allowNumber:!1});if(!a)return s(`\u274C Mention or reply to the birthday star \u{1F382}

Example: ${i}wishbday @user`);const h=n||o(["May your day be filled with joy, laughter and cake! \u{1F370}","Wishing you health, happiness and success this year! \u{1F31F}","Another year older, another year better! \u{1F973}","May all your dreams come true this year! \u{1F308}"]),y=e?`

With love from @${r(e)} \u{1F48C}`:"";return s(`\u{1F382}\u{1F389} *HAPPY BIRTHDAY* \u{1F389}\u{1F382}

@${r(a.jid)} \u{1F388}

${h}${y}`,[a.jid,e].filter(Boolean))}});
