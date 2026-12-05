"use strict";const e={english:"Hello",swahili:"Habari",french:"Bonjour",spanish:"Hola",german:"Hallo",italian:"Ciao",japanese:"Konnichiwa",arabic:"Marhaba"};module.exports={name:"greeting",category:"fun",aliases:["hello"],description:'Get "hello" in a different language',usage:".greeting <language>",ownerOnly:!1,cooldown:3,async execute(s){const{sock:o,from:i,msg:l,args:r}=s,a=t=>o.sendMessage(i,{text:t},{quoted:l}),n=(r?.[0]||"").toLowerCase();return e[n]?a(`\u{1F44B} ${e[n]}!`):a(`\u274C Usage: .greeting <language>

Available: ${Object.keys(e).join(", ")}`)}};
