"use strict";const e=[{q:"What is the capital of Tanzania?",a:"Dodoma"},{q:"How many continents are there?",a:"7"},{q:"What is the largest planet in our solar system?",a:"Jupiter"},{q:"What language has the most native speakers in the world?",a:"Mandarin Chinese"},{q:"What year did WWII end?",a:"1945"}];module.exports={name:"trivia",category:"fun",aliases:[],description:"Get a random trivia question",usage:".trivia",ownerOnly:!1,cooldown:3,async execute(t){const{sock:n,from:s,msg:o}=t,r=i=>n.sendMessage(s,{text:i},{quoted:o}),a=e[Math.floor(Math.random()*e.length)];return r(`\u2753 *TRIVIA*

${a.q}

_Answer: ${a.a}_`)}};
