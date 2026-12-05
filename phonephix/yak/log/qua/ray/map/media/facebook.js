"use strict";const a=require("fs"),d=require("path"),x=require("os"),O=require("crypto"),p=require("youtube-dl-exec");module.exports={name:"facebook",aliases:["fb","fbdl","facebookdl"],category:"media",description:"Download public Facebook videos",usage:".facebook <Facebook URL>",ownerOnly:!1,groupOnly:!1,privateOnly:!1,adminOnly:!1,botAdminOnly:!1,cooldown:0,async run(c){const{sock:n,msg:r,from:i,args:l}=c;let t=null;try{const e=Array.isArray(l)?l.join(" ").trim():String(l||"").trim();if(!e)return await n.sendMessage(i,{text:`\u{1F4D8} *PHONEPHIX FACEBOOK DOWNLOADER*

Send a public Facebook video/Reel URL.

*Example:*
.facebook https://www.facebook.com/reel/xxxxx

*Aliases:*
.fb
.fbdl`},{quoted:r});const o=e.match(/https?:\/\/(?:www\.|m\.)?(?:facebook\.com|fb\.watch)\/[^\s]+/i);if(!o)return await n.sendMessage(i,{text:`\u274C *Invalid Facebook URL.*

Send a public Facebook video, Reel, or fb.watch link.`},{quoted:r});const u=o[0].replace(/[)>.,]+$/,"");await n.sendMessage(i,{text:`\u{1F4D8} *Facebook Downloader*

\u23F3 Downloading video...
Please wait.`},{quoted:r});const f=O.randomBytes(8).toString("hex"),s=d.join(x.tmpdir(),"phonephix-facebook");a.mkdirSync(s,{recursive:!0});const g=d.join(s,`${f}.%(ext)s`),b=await p(u,{dumpSingleJson:!0,noWarnings:!0,noPlaylist:!0,skipDownload:!0,preferFreeFormats:!0,noCheckCertificates:!0}),y=F(b?.title||b?.description||"Facebook Video");await p(u,{output:g,format:"best[ext=mp4]/best",noWarnings:!0,noPlaylist:!0,noCheckCertificates:!0,restrictFilenames:!0});const w=a.readdirSync(s).filter(h=>h.startsWith(f+"."));if(!w.length)throw new Error("Facebook video was not downloaded.");t=d.join(s,w[0]);const m=a.statSync(t);if(!m.size)throw new Error("Downloaded file is empty.");const k=50*1024*1024;if(m.size>k)throw new Error("Video is larger than 50MB.");await n.sendMessage(i,{video:{url:t},mimetype:"video/mp4",caption:`\u256D\u2501\u2501\u2501\u3014 \u{1F4D8} PHONEPHIX FACEBOOK \u3015\u2501\u2501\u2501\u256E
\u2503
\u2503 \u{1F3AC} ${y}
\u2503
\u2503 \u26A1 Downloaded by PHONEPHIX BOT
\u2503
\u2570\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u256F`},{quoted:r})}catch(e){console.error("[FACEBOOK ERROR]",e?.stderr||e?.message||e);let o="\u274C *Facebook download failed.*";String(e?.stderr||"").toLowerCase().includes("login")?o+=`

\u{1F510} Facebook requested login. Try a public video/Reel.`:String(e?.message||"").toLowerCase().includes("larger than 50mb")?o+=`

\u{1F4E6} Video is too large for this bot.`:o+=`

Try another public Facebook video.`,await n.sendMessage(i,{text:o},{quoted:r})}finally{if(t)try{a.existsSync(t)&&a.unlinkSync(t)}catch{}}}};function F(c){return String(c||"").replace(/\s+/g," ").trim().slice(0,250)}
