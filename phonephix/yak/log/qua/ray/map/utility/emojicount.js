"use strict";module.exports={name:"emojicount",category:"utility",aliases:[],description:"Count the emojis in a text",usage:".emojicount <text>",emoji:"\u{1F600}",ownerOnly:!1,cooldown:3,async execute(s){const{sock:i,from:c,msg:r,args:u}=s,e=a=>i.sendMessage(c,{text:String(a)},{quoted:r}),n=(u||[]).join(" ").trim();if(!n)return e("\u274C Usage: .emojicount <text>");const o=n.match(new RegExp("\\p{Extended_Pictographic}","gu"))||[],t=[...new Set(o)];return e(`\u{1F600} *EMOJI COUNT*

Total: `+o.length+`
Unique: `+t.length+(t.length?`
`+t.join(" "):""))}};
