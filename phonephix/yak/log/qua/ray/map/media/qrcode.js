"use strict";const i=require("qrcode");module.exports={name:"qrcode",aliases:["qr"],category:"media",description:"Generate a QR code from text or a link",usage:".qrcode <text or link>",ownerOnly:!1,groupOnly:!1,privateOnly:!1,adminOnly:!1,botAdminOnly:!1,cooldown:3,async run(a){const{sock:n,msg:o,from:r,args:s}=a,e=(s||[]).join(" ").trim();if(!e)return n.sendMessage(r,{text:`\u274C *Send text or a link to turn into a QR code.*

Example:
.qrcode https://wa.me/255700000000`},{quoted:o});try{const t=await i.toBuffer(e,{type:"png",width:512,margin:2});await n.sendMessage(r,{image:t,caption:`\u{1F4F1} *QR Code*

${e.length>80?e.slice(0,80)+"...":e}`},{quoted:o})}catch(t){console.error("[QRCODE ERROR]",t),await n.sendMessage(r,{text:`\u274C *Failed to generate QR code.*

${t.message||"Unknown error"}`},{quoted:o})}}};
