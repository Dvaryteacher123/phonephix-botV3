"use strict";const n=require("../../../../../../../utils/cmdKit");module.exports=n({name:"vaporwave",category:"utility",aliases:[],description:"Turn text into \uFF56\uFF41\uFF50\uFF4F\uFF52\uFF57\uFF41\uFF56\uFF45 style",usage:"vaporwave <text>",needsInput:!0,lines:!1,run:({text:t})=>`\u{1F30A} *VAPORWAVE*

`+Array.from(t).map(e=>{const r=e.charCodeAt(0);return r>32&&r<127?String.fromCharCode(r+65248):e===" "?"\u3000":e}).join("")});
