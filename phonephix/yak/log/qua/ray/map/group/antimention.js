"use strict";const a=require("../../../../../../../database/models/Setting");module.exports={name:"antimention",category:"group",aliases:["anti-mention","nomention"],description:"Delete messages when non-admin members mention group admins",usage:".antimention on/off",ownerOnly:!1,cooldown:5,async execute(n){if(String(n.args?.[0]||"").toLowerCase()==="status")return require("./antistatus").execute({...n,args:(n.args||[]).slice(1)});const o=async e=>{await n.sock.sendMessage(n.from,{text:String(e)},{quoted:n.msg})};try{if(!n.isGroup)return o("\u274C This command can only be used in groups.");const e=String(n.args?.[0]||"").toLowerCase().trim();if(!["on","off"].includes(e))return o(`\u{1F6E1}\uFE0F *ANTI-MENTION SETTINGS*

Enable:
\`.antimention on\`

Disable:
\`.antimention off\``);const t=await a.getOrCreate(n.sessionId,n.userId);return t.metadata||(t.metadata={}),t.metadata.groups||(t.metadata.groups={}),t.metadata.groups[n.from]||(t.metadata.groups[n.from]={}),t.metadata.groups[n.from].antimention=e==="on",await t.save(),o(e==="on"?`\u{1F6E1}\uFE0F *ANTI-MENTION ENABLED*

\u2705 Anti-mention protection is now ON.

Messages from non-admin members mentioning group admins will be deleted.`:`\u{1F6E1}\uFE0F *ANTI-MENTION DISABLED*

\u2705 Anti-mention protection is now OFF.

Members can mention admins normally.`)}catch(e){return console.error("[ANTIMENTION ERROR]",e),o(`\u274C Failed to update anti-mention settings.

${e?.message||e}`)}}};
