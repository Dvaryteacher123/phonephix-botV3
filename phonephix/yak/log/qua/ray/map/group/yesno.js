"use strict";const u=require("../../../../../../../utils/groupKit");module.exports=u({name:"yesno",emoji:"\u{1F44D}",aliases:["yn","quickpoll"],description:"\u{1F44D} Quick Yes / No / Not sure poll",usage:"yesno <question>",meta:!1,cooldown:8,async run({raw:e,send:o,reply:s,prefix:n}){return e?o({poll:{name:`\u{1F44D} ${e.slice(0,240)}`,values:["\u2705 Yes","\u274C No","\u{1F937} Not sure"],selectableCount:1}}):s(`\u274C Ask a question \u{1F44D}

Example: ${n}yesno Should we meet on Friday?`)}});
