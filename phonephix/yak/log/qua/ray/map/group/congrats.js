"use strict";const s=require("../../../../../../../utils/groupKit");module.exports=s({name:"congrats",emoji:"\u{1F389}",aliases:["congratulate","welldone"],description:"\u{1F389} Congratulate a member",usage:"congrats @user [reason]",cooldown:4,async run({resolveTarget:r,rest:e,num:a,reply:o,prefix:t}){const n=r({allowNumber:!1});return n?o(`\u{1F389}\u{1F38A} *CONGRATULATIONS* \u{1F38A}\u{1F389}

@${a(n.jid)} \u{1F44F}${e?`

\u{1F3C6} ${e}`:""}

We are so proud of you! \u{1F4AA}\u{1F973}`,[n.jid]):o(`\u274C Mention or reply to who you want to congratulate \u{1F389}

Example: ${t}congrats @user passing exams`)}});
