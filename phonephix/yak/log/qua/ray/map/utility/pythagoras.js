"use strict";const s=require("../../../../../../../utils/cmdKit");module.exports=s({name:"pythagoras",category:"utility",aliases:[],description:'Pythagoras: find the hypotenuse (or a leg with "leg")',usage:"pythagoras <a> <b> [leg]",needsInput:!0,lines:!1,run:({args:r})=>{const e=Number(r[0]),t=Number(r[1]),n=String(r[2]||"").toLowerCase()==="leg";if(!Number.isFinite(e)||!Number.isFinite(t)||e<=0||t<=0)throw new Error("Usage: .pythagoras <a> <b>   or   .pythagoras <leg> <hypotenuse> leg");if(n){if(t<=e)throw new Error("The hypotenuse must be longer than the leg");return`\u{1F4D0} *PYTHAGORAS*

Leg: ${e}
Hypotenuse: ${t}
Other leg: ${Number(Math.sqrt(t*t-e*e).toFixed(4))}`}return`\u{1F4D0} *PYTHAGORAS*

Legs: ${e} and ${t}
Hypotenuse: ${Number(Math.sqrt(e*e+t*t).toFixed(4))}`}});
