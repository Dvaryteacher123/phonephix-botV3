"use strict";const i=require("../../../../../../../utils/groupKit");module.exports=i({name:"joinapproval",aliases:["approvalmode","gcapproval"],description:"\u{1F6C2} Require admin approval before people can join (on/off)",usage:"joinapproval on|off",admin:!0,botAdmin:!0,async run({sock:r,from:e,args:p,reply:a,prefix:n}){const o=String(p[0]||"").toLowerCase();return["on","off"].includes(o)?(await r.groupJoinApprovalMode(e,o),a(o==="on"?"\u2705 New joiners now *wait for admin approval*.":"\u2705 Join approval *turned off*.")):a(`\u{1F6C2} Usage:
${n}joinapproval on
${n}joinapproval off`)}});
