"use strict";const g=require("../../../../../../../database/models/Setting"),p=["\u2764\uFE0F","\u{1F525}","\u{1F602}","\u{1F60D}","\u{1F44D}","\u{1F4AF}","\u{1F64C}","\u{1F60E}","\u{1F49A}","\u{1F44F}"];module.exports={name:"autoreact",aliases:["areact","reactall"],category:"general",description:"Bot reacts with an emoji to every message",usage:".autoreact on/off/status/all/groups/private/emoji/reset",emoji:"\u{1F60D}",ownerOnly:!0,cooldown:3,async execute(a){const s=a.prefix||".",o=r=>a.sock.sendMessage(a.from,{text:String(r)},{quoted:a.msg});let i;try{i=await g.getOrCreate(a.sessionId,a.userId)}catch{return o("\u274C Failed to load bot settings.")}i.metadata||(i.metadata={});const e=i.metadata,u=e.autoreact===!0,c=e.autoreactScope||"all",l=Array.isArray(e.autoreactEmojis)&&e.autoreactEmojis.length?e.autoreactEmojis:p,t=String(a.args?.[0]||"").toLowerCase().trim(),m=()=>`\u{1F60D} *AUTOREACT*

Status: ${u?"\u{1F7E2} ON":"\u{1F534} OFF"}
Where: ${c==="all"?"groups + private":c}
Emojis: ${l.join(" ")}`,n=async()=>{i.metadata=e,await i.save();try{require("../../../../../../../bot/messages").invalidateSettingsCache(a.sessionId)}catch{}};try{if(!t||t==="status")return o(m()+`

Use:
\u2022 ${s}autoreact on / off
\u2022 ${s}autoreact all / groups / private
\u2022 ${s}autoreact emoji \u2764\uFE0F \u{1F525} \u{1F602}
\u2022 ${s}autoreact reset`);if(t==="on"||t==="off")return e.autoreact=t==="on",await n(),o(t==="on"?`\u{1F60D} *AUTOREACT ENABLED* \u2705

I will react to every message.`:"\u{1F60D} *AUTOREACT DISABLED* \u274C");if(t==="all"||t==="groups"||t==="private")return e.autoreactScope=t,await n(),o(`\u{1F60D} Autoreact will work in: *${t==="all"?"groups + private":t}*`);if(t==="reset")return delete e.autoreactEmojis,e.autoreactScope="all",await n(),o("\u{1F60D} Autoreact reset to default emojis and scope.");if(t==="emoji"||t==="emojis"){const r=(a.args||[]).slice(1).join(" ").match(new RegExp("\\p{Extended_Pictographic}(?:\uFE0F|\u200D\\p{Extended_Pictographic})*","gu"))||[];return r.length?(e.autoreactEmojis=[...new Set(r)].slice(0,12),await n(),o(`\u{1F60D} Autoreact emojis: ${e.autoreactEmojis.join(" ")}`)):o(`\u274C Usage: ${s}autoreact emoji \u2764\uFE0F \u{1F525} \u{1F602}`)}return o(`\u274C Unknown option. Send ${s}autoreact to see the options.`)}catch{return o("\u274C Failed to save autoreact setting.")}}};
