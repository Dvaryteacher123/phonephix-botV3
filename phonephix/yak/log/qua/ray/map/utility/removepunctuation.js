"use strict";module.exports={name:"removepunctuation",category:"utility",aliases:["nopunct"],description:"Strip punctuation marks out of a text",usage:".removepunctuation <text>",ownerOnly:!1,cooldown:5,async execute(t){const e=r=>t.sock.sendMessage(t.from,{text:String(r)},{quoted:t.msg}),n=String(t.args?.join(" ")||"").trim();if(!n)return e(`\u274C Usage: ${t.prefix||"."}removepunctuation <text>`);const o=n.replace(/[.,/#!$%^&*;:{}=\-_`~()"'?]/g,"");return e(`\u{1F9F9} *CLEANED TEXT*

${o}`)}};
