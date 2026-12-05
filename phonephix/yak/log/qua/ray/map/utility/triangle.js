"use strict";const m=require("../../../../../../../utils/cmdKit");module.exports=m({name:"triangle",category:"utility",aliases:[],description:"Area, perimeter and type from three sides",usage:"triangle <a> <b> <c>",needsInput:!0,lines:!1,run:({args:i})=>{const[r,e,t]=i.slice(0,3).map(Number);if([r,e,t].some(a=>!Number.isFinite(a)||a<=0))throw new Error("Usage: .triangle <side a> <side b> <side c>");if(r+e<=t||r+t<=e||e+t<=r)throw new Error("These sides cannot form a triangle");const s=(r+e+t)/2,o=Math.sqrt(s*(s-r)*(s-e)*(s-t)),n=[r,e,t].sort((a,l)=>a-l),c=r===e&&e===t?"Equilateral":r===e||e===t||r===t?"Isosceles":"Scalene",d=Math.abs(n[0]**2+n[1]**2-n[2]**2)<1e-9*Math.max(1,n[2]**2)?" \u2022 Right-angled":"";return`\u{1F53A} *TRIANGLE*

Sides: ${r}, ${e}, ${t}
Perimeter: ${Number((r+e+t).toFixed(4))}
Area: ${Number(o.toFixed(4))}
Type: ${c}${d}`}});
