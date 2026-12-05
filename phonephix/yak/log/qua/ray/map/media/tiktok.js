"use strict";const g=require("axios"),h=60*1024*1024,M=15*1024*1024,x=20,A="https://www.tikwm.com/api/";function $(o){return Array.isArray(o)?o.join(" ").trim():""}function _(o){try{const t=new URL(o);return t.hostname==="tiktok.com"||t.hostname.endsWith(".tiktok.com")}catch{return!1}}async function w(o,t){const i=await g.get(o,{responseType:"arraybuffer",timeout:45e3,maxContentLength:t,maxBodyLength:t,headers:{"User-Agent":"Mozilla/5.0 (Linux; Android 13) AppleWebKit/537.36 Chrome/131.0 Mobile Safari/537.36",Referer:"https://www.tiktok.com/"}}),n=Buffer.from(i.data);if(!n.length)throw new Error("Downloaded file is empty.");return n}async function v(o){const{data:t}=await g.get(A,{params:{url:o,hd:1},timeout:2e4,headers:{"User-Agent":"Mozilla/5.0"}});if(!t||t.code!==0||!t.data)throw new Error(t?.msg||"TikTok link could not be resolved.");return t.data}module.exports={name:"tiktok",aliases:["tt","tik","tiktokdl","ttdl"],category:"media",description:"Download TikTok video/photo without watermark",usage:".tiktok <TikTok link>",ownerOnly:!1,groupOnly:!1,privateOnly:!1,adminOnly:!1,botAdminOnly:!1,cooldown:5,async run(o){const{sock:t,msg:i,from:n,args:T}=o,d=$(T);if(!d)return t.sendMessage(n,{text:`\u274C *Send a TikTok link.*

.tiktok https://www.tiktok.com/@user/video/123
.tiktok https://vm.tiktok.com/xxxxx`},{quoted:i});if(!_(d))return t.sendMessage(n,{text:"\u274C That is not a valid TikTok link."},{quoted:i});try{const e=await v(d);if(Array.isArray(e.images)&&e.images.length){const l=e.images.slice(0,x);await t.sendMessage(n,{text:`\u{1F5BC}\uFE0F *TikTok Photo/Carousel*

\u{1F4F8} Photos: ${l.length}
\u23F3 Sending...`},{quoted:i});let f=0;for(let a=0;a<l.length;a++)try{const c=await w(l[a],M);await t.sendMessage(n,{image:c,caption:`\u{1F5BC}\uFE0F *TikTok Photo ${a+1}/${l.length}*`},{quoted:a===0?i:void 0}),f++,await new Promise(y=>setTimeout(y,400))}catch(c){console.error(`[TikTok] Photo ${a+1} failed:`,c.message)}if(!f)throw new Error("None of the photos could be downloaded.");return}const r=e.hdplay||e.play;if(!r)throw new Error("TikTok video URL was not found.");const s=await w(r,h),u=String(e.title||"TikTok Video").slice(0,120),k=e.author?.nickname||e.author?.unique_id||"",m=[e.play_count?`\u25B6\uFE0F ${e.play_count}`:null,e.digg_count?`\u2764\uFE0F ${e.digg_count}`:null].filter(Boolean).join("  "),p=`\u{1F3A5} *${u}*

${k?`\u{1F464} ${k}
`:""}${m?`${m}
`:""}
\u{1F916} *PHONEPHIX BOT*`;await t.sendMessage(n,{video:s,mimetype:"video/mp4",caption:p},{quoted:i})}catch(e){console.error("[TikTok] Error:",e?.message||e);let r=`\u274C *TikTok download failed.*

\u{1F4CC} ${e?.message||"Unknown error"}`;const s=String(e?.message||"").toLowerCase();(s.includes("too large")||s.includes("maxcontentlength"))&&(r=`\u274C *Video is too large.*

\u{1F4E6} Maximum: ${Math.round(h/1024/1024)}MB`);try{await t.sendMessage(n,{text:r},{quoted:i})}catch{}}}};
