"use strict";function l(t,r){return t.replace(/[a-zA-Z]/g,e=>{const s=e<="Z"?65:97;return String.fromCharCode((e.charCodeAt(0)-s+r+26)%26+s)})}module.exports={name:"caesar",category:"utility",aliases:["rot"],description:"Caesar cipher shift. .caesar <shift> <text>",usage:".caesar 3 hello",ownerOnly:!1,cooldown:3,async execute(t){const{sock:r,from:e,msg:s,args:a}=t,n=i=>r.sendMessage(e,{text:i},{quoted:s}),o=parseInt(a?.[0],10),c=(a||[]).slice(1).join(" ");return isNaN(o)||!c?n("\u274C Usage: .caesar <shift> <text>"):n(`\u{1F510} *CAESAR CIPHER*

${l(c,o)}`)}};
