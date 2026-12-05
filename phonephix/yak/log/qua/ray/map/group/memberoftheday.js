"use strict";const i=require("../../../../../../../utils/groupKit");module.exports=i({name:"memberoftheday",emoji:"\u{1F3C5}",aliases:["motd","mod","starofday"],description:"\u{1F3C5} Today's star member (same person all day)",cooldown:5,async run({pool:o,from:r,num:a,reply:t}){if(!o.length)return t("\u274C No members found \u{1F605}");const n=[...o].sort(),d=new Date().toISOString().slice(0,10)+r;let e=0;for(const c of d)e=e*31+c.charCodeAt(0)>>>0;const s=n[e%n.length];return t(`\u{1F3C5} *MEMBER OF THE DAY*

\u{1F389} Congratulations @${a(s)}! \u{1F389}

You are today's star! \u2B50\u{1F451}`,[s])}});
