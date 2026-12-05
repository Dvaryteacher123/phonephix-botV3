"use strict";const t=require("../../../../../../../config/config"),a=require("../../../../../../../utils/logger");module.exports={name:"restart",category:"owner",aliases:["reconnect","reboot"],description:"Restart the current bot session",usage:"restart",ownerOnly:!0,cooldown:15,async run(s,{reply:n,replyError:o}){try{let e=`\u256D\u2501\u2501\u2501\u3014 *${t.bot.name.toUpperCase()}* \u3015\u2501\u2501\u2501
`;e+=`\u2503 \u{1F504} *RESTARTING*
`,e+=`\u2503
`,e+=`\u2503 \u23F3 Session will reconnect...
`,e+=`\u2503 \u{1F194} ${s.sessionId}
`,e+=`\u2570\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501

`,e+=`_${t.bot.footer}_`,await n(s,e),await new Promise(r=>setTimeout(r,1200)),s.manager&&typeof s.manager.stopSession=="function"&&(await s.manager.stopSession(s.sessionId,{logout:!1}),await new Promise(r=>setTimeout(r,1500)),await s.manager.startSession(s.sessionId))}catch(e){return a.error(`[restart] ${e.message}`),o(s,`Restart failed: ${e.message}`)}}};
