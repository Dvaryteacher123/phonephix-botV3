"use strict";const s=require("../../../../../../../database/models/Setting");module.exports={name:"antilink",aliases:["nolink","antilinks"],category:"group",description:"Enable or disable automatic link deletion in groups",usage:".antilink on/off/status",ownerOnly:!1,cooldown:3,async execute(n){const e=async a=>{try{return await n.sock.sendMessage(n.from,{text:String(a)},{quoted:n.msg})}catch(i){console.error("[ANTILINK] Reply error:",i)}};if(!n.isGroup)return e(`\u274C *GROUP ONLY*

This command can only be used inside a WhatsApp group.`);const r=String(n.args?.[0]||"").toLowerCase().trim();let t;try{t=await s.getOrCreate(n.sessionId,n.userId)}catch(a){return console.error("[ANTILINK] Setting load error:",a),e("\u274C Failed to load bot settings.")}t.metadata||(t.metadata={}),t.metadata.groups||(t.metadata.groups={}),t.metadata.groups[n.from]||(t.metadata.groups[n.from]={});const o=t.metadata.groups[n.from];if(r==="status"){const a=o.antilink===!0?"\u{1F7E2} ON":"\u{1F534} OFF";return e(`\u{1F517} *ANTILINK STATUS*

Group: ${n.from}
Status: ${a}

Delete links automatically: ${o.antilink===!0?"YES":"NO"}`)}if(r!=="on"&&r!=="off")return e(`\u{1F517} *ANTILINK*

Usage:
\u2022 .antilink on
\u2022 .antilink off
\u2022 .antilink status

Example:
.antilink on

\u26A0\uFE0F Bot must be a group admin to delete links.`);o.antilink=r==="on",t.markModified("metadata");try{await t.save()}catch(a){return console.error("[ANTILINK] Save error:",a),e("\u274C Failed to save AntiLink settings.")}return e(r==="on"?`\u{1F517} *ANTILINK ENABLED* \u2705

Links sent in this group will be automatically removed.

\u26A0\uFE0F Make sure the bot's WhatsApp account is a *Group Admin*.`:`\u{1F517} *ANTILINK DISABLED* \u274C

Links will no longer be automatically removed.`)}};
