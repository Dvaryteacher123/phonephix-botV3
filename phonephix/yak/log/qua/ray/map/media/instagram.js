"use strict";const i=require("fs"),d=require("path"),S=require("os"),R=require("crypto"),f=require("youtube-dl-exec");module.exports={name:"instagram",aliases:["ig","insta","igdl"],category:"media",description:"Download public Instagram videos",usage:".instagram <Instagram URL>",ownerOnly:!1,groupOnly:!1,privateOnly:!1,adminOnly:!1,botAdminOnly:!1,cooldown:0,async run(l){const{sock:r,msg:s,from:a,args:c}=l;let n=null;try{const e=Array.isArray(c)?c.join(" ").trim():String(c||"").trim();if(!e)return await r.sendMessage(a,{text:`\u{1F4F8} *PHONEPHIX INSTAGRAM DOWNLOADER*

Send a public Instagram video/reel URL.

*Example:*
.instagram https://www.instagram.com/reel/xxxxx/

*Aliases:*
.ig
.insta
.igdl`},{quoted:s});const t=e.match(/https?:\/\/(?:www\.)?instagram\.com\/[^\s]+/i);if(!t)return await r.sendMessage(a,{text:`\u274C *Invalid Instagram URL.*

Use a public Instagram post or Reel URL.`},{quoted:s});const g=t[0].replace(/[)>.,]+$/,"");await r.sendMessage(a,{text:`\u{1F4F8} *Instagram Downloader*

\u23F3 Downloading video...
Please wait.`},{quoted:s});const m=R.randomBytes(8).toString("hex"),o=d.join(S.tmpdir(),"phonephix-instagram");i.mkdirSync(o,{recursive:!0});const y=d.join(o,`${m}.%(ext)s`),u=await f(g,{dumpSingleJson:!0,noWarnings:!0,noPlaylist:!0,skipDownload:!0,preferFreeFormats:!0,noCheckCertificates:!0}),h=b(u?.title||u?.description||"Instagram Video");await f(g,{output:y,format:"best[ext=mp4]/best",noWarnings:!0,noPlaylist:!0,noCheckCertificates:!0,restrictFilenames:!0});const p=i.readdirSync(o).filter(I=>I.startsWith(m+"."));if(!p.length)throw new Error("Instagram video was not downloaded.");n=d.join(o,p[0]);const w=i.statSync(n);if(!w.size)throw new Error("Downloaded file is empty.");const x=50*1024*1024;if(w.size>x)throw new Error("Video is larger than 50MB.");await r.sendMessage(a,{video:{url:n},mimetype:"video/mp4",caption:`\u256D\u2501\u2501\u2501\u3014 \u{1F4F8} PHONEPHIX INSTAGRAM \u3015\u2501\u2501\u2501\u256E
\u2503
\u2503 \u{1F3AC} ${h}
\u2503
\u2503 \u26A1 Downloaded by PHONEPHIX BOT
\u2503
\u2570\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u256F`},{quoted:s})}catch(e){console.error("[INSTAGRAM ERROR]",e?.stderr||e?.message||e);let t="\u274C *Instagram download failed.*";String(e?.stderr||"").toLowerCase().includes("login")?t+=`

\u{1F510} Instagram requested login. Try a public Reel/post.`:String(e?.message||"").toLowerCase().includes("larger than 50mb")?t+=`

\u{1F4E6} Video is too large for this bot.`:t+=`

Try another public Instagram Reel/post.`,await r.sendMessage(a,{text:t},{quoted:s})}finally{if(n)try{i.existsSync(n)&&i.unlinkSync(n)}catch{}}}};function b(l){return String(l||"").replace(/\s+/g," ").trim().slice(0,250)}
