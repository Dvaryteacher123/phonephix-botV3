"use strict";module.exports={name:"setbio",category:"owner",aliases:["setabout","setstatustext"],description:"Change the bot account About / bio text",usage:".setbio <text>",emoji:"\u270D\uFE0F",ownerOnly:!0,cooldown:5,async execute(e){const t=(e.args||[]).join(" ").trim();return t?t.length>139?e.reply("\u274C The About text can be 139 characters at most."):(await e.sock.updateProfileStatus(t),e.reply(`\u2705 About updated:

${t}`)):e.reply(`\u274C Usage: ${e.prefix||"."}setbio <new about text>`)}};
