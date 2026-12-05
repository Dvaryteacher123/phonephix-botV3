"use strict";const y=require("axios"),E="PHONEPHIX-BOT";module.exports={name:"audius",aliases:["audiusmusic"],category:"media",description:"Search and play music",usage:".music <song name>",ownerOnly:!1,groupOnly:!1,privateOnly:!1,adminOnly:!1,botAdminOnly:!1,cooldown:0,async run(i){const{sock:t,msg:n,from:a,args:d}=i;try{const e=Array.isArray(d)?d.join(" ").trim():String(d||"").trim();if(!e)return await t.sendMessage(a,{text:"\u{1F3B5} *PHONEPHIX MUSIC*\n\nEnter the name of a song or artist.\n\n*Examples:*\n`.music Diamond Platnumz`\n`.music Adele Hello`\n`.play Calm Down`\n\n*Aliases:*\n`.song`\n`.play`\n`.audio`\n`.mp3`"},{quoted:n});await t.sendMessage(a,{text:`\u{1F50E} *Searching music...*

\u{1F3B5} ${e}`},{quoted:n});let c=(await y.get("https://api.audius.co",{timeout:15e3,headers:{"User-Agent":"PHONEPHIX-BOT/1.0"}}))?.data?.data||[];if(!Array.isArray(c)||!c.length)throw new Error("No Audius discovery nodes available.");c=c.filter(Boolean).sort(()=>Math.random()-.5);let s=null,m=null;for(const r of c.slice(0,5))try{const u=String(r).replace(/\/+$/,""),f=(await y.get(`${u}/v1/tracks/search`,{params:{query:e,app_name:E,limit:10},timeout:15e3,headers:{Accept:"application/json","User-Agent":"PHONEPHIX-BOT/1.0"}}))?.data?.data||[];if(!Array.isArray(f)||!f.length)continue;const h=f.filter(l=>l&&l.id&&l.is_streamable!==!1);if(!h.length)continue;const O=h.filter(l=>Number(l.duration||0)>=20);s=(O.length?O:h)[0],m=u;break}catch(u){console.log(`[AUDIUS] Node failed: ${r}`,u?.message)}if(!s||!m)return await t.sendMessage(a,{text:`\u274C *Music not found.*

Search: ${e}

Try another song or artist.`},{quoted:n});const S=s.id,w=s.title||"Unknown Song",U=s.user?.name||"Unknown Artist",k=T(s.duration),A=s.artwork?.["480x480"]||s.artwork?.["1000x1000"]||s.artwork?.["150x150"]||null,M=`${m}/v1/tracks/${encodeURIComponent(S)}/stream?app_name=${encodeURIComponent(E)}`;console.log("[AUDIUS STREAM]",M);const N=await y.get(M,{responseType:"arraybuffer",timeout:9e4,maxContentLength:25*1024*1024,maxBodyLength:25*1024*1024,headers:{"User-Agent":"PHONEPHIX-BOT/1.0",Accept:"audio/mpeg,audio/*,*/*"},validateStatus:r=>r>=200&&r<400}),g=Buffer.from(N.data);if(!g||g.length<1e4)throw new Error("Audius returned an invalid or empty audio file.");const p=`\u256D\u2501\u2501\u2501\u3014 \u{1F3B5} PHONEPHIX MUSIC \u3015\u2501\u2501\u2501\u256E
\u2503
\u2503 \u{1F3B5} Title: ${w}
\u2503 \u{1F464} Artist: ${U}
\u2503 \u23F1\uFE0F Duration: ${k}
\u2503
\u2503 \u{1F310} Source: Audius
\u2503
\u2570\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u256F`;if(A)try{await t.sendMessage(a,{image:{url:A},caption:p},{quoted:n})}catch{await t.sendMessage(a,{text:p},{quoted:n})}else await t.sendMessage(a,{text:p},{quoted:n});await t.sendMessage(a,{audio:g,mimetype:"audio/mpeg",fileName:`${H(w)}.mp3`,ptt:!1},{quoted:n})}catch(e){console.error("[MUSIC ERROR]",e?.response?.data||e?.message||e);let o="\u274C *Failed to play the music.*";e?.code==="ECONNABORTED"||e?.code==="ETIMEDOUT"?o+=`

\u23F1\uFE0F Music server took too long to respond.`:e?.response?.status===404?o+=`

\u{1F50D} Audio stream was not found.`:e?.response?.status===403?o+=`

\u{1F6AB} This track cannot be streamed.`:e?.response?.status===429?o+=`

\u26A0\uFE0F Too many requests. Try again later.`:e?.message&&(o+=`

${e.message}`),await t.sendMessage(a,{text:o},{quoted:n})}}};function T(i){const t=Math.floor(Number(i));if(!Number.isFinite(t)||t<0)return"Unknown";const n=Math.floor(t/60),a=t%60;return`${n}:`+String(a).padStart(2,"0")}function H(i){return String(i).replace(/[\\/:*?"<>|]/g,"").replace(/\s+/g," ").trim().slice(0,80)||"music"}
