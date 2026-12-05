"use strict";const T=require("path"),M=require("fs"),b=String(process.env.MENU_WITH_IMAGE||"false").toLowerCase()==="true",$=Number(process.env.MENU_BUSY_QUEUE)||8,N=Number(process.env.MENU_TEXT_MAX)||6e4;let E={};try{E=require("../../../../../../../config/config").bot||{}}catch{}const A=E.owner||process.env.BOT_OWNER||"Dvary",I=E.timezone||"Africa/Dar_es_Salaam",R=process.env.BRAND_VERSION||"v"+(E.version||"1.0.0").replace(/^v/i,""),U=process.env.MENU_LOADING_TEXT||"\u{1F338} Phonephix loading....",O=["\u{1F338}","\u{1F33A}","\u{1F33C}","\u{1F337}","\u{1F339}","\u{1F490}","\u{1FAB7}","\u{1F3F5}\uFE0F"],v={owner:"\u{1F451} OWNER",general:"\u{1F4BB} BOT",group:"\u{1F465} GROUP",ai:"\u{1F916} AI",media:"\u{1F4E5} MEDIA",utility:"\u{1F6E0}\uFE0F TOOLS",fun:"\u{1F3AF} FUN",custom:"\u{1F31F} CUSTOM",other:"\u2728 OTHER"},S=["owner","general","group","ai","media","utility","fun","custom","other"];let g=null;const _=new Map;function P(e){const n={},a=new Set;for(const t of e){if(!t||!t.name)continue;const i=String(t.name).toLowerCase();if(a.has(i))continue;a.add(i);const l=String(t.category||"other").toLowerCase();(n[l]=n[l]||[]).push(i)}const r=[...S,...Object.keys(n).filter(t=>!S.includes(t))],c={},u=[];let o=0;for(const t of r){const i=n[t];if(!i||!i.length)continue;i.sort((h,y)=>h.localeCompare(y));const l=v[t]||"\u{1F33C} "+t.toUpperCase(),m=O[o%O.length];let f=`\u2554\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2557
  ${m} *${l}* ${m}
\u2560\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2563
`;for(const h of i)f+=`\u2551 ${O[o%O.length]} *{{P}}${h}*
`,o+=1;f+="\u255A\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u255D",c[t]={title:l,count:i.length,text:f},u.push(f)}return{key:e.length,total:a.size,byCategory:c,full:u.join(`

`)+`

`+`\u2554\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2557
   \u{1F338} *PHONEPHIX BOT* \u{1F338}
\u2560\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2563
 \u{1F4A1} {{P}}menu <category>
 \u{1F4E2} Channel: Phonephix Pro
 Developer by Dvary \u{1F451}
 Thanks for using Phonephix Bot \u{1F337}
\u255A\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u255D`}}function D(e){e=Math.floor(e);const n=Math.floor(e/86400),a=Math.floor(e%86400/3600),r=Math.floor(e%3600/60),c=e%60;return(n?n+"d ":"")+`${a}h ${r}m ${c}s`}function L(){try{return new Date().toLocaleString("en-US",{timeZone:I})}catch{return new Date().toLocaleString("en-US")}}function j(e){return`\u2554\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u25C7\u25C6\u25C7\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2557
\u251C \u{1F338} *PHONEPHIX BOT* \u{1F338}
\u251C\u25A2\u{1F451} Owner: *${A}*
\u251C\u25A2\u{1F550} *${L()}*
\u251C\u25A2\u23F1\uFE0F Uptime: *${D(process.uptime())}*
\u251C\u25A2\u{1F516} Version: *${R}*
\u251C\u25A2\u{1F4DA} Commands: *${e}*
\u255A\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u25C7\u25C6\u25C7\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u255D

`}function w(e,n){return e.replace(/\{\{P\}\}/g,()=>n)}function C(e,n){if(e.length<=n)return[e];const a=[];let r="";for(const c of e.split(`
`))r.length+c.length+1>n&&r&&(a.push(r.trimEnd()),r=""),r+=c+`
`;return r.trim()&&a.push(r.trimEnd()),a}function k(e){const n=e||"menu";if(_.has(n))return _.get(n);const a=T.join(process.cwd(),"public","lid","hat","rug","jar","dig","images"),r=u=>M.promises.readFile(T.join(a,u)).catch(()=>null),c=(async()=>{if(e)for(const u of["jpg","jpeg","png"]){const o=await r(`menu-${e}.${u}`);if(o)return o}for(const u of["menu.jpg","menu.jpeg","menu.png"]){const o=await r(u);if(o)return o}return null})();return _.set(n,c),c}module.exports={name:"menu",category:"general",aliases:["help","commands"],description:"Display the bot command menu",usage:".menu [category]",ownerOnly:!1,cooldown:0,async execute(e){const{sock:n,from:a,msg:r}=e,c=typeof n.__queueSize=="function"?n.__queueSize():0,u=b&&c<=$,o=(s,t={})=>n.sendMessage(a,s,{quoted:r,...t});try{const s=typeof e.getCommands=="function"?e.getCommands():null;if(!Array.isArray(s))return o({text:"\u274C Failed to load the command menu."});(!g||g.key!==s.length)&&(g=P(s));const t=e.prefix||".",i=j(g.total),l=String(e.args&&e.args[0]||"").toLowerCase();let m,f=null;if(l&&l!=="all"){const p=g.byCategory[l];if(!p){const d=Object.keys(g.byCategory).join(", ");return o({text:`\u274C Unknown category "${l}".

Available: ${d}`})}m=p.text+`

_Use {{P}}menu to see everything._`,f=l}else m=g.full,U&&o({text:U},{noBrand:!0}).catch(()=>{});const h=w(i+m,t),y=u?await k(f):null;if(y){await o({image:y,caption:w(i,t).trimEnd()});const p=C(w(m,t),N);for(const d of p)await o({text:d})}else{const p=C(h,N);for(const d of p)await o({text:d})}}catch(s){console.error("[MENU ERROR]",s&&s.message?s.message:s);try{await o({text:`\u274C Failed to load the menu.

${s&&s.message?s.message:s}`})}catch{}}}};
