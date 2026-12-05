"use strict";const d=require("../../../../../../../utils/groupKit");module.exports=d({name:"vcf",emoji:"\u{1F4C7}",aliases:["exportcontacts","contactsfile"],description:"\u{1F4C7} Export all members as a contacts (.vcf) file",admin:!0,cooldown:30,async run({meta:t,parts:s,phoneOf:r,botNums:i,partId:a,num:f,send:u,reply:l}){const e=[];let c=0;for(const o of s){if(i.includes(f(a(o))))continue;const n=r(o);n.length<7||(c+=1,e.push(`BEGIN:VCARD
VERSION:3.0
FN:${String(t.subject).replace(/[\r\n;,]/g," ").slice(0,30)} ${c}
TEL;type=CELL;waid=${n}:+${n}
END:VCARD`))}if(!e.length)return l("\u274C No contacts to export \u{1F605}");const p=String(t.subject||"group").replace(/[^\w\-]+/g,"_").slice(0,40);return u({document:Buffer.from(e.join(`
`),"utf-8"),mimetype:"text/x-vcard",fileName:`${p}.vcf`,caption:`\u{1F4C7} *${t.subject}*
\u2705 ${e.length} contacts exported. Open the file to save them.`})}});
