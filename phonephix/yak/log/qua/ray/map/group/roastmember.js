"use strict";const i=require("../../../../../../../utils/groupKit"),d=['has been "typing..." for 3 hours and sent nothing \u{1F634}',"replies to messages from last week like breaking news \u{1F4F0}","has the confidence of a person who never checks their battery \u{1F50B}","reads every message and answers none of them \u{1F440}",'still says "I am on my way" while lying in bed \u{1F6CF}\uFE0F','sends "Hi" and disappears for 3 days \u{1F44B}',"has more unread chats than a post office \u{1F4EC}",'is always "almost there" \u{1F697}'];module.exports=i({name:"roastmember",emoji:"\u{1F525}",aliases:["roastgc","burn"],description:"\u{1F525} Friendly roast of a member (all in good fun)",usage:"roastmember [@user]",cooldown:4,async run({resolveTarget:a,pool:r,pick:s,num:t,reply:n}){const o=a({allowNumber:!1}),e=o?o.jid:s(r);return e?n(`\u{1F525} *FRIENDLY ROAST*

@${t(e)} ${s(d)}

_Love you though!_ \u2764\uFE0F\u{1F602}`,[e]):n("\u274C Nobody to roast \u{1F605}")}});
