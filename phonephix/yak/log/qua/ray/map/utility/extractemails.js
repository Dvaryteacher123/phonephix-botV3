"use strict";const n=require("../../../../../../../utils/cmdKit");module.exports=n({name:"extractemails",category:"utility",aliases:[],description:"Find all email addresses in a text",usage:"extractemails <text>",needsInput:!0,lines:!1,run:({text:t})=>{const e=t.match(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g)||[];if(!e.length)throw new Error("No email addresses found");return`\u{1F4E7} *EMAILS FOUND* (${e.length})

${[...new Set(e)].join(`
`)}`}});
