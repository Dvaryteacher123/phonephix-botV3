"use strict";module.exports={name:"passwordstrength",category:"utility",aliases:["pwstrength"],description:"Check how strong a password looks (length/variety only, nothing is stored)",usage:".passwordstrength <password>",ownerOnly:!1,cooldown:5,async execute(t){const r=o=>t.sock.sendMessage(t.from,{text:String(o)},{quoted:t.msg}),s=String(t.args?.[0]||"");if(!s)return r(`\u274C Usage: ${t.prefix||"."}passwordstrength <password>`);let e=0;s.length>=8&&e++,s.length>=12&&e++,/[a-z]/.test(s)&&/[A-Z]/.test(s)&&e++,/\d/.test(s)&&e++,/[^a-zA-Z0-9]/.test(s)&&e++;const n=["Very weak","Weak","Fair","Good","Strong","Very strong"];return r(`\u{1F512} *PASSWORD STRENGTH*

Length: ${s.length}
Rating: ${n[e]}`)}};
