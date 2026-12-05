"use strict";const t=require("../../../../../../../config/config"),l=require("../../../../../../../utils/logger"),g=require("../../../../../../../database/models/Ban");module.exports={name:"unblock",category:"owner",aliases:["waunblock"],description:"Unblock a WhatsApp user",usage:"unblock @user (or reply)",ownerOnly:!0,cooldown:5,async run(e,{reply:r,replyError:a}){try{let n=e.msg.message?.extendedTextMessage?.contextInfo?.participant||null;if(!n&&e.msg.message?.extendedTextMessage?.contextInfo?.mentionedJid?.length&&(n=e.msg.message.extendedTextMessage.contextInfo.mentionedJid[0]),!n&&e.args[0]){const s=String(e.args[0]).replace(/[^\d]/g,"");s&&(n=`${s}@s.whatsapp.net`)}if(!n){let s=`\u256D\u2501\u2501\u2501\u3014 *${t.bot.name.toUpperCase()}* \u3015\u2501\u2501\u2501
`;return s+=`\u2503 \u{1F513} *UNBLOCK USER*
`,s+=`\u2503
`,s+=`\u2503 Usage : ${e.prefix}unblock @user
`,s+=`\u2503       : ${e.prefix}unblock 2557xxxxxxxx
`,s+=`\u2570\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501

`,s+=`_${t.bot.footer}_`,r(e,s)}const i=n.split("@")[0].split(":")[0];await e.sock.updateBlockStatus(n,"unblock");try{await g.unban(e.sessionId,n,"block")}catch{}let o=`\u256D\u2501\u2501\u2501\u3014 *${t.bot.name.toUpperCase()}* \u3015\u2501\u2501\u2501
`;o+=`\u2503 \u{1F513} *USER UNBLOCKED*
`,o+=`\u2503
`,o+=`\u2503 \u{1F464} User : @${i}
`,o+=`\u2570\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501

`,o+=`_${t.bot.footer}_`,await e.sock.sendMessage(e.from,{text:o,mentions:[n]},{quoted:e.msg})}catch(n){return l.error(`[unblock] ${n.message}`),a(e,`Unblock failed: ${n.message}`)}}};
