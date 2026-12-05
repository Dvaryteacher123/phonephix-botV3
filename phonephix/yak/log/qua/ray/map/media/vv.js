"use strict";const{downloadMediaMessage:u}=require("../../../../../../../bot/baileys").get();module.exports={name:"vv",aliases:["viewonce","reveal"],category:"media",description:"Download and resend normal replied media",usage:".vv",ownerOnly:!1,groupOnly:!1,privateOnly:!1,adminOnly:!1,botAdminOnly:!1,cooldown:0,async run(m){const{sock:s,msg:a,from:t}=m;try{const n=a.message?.extendedTextMessage?.contextInfo,e=n?.quotedMessage;if(!e)return await s.sendMessage(t,{text:`\u274C *Reply to a normal image, video, or audio.*

Example:
\u21A9\uFE0F Reply to media \u2192 \`.vv\``},{quoted:a});if(e?.viewOnceMessage||e?.viewOnceMessageV2||e?.viewOnceMessageV2Extension||e?.message?.viewOnceMessage||e?.message?.viewOnceMessageV2)return await s.sendMessage(t,{text:`\u{1F512} *View Once detected.*

This command does not bypass View Once privacy protection.`},{quoted:a});const r=e?.imageMessage,c=e?.videoMessage,i=e?.audioMessage,d=e?.documentMessage;if(!r&&!c&&!i&&!d)return await s.sendMessage(t,{text:`\u274C *Unsupported message.*

Reply to a normal image, video, audio, or document.`},{quoted:a});const g={key:{remoteJid:t,id:n?.stanzaId,participant:n?.participant},message:e},o=await u(g,"buffer",{},{logger:console});if(!o||!o.length)throw new Error("Media download returned empty data.");if(r)return await s.sendMessage(t,{image:o,caption:r.caption||""},{quoted:a});if(c)return await s.sendMessage(t,{video:o,caption:c.caption||""},{quoted:a});if(i)return await s.sendMessage(t,{audio:o,mimetype:i.mimetype||"audio/mpeg",ptt:!!i.ptt},{quoted:a});if(d)return await s.sendMessage(t,{document:o,mimetype:d.mimetype||"application/octet-stream",fileName:d.fileName||"document"},{quoted:a})}catch(n){console.error("[VV ERROR]",n),await s.sendMessage(t,{text:`\u274C *Failed to process the media.*

${n?.message||"Unknown error"}`},{quoted:a})}}};
