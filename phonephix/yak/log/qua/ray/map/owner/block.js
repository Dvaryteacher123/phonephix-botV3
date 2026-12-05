"use strict";const r=require("../../../../../../../config/config"),d=require("../../../../../../../utils/logger"),l=require("../../../../../../../database/models/Ban");module.exports={name:"block",category:"owner",aliases:["wablock"],description:"Block a WhatsApp user",usage:"block @user (or reply)",ownerOnly:!0,cooldown:5,async run(e,{reply:a,replyError:i}){try{let n=e.msg.message?.extendedTextMessage?.contextInfo?.participant||null;if(!n&&e.msg.message?.extendedTextMessage?.contextInfo?.mentionedJid?.length&&(n=e.msg.message.extendedTextMessage.contextInfo.mentionedJid[0]),!n&&e.args[0]){const s=String(e.args[0]).replace(/[^\d]/g,"");s&&(n=`${s}@s.whatsapp.net`)}if(!n){let s=`\u256D\u2501\u2501\u2501\u3014 *${r.bot.name.toUpperCase()}* \u3015\u2501\u2501\u2501
`;return s+=`\u2503 \u{1F6B7} *BLOCK USER*
`,s+=`\u2503
`,s+=`\u2503 Usage : ${e.prefix}block @user
`,s+=`\u2503       : ${e.prefix}block 2557xxxxxxxx
`,s+=`\u2570\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501

`,s+=`_${r.bot.footer}_`,a(e,s)}const t=n.split("@")[0].split(":")[0];await e.sock.updateBlockStatus(n,"block");try{await l.ban({sessionId:e.sessionId,userId:e.userId,jid:n,phoneNumber:t,reason:"Blocked via command",bannedBy:e.senderJid,type:"block"})}catch{}let o=`\u256D\u2501\u2501\u2501\u3014 *${r.bot.name.toUpperCase()}* \u3015\u2501\u2501\u2501
`;o+=`\u2503 \u{1F6B7} *USER BLOCKED*
`,o+=`\u2503
`,o+=`\u2503 \u{1F464} User : @${t}
`,o+=`\u2570\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501

`,o+=`_${r.bot.footer}_`,await e.sock.sendMessage(e.from,{text:o,mentions:[n]},{quoted:e.msg})}catch(n){return d.error(`[block] ${n.message}`),i(e,`Block failed: ${n.message}`)}}};
