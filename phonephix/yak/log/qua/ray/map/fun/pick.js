"use strict";const i=require("../../../../../../../utils/cmdKit");module.exports=i({name:"pick",category:"fun",aliases:[],description:"Pick one option at random",usage:"pick <a, b, c>",needsInput:!0,lines:!1,run:({text:e})=>{const n=(/[,|\n]/.test(e)?e.split(/[,|\n]/):e.split(/\s+/)).map(t=>t.trim()).filter(Boolean);if(n.length<2)throw new Error("Give at least 2 options. Example: .pick pizza, burger, chips");return`\u{1F3AF} *I PICK*

\u{1F449} ${n[Math.floor(Math.random()*n.length)]}`}});
