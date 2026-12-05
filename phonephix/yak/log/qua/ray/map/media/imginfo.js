"use strict";const a=require("../../../../../../../utils/mediaKit");module.exports=a.defineMedia({name:"imginfo",aliases:["imageinfo"],description:"Show size and format of an image",usage:"imginfo",input:"image",run:async({buffer:i})=>{const e=await require("sharp")(i).metadata();return{text:`\u{1F5BC}\uFE0F *IMAGE INFO*

\u2022 Format: ${e.format}
\u2022 Size: ${e.width} x ${e.height}
\u2022 File: ${(i.length/1024).toFixed(1)} KB
\u2022 Alpha: ${e.hasAlpha?"yes":"no"}`}}});
