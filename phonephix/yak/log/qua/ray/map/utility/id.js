"use strict";const m=s=>String(s||"").split(":")[0].split("@")[0];module.exports={name:"id",category:"utility",aliases:["jid","chatid"],description:"Show the group / chat ID (works without prefix too)",usage:"id",emoji:"\u{1F194}",cooldown:0,async execute(s){const{sock:c,from:n,msg:i}=s,d=(t,e)=>c.sendMessage(n,e?{text:t,mentions:e}:{text:t},{quoted:i});try{const t=i.message?.extendedTextMessage?.contextInfo||i.message?.imageMessage?.contextInfo||i.message?.videoMessage?.contextInfo||{};let e="";if(s.isGroup){let o="",a=0;try{const r=await c.groupMetadata(n);o=r.subject||"",a=(r.participants||[]).length}catch{}e+=`\u{1F194} *GROUP ID*

${n}
`,o&&(e+=`
\u{1F4DB} Name: ${o}`),a&&(e+=`
\u{1F465} Members: ${a}`)}else String(n).endsWith("@newsletter")?e+=`\u{1F194} *CHANNEL ID*

${n}`:e+=`\u{1F194} *CHAT ID*

${n}

\u{1F4DE} Number: +${m(n)}`;e+=`

\u{1F464} *You:* ${s.senderJid||""}`;const g=Array.isArray(t.mentionedJid)?t.mentionedJid:[],u=t.participant||"",l=[...new Set([u,...g].filter(Boolean))];for(const o of l.slice(0,5))e+=`
\u{1F3AF} *Target:* ${o}`;return await d(e)}catch(t){return d(`\u274C ID lookup failed: ${t.message}`)}}};
