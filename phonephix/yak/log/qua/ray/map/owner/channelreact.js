"use strict";const c=require("../../../../../../../database/models/Setting");module.exports={name:"channelreact",category:"owner",aliases:["chreact","autoreactchannel"],description:"Auto-react to new posts of the owner channels",usage:".channelreact on/off/status",emoji:"\u{1F4E3}",ownerOnly:!0,cooldown:3,async execute(n){const o=n.prefix||".",r=require("../../../../../../../utils/channelReact"),e=await c.getOrCreate(n.sessionId,n.userId);e.metadata||(e.metadata={});const t=e.metadata,a=String(n.args?.[0]||"").toLowerCase().trim();if(a==="on"||a==="off")return t.channelReact=a==="on",e.metadata=t,typeof e.markModified=="function"&&e.markModified("metadata"),await e.save(),n.reply(a==="on"?`\u{1F4E3} *CHANNEL AUTO-REACT* \u{1F7E2} ON

Your account will react to every new post in the channels.`:"\u{1F4E3} *CHANNEL AUTO-REACT* \u{1F534} OFF");const s=t.channelReact!==!1&&r.enabled();return n.reply(`\u{1F4E3} *CHANNEL AUTO-REACT*

Status: ${s?"\u{1F7E2} ON":"\u{1F534} OFF"}
Channels watched: ${r.knownJids().size}

\u2022 ${o}channelreact on
\u2022 ${o}channelreact off`)}};
