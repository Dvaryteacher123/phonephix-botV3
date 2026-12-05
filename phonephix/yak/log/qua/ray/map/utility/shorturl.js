"use strict";const i=require("https");function u(r){return new Promise((n,t)=>{const e=`https://is.gd/create.php?format=simple&url=${encodeURIComponent(r)}`;i.get(e,s=>{let o="";s.on("data",a=>{o+=a}),s.on("end",()=>{if(s.statusCode!==200)return t(new Error(`HTTP ${s.statusCode}`));n(o.trim())})}).on("error",t)})}module.exports={name:"shorturl",category:"utility",aliases:["short","tinyurl"],description:"Shorten a URL",usage:".shorturl https://example.com",ownerOnly:!1,cooldown:10,async execute(r){const n=async t=>{await r.sock.sendMessage(r.from,{text:String(t)},{quoted:r.msg})};try{const t=Array.isArray(r.args)?r.args.join(" ").trim():"";if(!t)return n(`\u274C Weka URL.

Mfano:
\`.shorturl https://example.com\``);if(!/^https?:\/\/\S+$/i.test(t))return n("\u274C That is not a valid URL.\n\nThe URL must start with `http://` or `https://`.");const e=await u(t);return!e||!/^https?:\/\//i.test(e)?n("\u274C Imeshindwa kufupisha URL."):n(`\u{1F517} *URL SHORTENER*

\u{1F4CC} Original:
${t}

\u26A1 Short URL:
${e}`)}catch(t){return console.error("[SHORTURL ERROR]",t),n(`\u274C Imeshindwa kufupisha URL.

${t?.message||t}`)}}};
