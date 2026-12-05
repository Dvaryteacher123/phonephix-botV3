"use strict";const a=require("../../../../../../../utils/cmdKit");module.exports=a({name:"circle",category:"utility",aliases:[],description:"Area, circumference and diameter from a radius",usage:"circle <radius>",needsInput:!0,lines:!1,run:({args:i})=>{const e=Number(i[0]);if(!Number.isFinite(e)||e<=0)throw new Error("Usage: .circle <radius>");const r=n=>Number(n.toFixed(4));return`\u2B55 *CIRCLE*

Radius: ${e}
Diameter: ${r(2*e)}
Circumference: ${r(2*Math.PI*e)}
Area: ${r(Math.PI*e*e)}`}});
