"use strict";module.exports={name:"colorpicker",category:"fun",aliases:[],description:"Get a random hex color code",usage:".colorpicker",ownerOnly:!1,cooldown:5,async execute(e){const o=t=>e.sock.sendMessage(e.from,{text:String(t)},{quoted:e.msg}),r="#"+Math.floor(Math.random()*16777215).toString(16).padStart(6,"0").toUpperCase();return o(`\u{1F3A8} *RANDOM COLOR*

${r}`)}};
