"use strict";const u=require("../../../../../../../utils/cmdKit");module.exports=u({name:"quadratic",category:"utility",aliases:[],description:"Solve a quadratic equation ax\xB2 + bx + c = 0",usage:"quadratic <a> <b> <c>",needsInput:!0,lines:!1,run:({args:o})=>{const[e,t,s]=o.slice(0,3).map(Number);if([e,t,s].some(n=>!Number.isFinite(n))||e===0)throw new Error("Usage: .quadratic <a> <b> <c> (a cannot be 0)");const a=t*t-4*e*s,i=n=>Number(n.toFixed(6));let r;if(a>0)r=`x\u2081 = ${i((-t+Math.sqrt(a))/(2*e))}
x\u2082 = ${i((-t-Math.sqrt(a))/(2*e))}`;else if(a===0)r=`x = ${i(-t/(2*e))} (double root)`;else{const n=i(-t/(2*e)),c=Math.abs(i(Math.sqrt(-a)/(2*e)));r=`x\u2081 = ${n} + ${c}i
x\u2082 = ${n} - ${c}i`}return`\u{1F9EE} *QUADRATIC*

${e}x\xB2 + ${t}x + ${s} = 0
Discriminant: ${a}

${r}`}});
