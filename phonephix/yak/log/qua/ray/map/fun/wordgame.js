"use strict";const e=["apple","guitar","planet","jungle","wallet","rocket","candle","bridge","forest","castle"];module.exports={name:"scramble",category:"fun",aliases:["unscramble"],description:"Get a scrambled word to guess",usage:".scramble",ownerOnly:!1,cooldown:3,async execute(s){const{sock:a,from:n,msg:o}=s,r=l=>a.sendMessage(n,{text:l},{quoted:o}),t=e[Math.floor(Math.random()*e.length)].split("").sort(()=>Math.random()-.5).join("");return r(`\u{1F524} *WORD SCRAMBLE*

Unscramble this: *${t}*

_Reply .scramble again for a new word._`)}};
