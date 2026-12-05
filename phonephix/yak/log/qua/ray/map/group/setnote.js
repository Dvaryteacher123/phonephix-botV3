"use strict";const c=require("../../../../../../../utils/groupKit");module.exports=c({name:"setnote",emoji:"\u{1F5D2}\uFE0F",aliases:["addnote","savenote"],description:"\u{1F5D2}\uFE0F Save a note for the group (view with .note <name>)",usage:"setnote <name> <text>",admin:!0,cooldown:3,async run({store:a,raw:i,reply:n,prefix:o}){const s=i.match(/^(\S+)\s+([\s\S]+)$/);if(!s)return n(`\u274C Give a name and the note text \u{1F5D2}\uFE0F

Example: ${o}setnote schedule Class starts at 9am`);const t=s[1].toLowerCase().replace(/[^\w\-]/g,"").slice(0,30);if(!t)return n("\u274C The note name must use letters or numbers \u{1F5D2}\uFE0F");const{gs:e,save:r}=await a();return(!e.notes||typeof e.notes!="object")&&(e.notes={}),!e.notes[t]&&Object.keys(e.notes).length>=50?n("\u274C Note limit reached (50). Delete one first \u{1F5D1}\uFE0F"):(e.notes[t]=s[2].slice(0,1500),await r(),n(`\u{1F5D2}\uFE0F Note *${t}* saved \u2705

View it with *${o}note ${t}*`))}});
