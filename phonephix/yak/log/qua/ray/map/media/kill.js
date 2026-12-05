"use strict";const s=require("fs"),r=require("path");module.exports={name:"kill",aliases:["die","murder","finish"],category:"media",description:"Send a funny cartoon kill animation",usage:".kill",ownerOnly:!1,groupOnly:!1,privateOnly:!1,adminOnly:!1,botAdminOnly:!1,cooldown:5,async run(a){const{sock:n,msg:o,from:i}=a;try{const e=r.join(process.cwd(),"media","kill.mp4");if(!s.existsSync(e))return await n.sendMessage(i,{text:`\u274C *Kill video not found.*

Place your cartoon video here:
\`media/kill.mp4\``},{quoted:o});const t=s.statSync(e);if(t.size===0)throw new Error("kill.mp4 is empty.");if(t.size>50*1024*1024)return await n.sendMessage(i,{text:"\u274C *Video is too large.*\n\nKeep `kill.mp4` below 50MB."},{quoted:o});await n.sendMessage(i,{video:{url:e},mimetype:"video/mp4",caption:`\u{1F52A}\u{1F602} *PHONEPHIX KILL*

\u{1F480} Cartoon mode activated!`},{quoted:o})}catch(e){console.error("[KILL ERROR]",e),await n.sendMessage(i,{text:`\u274C *Failed to send kill animation.*

${e?.message||"Unknown error"}`},{quoted:o})}}};
