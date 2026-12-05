"use strict";const t=require("crypto");module.exports={name:"uuid",category:"utility",aliases:["guid"],description:"Generate a random UUID v4",usage:".uuid",ownerOnly:!1,cooldown:3,async execute(e){const{sock:s,from:n,msg:o}=e;return(r=>s.sendMessage(n,{text:r},{quoted:o}))(`\u{1F194} *UUID*

${t.randomUUID()}`)}};
