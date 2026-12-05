"use strict";module.exports={name:"calc",category:"utility",aliases:["calculate","math"],description:"Calculate a mathematical expression",usage:".calc 25 * 4 + 10",ownerOnly:!1,cooldown:3,async execute(a){const r=async e=>{await a.sock.sendMessage(a.from,{text:String(e)},{quoted:a.msg})};try{const e=Array.isArray(a.args)?a.args.join(" ").trim():"";if(!e)return r(`\u274C Weka calculation.

Mfano:
\`.calc 25 * 4 + 10\``);if(!/^[0-9+\-*/().%\s]+$/.test(e))return r("\u274C Calculation ina characters zisizoruhusiwa.");if(e.length>100)return r("\u274C Expression ni ndefu sana.");const n=Function(`"use strict"; return (${e})`)();return typeof n!="number"||!Number.isFinite(n)?r("\u274C The calculation did not return a valid result."):r(`\u{1F9EE} *CALCULATOR*

\u{1F4CC} ${e}
\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501
\u2705 *${n}*`)}catch(e){return console.error("[CALC ERROR]",e),r("\u274C Could not calculate. Check that the expression is valid.")}}};
