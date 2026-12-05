"use strict";const u=require("../database/models/Setting");module.exports=function(t){return{name:t.name,category:t.category||"owner",aliases:t.aliases||[],description:t.description||"",usage:`.${t.name} on/off/status`,emoji:t.emoji||"\u2699\uFE0F",ownerOnly:!0,cooldown:2,async execute(e){const r=e.prefix||".",o=s=>e.sock.sendMessage(e.from,{text:String(s)},{quoted:e.msg});let n;try{n=await u.getOrCreate(e.sessionId,e.userId)}catch{return o("\u274C Failed to load bot settings.")}n.metadata||(n.metadata={});const i=n.metadata,a=String(e.args?.[0]||"").toLowerCase().trim(),m=i[t.key]===!0;if(a==="on"||a==="off"){i[t.key]=a==="on",n.metadata=i,typeof n.markModified=="function"&&n.markModified("metadata"),await n.save();try{require("../bot/messages").invalidateSettingsCache(e.sessionId)}catch{}return o(`${t.emoji||"\u2699\uFE0F"} *${t.title}* ${a==="on"?"\u{1F7E2} ON":"\u{1F534} OFF"}

`+(a==="on"?t.onText:t.offText||"Disabled."))}return o(`${t.emoji||"\u2699\uFE0F"} *${t.title}*

Status: ${m?"\u{1F7E2} ON":"\u{1F534} OFF"}

${t.onText}

\u2022 ${r}${t.name} on
\u2022 ${r}${t.name} off`)}}};
