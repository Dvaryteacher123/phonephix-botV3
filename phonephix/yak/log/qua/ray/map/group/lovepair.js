"use strict";const d=require("../../../../../../../utils/groupKit");module.exports=d({name:"lovepair",emoji:"\u{1F49E}",aliases:["pairlove","lovematch"],description:"\u{1F49E} Love compatibility between two members (just for fun)",usage:"lovepair @user1 @user2",cooldown:4,async run({mentioned:o,meJid:u,pool:n,pick:i,num:s,reply:a}){let e,t;if(o.length>=2)e=o[0],t=o[1];else if(o.length===1)e=u,t=o[0];else{if(n.length<2)return a("\u274C Not enough members \u{1F494}");e=i(n);do t=i(n);while(t===e)}if(!e||!t)return a("\u274C Could not find both people \u{1F494}");const c=[s(e),s(t)].sort().join("-");let r=7;for(const b of c)r=(r*31+b.charCodeAt(0))%101;const l=Math.round(r/10),f="\u2764\uFE0F".repeat(l)+"\u{1F5A4}".repeat(10-l),h=r>=85?"Soulmates! \u{1F48D}":r>=65?"A great match! \u{1F60D}":r>=45?"There is a spark \u2728":r>=25?"Just friends \u{1F91D}":"Not meant to be \u{1F494}";return a(`\u{1F49E} *LOVE METER*

@${s(e)} \u2764\uFE0F @${s(t)}

${f}
*${r}%* \u2014 ${h}

_Just for fun!_ \u{1F604}`,[e,t])}});
