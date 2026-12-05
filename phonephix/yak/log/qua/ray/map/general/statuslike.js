"use strict";const f=require("../../../../../../../database/models/Setting");module.exports={name:"statuslike",aliases:["autolike","likestatus","autostatuslike","statusall"],category:"general",description:"Automatically view and like your contacts' WhatsApp Status",usage:".statuslike on/off/status   |   .statusall on/off",ownerOnly:!1,cooldown:3,async execute(a){const n=a.prefix||".",s=e=>a.sock.sendMessage(a.from,{text:String(e)},{quoted:a.msg}),i=String(a.command||"").toLowerCase()==="statusall",u=String(a.args?.[0]||"").toLowerCase().trim();let t;try{t=await f.getOrCreate(a.sessionId,a.userId)}catch{return s("\u274C Failed to load bot settings.")}const r=t?.metadata?.autoStatus===!0,d=t?.metadata?.autoStatusLike===!0,l=e=>e?"\u{1F7E2} ON":"\u{1F534} OFF";if(u!=="on"&&u!=="off")return s(`\u{1F49A} *AUTO STATUS*

\u{1F441}\uFE0F View status: ${l(r)}
\u{1F49A} Like status: ${l(d)}

Use:
\u2022 ${n}statuslike on / off
\u2022 ${n}status on / off  (view only)
\u2022 ${n}statusall on / off  (view + like)`);const o=u==="on";try{t.metadata||(t.metadata={}),t.metadata.autoStatusLike=o,(o||i)&&(t.metadata.autoStatus=o?!0:i?!1:t.metadata.autoStatus),t.markModified("metadata"),await t.save()}catch{return s("\u274C Failed to save the setting.")}return s(o?`\u{1F49A} *AUTO STATUS LIKE ENABLED* \u2705

I will view and like your contacts' statuses automatically.`:"\u{1F49A} *AUTO STATUS LIKE DISABLED* \u274C"+(i?`
\u{1F441}\uFE0F Auto view is OFF too.`:""))}};
