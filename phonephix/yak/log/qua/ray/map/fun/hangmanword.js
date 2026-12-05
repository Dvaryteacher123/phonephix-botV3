"use strict";const a=["elephant","mountain","keyboard","sunshine","notebook","umbrella","triangle"];module.exports={name:"hangman",category:"fun",aliases:[],description:"Get a random hangman word (shown as blanks)",usage:".hangman",ownerOnly:!1,cooldown:3,async execute(e){const{sock:o,from:s,msg:t}=e,r=c=>o.sendMessage(s,{text:c},{quoted:t}),n=a[Math.floor(Math.random()*a.length)],l=n.split("").map(()=>"_").join(" ");return r(`\u{1FAA2} *HANGMAN*

${l}

(${n.length} letters) \u2014 reply .hangman again for a new word.`)}};
