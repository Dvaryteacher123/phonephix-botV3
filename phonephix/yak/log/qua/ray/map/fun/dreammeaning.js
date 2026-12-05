"use strict";const n={flying:"A desire for freedom or escaping a stressful situation.",falling:"Feelings of losing control in some area of your life.",water:"Reflects your emotional state at the moment.",teeth:"Often linked to anxiety about appearance or communication.",chasing:"Avoiding something you need to confront in real life."};module.exports={name:"dreammeaning",category:"fun",aliases:["dream"],description:"Fun (non-scientific) dream symbol meaning",usage:".dreammeaning flying",ownerOnly:!1,cooldown:3,async execute(t){const{sock:s,from:a,msg:i,args:r}=t,o=c=>s.sendMessage(a,{text:c},{quoted:i}),e=(r?.[0]||"").toLowerCase();return n[e]?o(`\u{1F4AD} *${e.toUpperCase()}*

${n[e]}

_For fun only, not scientific._`):o(`\u274C Usage: .dreammeaning <symbol>

Try: ${Object.keys(n).join(", ")}`)}};
