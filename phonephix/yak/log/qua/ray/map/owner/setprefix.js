"use strict";const i=require("../../../../../../../config/config"),p=require("../../../../../../../utils/logger"),u=require("../../../../../../../database/models/Setting");module.exports={name:"setprefix",category:"owner",aliases:["prefix","changeprefix"],description:"Change the command prefix",usage:"setprefix <new prefix>",ownerOnly:!0,cooldown:5,async run(e,{reply:a,replyError:s}){try{const n=e.args[0];if(!n){let t=`\u256D\u2501\u2501\u2501\u3014 *${i.bot.name.toUpperCase()}* \u3015\u2501\u2501\u2501
`;return t+=`\u2503 \u2699\uFE0F *SET PREFIX*
`,t+=`\u2503
`,t+=`\u2503 Current : ${e.prefix}
`,t+=`\u2503 Usage   : ${e.prefix}setprefix <new>
`,t+=`\u2503 Ex      : ${e.prefix}setprefix !
`,t+=`\u2503         : ${e.prefix}setprefix /
`,t+=`\u2570\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501

`,t+=`_${i.bot.footer}_`,a(e,t)}if(n.length>3)return s(e,"Prefix must be 1-3 characters long.");if(/\s/.test(n))return s(e,"Prefix cannot contain spaces.");const o=await u.getOrCreate(e.sessionId,e.userId),f=o.prefix||i.bot.defaultPrefix;o.prefix=n,await o.save();let r=`\u256D\u2501\u2501\u2501\u3014 *${i.bot.name.toUpperCase()}* \u3015\u2501\u2501\u2501
`;return r+=`\u2503 \u2699\uFE0F *PREFIX UPDATED*
`,r+=`\u2503
`,r+=`\u2503 \u{1F4E4} Old : ${f}
`,r+=`\u2503 \u{1F4E5} New : ${n}
`,r+=`\u2503
`,r+=`\u2503 \u{1F4A1} Try : ${n}menu
`,r+=`\u2570\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501

`,r+=`_${i.bot.footer}_`,a(e,r)}catch(n){return p.error(`[setprefix] ${n.message}`),s(e,`Set prefix failed: ${n.message}`)}}};
