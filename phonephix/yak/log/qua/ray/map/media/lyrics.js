"use strict";const y=require("../../../../../../../utils/musicKit");module.exports={name:"lyrics",aliases:["lyric","songlyrics"],category:"media",description:"Get the lyrics of a song",usage:".lyrics <song name / artist>",ownerOnly:!1,cooldown:5,async execute(e){const{sock:r,msg:i,from:a,args:o}=e,t=s=>r.sendMessage(a,{text:s},{quoted:i}),n=(o||[]).join(" ").trim();if(!n)return t(`\u{1F3A4} Usage: *${e.prefix||"."}lyrics <song name / artist>*
Example: ${e.prefix||"."}lyrics Rema Calm Down`);try{const s=await y.lyrics(n),c=`\u{1F3A4} *${s.title}*
\u{1F464} ${s.artist}

`,l=s.text.length>3500?s.text.slice(0,3500)+`

\u2026`:s.text;return t(c+l)}catch(s){return t(s.notFound?"\u274C No lyrics found. Try adding the artist name.":"\u274C Lyrics service is busy. Try again in a minute.")}}};
