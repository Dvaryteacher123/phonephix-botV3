"use strict";const a=require("../../../../../../../config/config"),g=require("../../../../../../../utils/logger"),u=require("../../../../../../../database/models/Ban");module.exports={name:"unban",category:"owner",aliases:["unblockuser","removeban"],description:"Unban a user",usage:"unban @user (or reply)",ownerOnly:!0,cooldown:5,async run(e,{reply:i,replyError:o}){try{let n=e.msg.message?.extendedTextMessage?.contextInfo?.participant||null;if(!n&&e.msg.message?.extendedTextMessage?.contextInfo?.mentionedJid?.length&&(n=e.msg.message.extendedTextMessage.contextInfo.mentionedJid[0]),!n&&e.args[0]){const s=String(e.args[0]).replace(/[^\d]/g,"");s&&(n=`${s}@s.whatsapp.net`)}if(!n){let s=`\u256D\u2501\u2501\u2501\u3014 *${a.bot.name.toUpperCase()}* \u3015\u2501\u2501\u2501
`;return s+=`\u2503 \u2705 *UNBAN USER*
`,s+=`\u2503
`,s+=`\u2503 Usage : ${e.prefix}unban @user
`,s+=`\u2503       : ${e.prefix}unban 2557xxxxxxxx
`,s+=`\u2570\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501

`,s+=`_${a.bot.footer}_`,i(e,s)}const r=n.split("@")[0].split(":")[0];if(!await u.unban(e.sessionId,n,"ban"))return o(e,`@${r} is not banned.`);let t=`\u256D\u2501\u2501\u2501\u3014 *${a.bot.name.toUpperCase()}* \u3015\u2501\u2501\u2501
`;t+=`\u2503 \u2705 *USER UNBANNED*
`,t+=`\u2503
`,t+=`\u2503 \u{1F464} User : @${r}
`,t+=`\u2570\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501

`,t+=`_${a.bot.footer}_`,await e.sock.sendMessage(e.from,{text:t,mentions:[n]},{quoted:e.msg})}catch(n){return g.error(`[unban] ${n.message}`),o(e,`Unban failed: ${n.message}`)}}};
