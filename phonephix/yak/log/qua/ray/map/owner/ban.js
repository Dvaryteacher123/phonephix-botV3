"use strict";const o=require("../../../../../../../config/config"),u=require("../../../../../../../utils/logger"),d=require("../../../../../../../database/models/Ban");module.exports={name:"ban",category:"owner",aliases:["blockuser","banuser"],description:"Ban a user from using the bot",usage:"ban @user [reason] (or reply)",ownerOnly:!0,cooldown:5,async run(e,{reply:g,replyError:t}){try{let n=e.msg.message?.extendedTextMessage?.contextInfo?.participant||null;if(!n&&e.msg.message?.extendedTextMessage?.contextInfo?.mentionedJid?.length&&(n=e.msg.message.extendedTextMessage.contextInfo.mentionedJid[0]),!n&&e.args[0]){const s=String(e.args[0]).replace(/[^\d]/g,"");s&&(n=`${s}@s.whatsapp.net`)}if(!n){let s=`\u256D\u2501\u2501\u2501\u3014 *${o.bot.name.toUpperCase()}* \u3015\u2501\u2501\u2501
`;return s+=`\u2503 \u{1F6AB} *BAN USER*
`,s+=`\u2503
`,s+=`\u2503 Usage : ${e.prefix}ban @user [reason]
`,s+=`\u2503       : ${e.prefix}ban 2557xxxxxxxx [reason]
`,s+=`\u2570\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501

`,s+=`_${o.bot.footer}_`,g(e,s)}const r=n.split("@")[0].split(":")[0],i=e.args.slice(1).join(" ").trim()||"No reason provided";if(await d.isBanned(e.sessionId,n,"ban"))return t(e,`@${r} is already banned.`);await d.ban({sessionId:e.sessionId,userId:e.userId,jid:n,phoneNumber:r,reason:i,bannedBy:e.senderJid,type:"ban"});let a=`\u256D\u2501\u2501\u2501\u3014 *${o.bot.name.toUpperCase()}* \u3015\u2501\u2501\u2501
`;a+=`\u2503 \u{1F6AB} *USER BANNED*
`,a+=`\u2503
`,a+=`\u2503 \u{1F464} User   : @${r}
`,a+=`\u2503 \u{1F4DD} Reason : ${i.slice(0,80)}
`,a+=`\u2570\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501

`,a+=`_${o.bot.footer}_`,await e.sock.sendMessage(e.from,{text:a,mentions:[n]},{quoted:e.msg})}catch(n){return u.error(`[ban] ${n.message}`),t(e,`Ban failed: ${n.message}`)}}};
