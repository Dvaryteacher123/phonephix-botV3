"use strict";const{makeAiCommand:i}=require("../../../../../../../utils/aiKit");module.exports=i({name:"aitranslate",aliases:["aitr","tr2"],title:"AI Translate",emoji:"\u{1F30D}",description:"Translate text into any language.",usage:"aitranslate <language> <text>",example:"aitranslate swahili good morning my friend",system:"You are a professional translator. Output only the translation, nothing else.",build(r,t,n){const e=String(t&&t[0]||"").trim(),a=(t||[]).slice(1).join(" ").trim()||n||"";return!e||!a?"":`Translate the following text into ${e}:

${a}`},useQuoted:!1});
