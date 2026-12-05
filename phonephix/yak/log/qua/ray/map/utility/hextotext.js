"use strict";const r=require("../../../../../../../utils/cmdKit");module.exports=r({name:"hextotext",category:"utility",aliases:[],description:"Convert hexadecimal back to text",usage:"hextotext <hex>",needsInput:!0,lines:!1,run:({text:t})=>{const e=t.replace(/0x/gi,"").replace(/[^0-9a-f]/gi,"");if(!e||e.length%2)throw new Error("Invalid hex. Example: .hextotext 48 65 6c 6c 6f");return`\u{1F521} *HEX \u2192 TEXT*

`+Buffer.from(e,"hex").toString("utf8")}});
