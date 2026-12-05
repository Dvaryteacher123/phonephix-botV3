"use strict";module.exports={name:"kick",aliases:["remove","delmember"],category:"group",description:"Remove a member from the group",usage:".kick @user",ownerOnly:!1,cooldown:3,async execute(e){const r=async(n,o={})=>e.sock.sendMessage(e.from,{text:String(n),...o},{quoted:e.msg});if(!e.isGroup)return r(`\u274C *GROUP ONLY*

This command can only be used in groups.`);if(!e.sock)return r(`\u274C *BOT ERROR*

Bot connection is not available.`);let t=null;const u=Array.isArray(e.msg?.message?.extendedTextMessage?.contextInfo?.mentionedJid)?e.msg.message.extendedTextMessage.contextInfo.mentionedJid:[];if(u.length>0&&(t=u[0]),!t){const o=e.msg?.message?.extendedTextMessage?.contextInfo?.participant;o&&(t=o)}if(!t&&e.args?.[0]){const n=String(e.args[0]).replace(/[^0-9]/g,"");n.length>=5&&(t=`${n}@s.whatsapp.net`)}if(!t){const n=e.prefix||".";return r(`\u274C *NO MEMBER SELECTED*

Use the command like this:

\u{1F449} *${n}kick @user*

Or reply to a member's message and type:
\u{1F449} *${n}kick*`)}t=String(t).replace(/^whatsapp:/i,"").trim();let d;try{d=await e.sock.groupMetadata(e.from)}catch(n){return console.error("[KICK GROUP METADATA ERROR]",n),r(`\u274C *ERROR*

Failed to fetch group information.`)}const c=d?.participants||[],s=n=>String(n||"").split(":")[0].split("@")[0].replace(/[^\d]/g,""),p=s(t),i=c.find(n=>{const o=String(n?.id||n?.jid||"");return o===t?!0:s(o)===p});if(!i)return r(`\u274C *MEMBER NOT FOUND*

That member is not in this group.`);const a=i.id||i.jid||t;if(i.admin==="superadmin")return r(`\u274C *CANNOT KICK*

You cannot remove the Group Creator.`);if(i.admin==="admin")return r(`\u274C *CANNOT KICK ADMIN*

This member is a Group Admin.

\u26A0\uFE0F Demote them first if you want to remove them.`);const m=[];if(e.sock?.user?.id&&m.push(e.sock.user.id),e.sock?.user?.lid&&m.push(e.sock.user.lid),e.sock?.authState?.creds?.me?.id&&m.push(e.sock.authState.creds.me.id),e.sock?.authState?.creds?.me?.lid&&m.push(e.sock.authState.creds.me.lid),m.some(n=>String(n)===String(a)?!0:s(n)===s(a)))return r(`\u274C *CANNOT KICK BOT*

I cannot remove myself from the group.`);try{await e.sock.groupParticipantsUpdate(e.from,[a],"remove")}catch(n){return console.error("[KICK ERROR]",n),r(`\u274C *KICK FAILED*

Failed to remove the member.

Make sure the bot is a *Group Admin* first.`)}const g=s(a);return r(`\u{1F462} *MEMBER REMOVED* \u2705

\u{1F464} @${g}

\u{1F6AB} Removed from the group.`,{mentions:[a]})}};
