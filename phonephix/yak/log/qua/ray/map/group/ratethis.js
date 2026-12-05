"use strict";const r=require("../../../../../../../utils/groupKit");module.exports=r({name:"ratethis",emoji:"\u2B50",aliases:["ratepoll","stars"],description:"\u2B50 Star-rating poll (1-5) for anything",usage:"ratethis <what to rate>",meta:!1,cooldown:8,async run({raw:e,send:t,reply:a,prefix:s}){return e?t({poll:{name:`\u2B50 Rate: ${e.slice(0,230)}`,values:["\u2B50 1","\u2B50\u2B50 2","\u2B50\u2B50\u2B50 3","\u2B50\u2B50\u2B50\u2B50 4","\u2B50\u2B50\u2B50\u2B50\u2B50 5"],selectableCount:1}}):a(`\u274C What should we rate? \u2B50

Example: ${s}ratethis Today's lesson`)}});
