"use strict";const a=require("../../../../../../../utils/cmdKit");module.exports=a({name:"smallcaps",category:"utility",aliases:[],description:"Convert text to \uA731\u1D0D\u1D00\u029F\u029F \u1D04\u1D00\u1D18\uA731",usage:"smallcaps <text>",needsInput:!0,lines:!1,run:({text:t})=>{const r=Array.from("\u1D00\u0299\u1D04\u1D05\u1D07\uA730\u0262\u029C\u026A\u1D0A\u1D0B\u029F\u1D0D\u0274\u1D0F\u1D18\u01EB\u0280\uA731\u1D1B\u1D1C\u1D20\u1D21x\u028F\u1D22");return`\u{1F524} *SMALL CAPS*

`+Array.from(t.toLowerCase()).map(e=>e>="a"&&e<="z"?r[e.charCodeAt(0)-97]:e).join("")}});
