"use strict";const a=require("../../../../../../../utils/groupKit");module.exports=a({name:"badwords",aliases:["listbadwords"],description:"\u{1F4C3} Show banned words of this group",usage:"badwords",emoji:"\u{1F4C3}",admin:!0,async run({reply:e,store:o}){const{gs:s}=await o(),n=s.badwords||[];return e(`\u{1F4C3} *BANNED WORDS* (${n.length})
Filter: ${s.antibadword?"\u{1F7E2} ON":"\u{1F534} OFF"}

`+(n.length?n.map((r,t)=>`${t+1}. ${r}`).join(`
`):"_none_"))}});
