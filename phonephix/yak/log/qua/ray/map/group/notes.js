"use strict";const i=require("../../../../../../../utils/groupKit");module.exports=i({name:"notes",emoji:"\u{1F4DA}",aliases:["listnotes","allnotes"],description:"\u{1F4DA} List all saved group notes",cooldown:4,async run({store:s,reply:e,prefix:t}){const{gs:o}=await s(),n=Object.keys(o.notes||{});return n.length?e(`\u{1F4DA} *GROUP NOTES (${n.length})*

${n.map(a=>`\u{1F5D2}\uFE0F ${t}note ${a}`).join(`
`)}`):e(`\u{1F4DA} No notes saved yet.

Admins can use *${t}setnote <name> <text>* \u{1F5D2}\uFE0F`)}});
