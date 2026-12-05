"use strict";module.exports={name:"removespaces",category:"utility",aliases:["nospace"],description:"Remove all whitespace from a text",usage:".removespaces <text>",ownerOnly:!1,cooldown:5,async execute(e){const s=r=>e.sock.sendMessage(e.from,{text:String(r)},{quoted:e.msg}),t=String(e.args?.join(" ")||"").trim();return s(t?`\u{1F9F9} *NO SPACES*

${t.replace(/\s+/g,"")}`:`\u274C Usage: ${e.prefix||"."}removespaces <text>`)}};
