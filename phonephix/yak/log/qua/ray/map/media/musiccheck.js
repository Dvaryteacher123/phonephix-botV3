"use strict";const n=require("../../../../../../../utils/musicKit");module.exports={name:"musiccheck",aliases:["musicstatus","checkmusic"],category:"media",description:"Owner: test which music sources work on this server",usage:".musiccheck",ownerOnly:!0,cooldown:20,async execute(o){const{sock:c,msg:i,from:t}=o,e=s=>c.sendMessage(t,{text:s},{quoted:i});await e("\u{1F9EA} Testing all music sources, this takes up to a minute...");const a=(await n.diagnose("Calm Down Rema")).map(s=>`${s.ok?"\u2705":"\u274C"} *${s.label}* (${(s.ms/1e3).toFixed(1)}s)
   ${s.ok,s.info}`);return e(`\u{1F3B5} *MUSIC SOURCES*

${a.join(`

`)}

Order used: ${n.ORDER.join(" \u2192 ")}`)}};
