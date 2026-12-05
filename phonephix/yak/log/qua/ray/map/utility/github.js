"use strict";const i=require("../../../../../../../utils/http");module.exports={name:"github",category:"utility",aliases:["gh","ghuser"],description:"Show a GitHub user profile",usage:".github <username>",emoji:"\u{1F419}",cooldown:5,async execute(o){const t=((o.args||[])[0]||"").replace(/^@/,"");if(!/^[A-Za-z0-9-]{1,39}$/.test(t))return o.reply(`\u274C Usage: ${o.prefix||"."}github torvalds`);const e=await i.get(`https://api.github.com/users/${t}`,{headers:{Accept:"application/vnd.github+json"}}),r=`\u{1F419} *${e.name||e.login}* (@${e.login})

`+(e.bio?`\u{1F4DD} ${e.bio}

`:"")+`\u{1F4E6} Repos: ${e.public_repos}
\u{1F465} Followers: ${e.followers}  \u27A1\uFE0F Following: ${e.following}
`+(e.location?`\u{1F4CD} ${e.location}
`:"")+(e.company?`\u{1F3E2} ${e.company}
`:"")+`\u{1F4C5} Joined: ${String(e.created_at).slice(0,10)}
\u{1F517} ${e.html_url}`;if(e.avatar_url)try{const a=await i.get(e.avatar_url,{responseType:"arraybuffer"});return await o.sock.sendMessage(o.from,{image:Buffer.from(a),caption:r},{quoted:o.msg})}catch{}return o.reply(r)}};
