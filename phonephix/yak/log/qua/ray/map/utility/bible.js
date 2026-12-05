"use strict";const t=require("../../../../../../../utils/http");module.exports={name:"bible",category:"utility",aliases:["verse","biblia"],description:"Read a Bible verse (e.g. .bible John 3:16)",usage:".bible <book chapter:verse>",emoji:"\u271D\uFE0F",cooldown:4,async execute(e){const i=(e.args||[]).join(" ").trim();if(!i)return e.reply(`\u274C Usage: ${e.prefix||"."}bible John 3:16
${e.prefix||"."}bible Psalm 23:1-6`);const r=await t.get(`https://bible-api.com/${encodeURIComponent(i)}?translation=kjv`);return!r||!r.text?e.reply("\u274C Verse not found."):e.reply(`\u271D\uFE0F *${r.reference}* (${r.translation_name||"KJV"})

${String(r.text).trim().slice(0,1800)}`)}};
