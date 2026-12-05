"use strict";const n=require("../../../../../../../utils/cmdKit");module.exports=n({name:"extracturls",category:"utility",aliases:[],description:"Find all links in a text",usage:"extracturls <text>",needsInput:!0,lines:!1,run:({text:e})=>{const t=e.match(/https?:\/\/[^\s<>"']+/gi)||[];if(!t.length)throw new Error("No links found");return`\u{1F517} *LINKS FOUND* (${t.length})

${[...new Set(t)].join(`
`)}`}});
