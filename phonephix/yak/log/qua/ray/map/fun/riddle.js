"use strict";const a=[{q:"What has to be broken before you can use it?",a:"An egg"},{q:"I speak without a mouth and hear without ears. What am I?",a:"An echo"},{q:"The more you take, the more you leave behind. What am I?",a:"Footsteps"},{q:"What has keys but no locks, space but no room, and you can enter but not go in?",a:"A keyboard"},{q:"What gets wetter as it dries?",a:"A towel"}];module.exports={name:"riddle",category:"fun",aliases:[],description:"Get a random riddle",usage:".riddle",ownerOnly:!1,cooldown:3,async execute(o){const{sock:t,from:n,msg:s}=o,r=d=>t.sendMessage(n,{text:d},{quoted:s}),e=a[Math.floor(Math.random()*a.length)];return r(`\u{1F9E9} *RIDDLE*

${e.q}

_Reply .riddle again for a new one. Answer: ${e.a}_`)}};
