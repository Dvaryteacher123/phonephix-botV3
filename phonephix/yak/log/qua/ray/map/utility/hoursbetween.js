"use strict";module.exports={name:"hoursbetween",category:"utility",aliases:[],description:"Hours between two dates",usage:".hoursbetween 2026-01-01 2026-12-31",emoji:"\u23F3",ownerOnly:!1,cooldown:3,async execute(a){const{sock:r,from:i,msg:u,args:e}=a,t=c=>r.sendMessage(i,{text:String(c)},{quoted:u}),d=(e||[]).join(" ").trim();if(e.length<2)return t("\u274C Usage: .hoursbetween 2026-01-01 2026-12-31");const s=new Date(e[0]),o=new Date(e[1]);if(isNaN(s)||isNaN(o))return t("\u274C Invalid date. Use YYYY-MM-DD.");const n=Math.abs(o-s);return t(`\u23F3 *TIME BETWEEN*

\u{1F4C5} Days: `+(n/864e5).toFixed(2)+`
\u{1F550} Hours: `+Math.round(n/36e5).toLocaleString("en-US")+`
\u23F1\uFE0F Minutes: `+Math.round(n/6e4).toLocaleString("en-US"))}};
