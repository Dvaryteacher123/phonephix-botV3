"use strict";const n=["Shadow","Golden","Mighty","Silent","Blazing","Iron","Cosmic","Silver"],o=["Wolf","Falcon","Tiger","Dragon","Phoenix","Storm","Ranger","Knight"];module.exports={name:"nickname",category:"fun",aliases:["coolname"],description:"Generate a random cool nickname",usage:".nickname",ownerOnly:!1,cooldown:3,async execute(e){const{sock:a,from:t,msg:r}=e,s=l=>a.sendMessage(t,{text:l},{quoted:r}),c=`${n[Math.floor(Math.random()*n.length)]}${o[Math.floor(Math.random()*o.length)]}${Math.floor(Math.random()*100)}`;return s(`\u{1F3F7}\uFE0F *YOUR NICKNAME*

${c}`)}};
