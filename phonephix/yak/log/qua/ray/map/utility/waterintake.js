"use strict";const n=require("../../../../../../../utils/cmdKit");module.exports=n({name:"waterintake",category:"utility",aliases:[],description:"Estimate daily water intake from body weight",usage:"waterintake <weight kg>",needsInput:!0,lines:!1,run:({args:i})=>{const e=Number(i[0]);if(!Number.isFinite(e)||e<10||e>400)throw new Error("Usage: .waterintake <weight in kg>");const t=e*.035;return`\u{1F4A7} *WATER INTAKE*

\u2248 ${t.toFixed(1)} litres per day
\u2248 ${Math.round(t*1e3/250)} glasses (250 ml)

_General guide only. Needs vary with heat and activity._`}});
