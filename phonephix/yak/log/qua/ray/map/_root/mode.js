"use strict";module.exports={name:"mode",aliases:["botmode"],description:"Badilisha hali ya bot (Public au Private)",category:"owner",usage:".mode [public/private]",async execute(r){const{sock:e,from:t,msg:a,args:d,settings:o,prefix:n}=r,i=String(d?.[0]||"").toLowerCase().trim();if(i!=="public"&&i!=="private"){await e.sendMessage(t,{text:`\u274C *Invalid Mode*

Please use it like this:
\u2022 \`${n}mode public\`
\u2022 \`${n}mode private\``},{quoted:a});return}if(!o){await e.sendMessage(t,{text:"\u274C Could not load the bot settings."},{quoted:a});return}try{o.mode=i,await o.save();const s=i==="private"?`\u{1F512} *PRIVATE MODE ENABLED*

The bot is now in *Private* mode.
\u{1F451} Only the person who paired the bot can use it.`:`\u{1F30D} *PUBLIC MODE ENABLED*

The bot is now in *Public* mode.
\u2705 Everyone can use the bot.`;await e.sendMessage(t,{text:s},{quoted:a})}catch(s){await e.sendMessage(t,{text:`\u274C Hitilafu imetokea wakati wa kuhifadhi mode: ${s.message||s}`},{quoted:a})}}};
