"use strict";const m=require("../../../../../../../utils/groupKit");module.exports=m({name:"setwarnlimit",aliases:["warnlimit"],description:"\u26A0\uFE0F Set how many warnings before a member is removed (1-10)",usage:"setwarnlimit <number>",admin:!0,async run({args:r,store:t,reply:n,prefix:a}){const e=parseInt(r[0],10);if(!Number.isInteger(e)||e<1||e>10)return n(`\u274C Enter a number between 1 and 10.

Example: ${a}setwarnlimit 3`);const{gs:i,save:s}=await t();return i.warnLimit=e,await s(),n(`\u2705 Members will be removed at *${e}* warnings.`)}});
