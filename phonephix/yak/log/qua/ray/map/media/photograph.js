"use strict";const d=require("axios"),w="https://commons.wikimedia.org/w/api.php";module.exports={name:"photograph",aliases:["photo","pic","image","img"],category:"media",description:"Search and send an image",usage:".photograph <search>",ownerOnly:!1,groupOnly:!1,privateOnly:!1,adminOnly:!1,botAdminOnly:!1,cooldown:0,async run(u){const{sock:a,msg:t,from:n,args:s}=u;try{const e=Array.isArray(s)?s.join(" ").trim():String(s||"").trim();if(!e)return await a.sendMessage(n,{text:"\u{1F5BC}\uFE0F *PHONEPHIX PHOTOGRAPH*\n\nPlease enter what you want to search for.\n\n*Example:*\n`.photograph lion`\n`.photo car`\n`.image football`\n`.pic nature`"},{quoted:t});await a.sendMessage(n,{text:`\u{1F50E} *Searching for image...*

\u{1F5BC}\uFE0F ${e}`},{quoted:t});const g=(await d.get(w,{params:{action:"query",generator:"search",gsrsearch:e,gsrnamespace:6,gsrlimit:10,prop:"imageinfo",iiprop:"url|mime|size",iiurlwidth:1280,format:"json",origin:"*"},timeout:3e4,headers:{"User-Agent":"PHONEPHIX-BOT/1.0"}}))?.data?.query?.pages;if(!g)return await a.sendMessage(n,{text:`\u274C *No image found.*

Search: ${e}

Try another keyword.`},{quoted:t});const i=Object.values(g).filter(O=>{const p=O?.imageinfo?.[0];if(!p?.url)return!1;const o=String(p.mime||"").toLowerCase();return o==="image/jpeg"||o==="image/jpg"||o==="image/png"||o==="image/webp"});if(!i.length)return await a.sendMessage(n,{text:`\u274C *No usable image found.*

Search: ${e}`},{quoted:t});const m=i[Math.floor(Math.random()*i.length)],c=m.imageinfo?.[0],h=c.thumburl||c.url,f=String(m.title||e).replace("File:","").replace(/_/g," ").trim(),y=await d.get(h,{responseType:"arraybuffer",timeout:6e4,maxContentLength:15*1024*1024,maxBodyLength:15*1024*1024,headers:{"User-Agent":"PHONEPHIX-BOT/1.0"}}),l=Buffer.from(y.data);if(!l.length)throw new Error("Image download returned empty data.");await a.sendMessage(n,{image:l,caption:`\u256D\u2501\u2501\u2501\u3014 \u{1F5BC}\uFE0F PHONEPHIX PHOTO \u3015\u2501\u2501\u2501\u256E
\u2503
\u2503 \u{1F50E} Search: ${e}
\u2503 \u{1F4F7} ${f}
\u2503
\u2503 \u{1F310} Source: Wikimedia Commons
\u2503
\u2570\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u256F`},{quoted:t})}catch(e){console.error("[PHOTOGRAPH ERROR]",e?.response?.data||e?.message||e);let r="\u274C *Failed to get the image.*";(e?.code==="ECONNABORTED"||e?.code==="ETIMEDOUT")&&(r+=`

\u23F1\uFE0F Image server took too long to respond.`),e?.response?.status===429&&(r+=`

\u26A0\uFE0F Too many requests. Try again later.`),await a.sendMessage(n,{text:r},{quoted:t})}}};
