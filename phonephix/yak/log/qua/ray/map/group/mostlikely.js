"use strict";const m=require("../../../../../../../utils/groupKit");module.exports=m({name:"mostlikely",emoji:"\u{1F914}",aliases:["wholikely","whowill"],description:"\u{1F914} Who is most likely to...? The bot picks a member",usage:"mostlikely <something>",cooldown:4,async run({pool:o,pick:s,num:t,raw:n,reply:e,prefix:l}){if(!n)return e(`\u274C Finish the sentence \u{1F914}

Example: ${l}mostlikely become a millionaire`);const i=s(o);return i?e(`\u{1F914} *MOST LIKELY TO...*

_${n.slice(0,200)}_

\u{1F449} @${t(i)} \u{1F602}\u{1F389}`,[i]):e("\u274C No members found \u{1F605}")}});
