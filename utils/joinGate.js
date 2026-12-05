"use strict";const i=require("fs"),p=require("path"),a=p.join(__dirname,"..","data","joined.json");let e=null;function l(n){return String(n||"").split(",").map(t=>t.trim()).filter(Boolean)}const u=l(process.env.JOIN_CHANNELS||"https://whatsapp.com/channel/0029Vb9cHsQB4hdaEMxqYX3p,https://whatsapp.com/channel/0029VbEMjKAKwqSVJoTUuG04,https://whatsapp.com/channel/0029Vb9EaOB5kg776LfvSm1b,https://whatsapp.com/channel/0029VbDtQFUAzNc4VRjXH429,https://whatsapp.com/channel/0029Vb9Lum13GJP10Q1VqO0M"),r=l(process.env.JOIN_GROUPS),g=process.env.JOIN_CHANNEL_NAME||"our";function h(){if(e)return e;try{e=JSON.parse(i.readFileSync(a,"utf8"))}catch{e={}}return e}function N(){try{i.mkdirSync(p.dirname(a),{recursive:!0}),i.writeFileSync(a,JSON.stringify(e,null,2))}catch{}}function d(){return String(process.env.JOIN_GATE||"false").toLowerCase()==="true"}function S(n){return!!h()[String(n||"")]}function b(n){h()[String(n||"")]=Date.now(),N()}const m=n=>String(n||"").split(":")[0].split("@")[0];async function y(n,t){const o=[];for(const s of r)try{const c=await n.groupMetadata(s);(c.participants||[]).some(f=>m(f.id)===m(t))||o.push(c.subject||s)}catch{console.error("[JOIN GATE] bot is not a member of group, cannot check:",s)}return{ok:o.length===0,missingGroups:o}}function E(){let n=`\u{1F512} *Almost there!*

`;return u.length&&(n+=`\u{1F4E2} *Follow our channels:*
`,u.forEach((t,o)=>{n+=`${o+1}. ${t}
`}),n+=`
`),r.length&&(n+=`\u{1F465} *Join our groups* (the bot checks this)

`),n+=`After you follow the channels${r.length?" and join the groups":""}, type *.joined* to unlock all commands.`,n}function J(n){return`\u274C *Not yet.*

You still need to join:
`+n.map(t=>`\u2022 ${t}`).join(`
`)+`

Join them, then type *.joined* again.`}module.exports={enabled:d,isJoined:S,markJoined:b,prompt:E,verifyGroups:y,missingText:J,CHANNELS:u,GROUPS:r,_channelName:g};
