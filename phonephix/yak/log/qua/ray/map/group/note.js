"use strict";const u=require("../../../../../../../utils/groupKit");module.exports=u({name:"note",emoji:"\u{1F4D6}",aliases:["getnote","shownote"],description:"\u{1F4D6} Show a saved group note",usage:"note <name>",cooldown:3,async run({store:a,args:r,reply:n,prefix:t}){const e=String(r[0]||"").toLowerCase().replace(/[^\w\-]/g,"");if(!e)return n(`\u274C Enter the note name \u{1F4D6}

Example: ${t}note schedule
See all notes: ${t}notes`);const{gs:o}=await a(),s=o.notes&&o.notes[e];return n(s?`\u{1F4D6} *${e.toUpperCase()}*

${s}`:`\u274C Note *${e}* was not found \u{1F50D}

See all notes: ${t}notes`)}});
