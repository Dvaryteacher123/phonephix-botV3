"use strict";const a=require("../../../../../../../utils/http"),s={btc:"bitcoin",eth:"ethereum",usdt:"tether",bnb:"binancecoin",sol:"solana",xrp:"ripple",doge:"dogecoin",ada:"cardano",ton:"the-open-network",trx:"tron",ltc:"litecoin",matic:"matic-network"},i=e=>e==null?"-":Number(e).toLocaleString("en-US",{maximumFractionDigits:e<1?6:2});module.exports={name:"crypto",category:"utility",aliases:["coin","price","bitcoin"],description:"Crypto price in USD, KES and TZS (e.g. .crypto btc)",usage:".crypto <coin>",emoji:"\u{1FA99}",cooldown:5,async execute(e){const c=((e.args||[])[0]||"btc").toLowerCase(),n=s[c]||c;if(!/^[a-z0-9-]{2,40}$/.test(n))return e.reply("\u274C Invalid coin name.");const r=await a.get(`https://api.coingecko.com/api/v3/simple/price?ids=${n}&vs_currencies=usd,kes,tzs&include_24hr_change=true`),t=r&&r[n];if(!t)return e.reply(`\u274C Coin not found. Try: ${Object.keys(s).join(", ")}`);const o=t.usd_24h_change;return e.reply(`\u{1FA99} *${n.toUpperCase()}*

\u{1F4B5} USD: $${i(t.usd)}
\u{1F1F0}\u{1F1EA} KES: ${i(t.kes)}
\u{1F1F9}\u{1F1FF} TZS: ${i(t.tzs)}
`+(o!==void 0?`
${o>=0?"\u{1F4C8}":"\u{1F4C9}"} 24h: ${o.toFixed(2)}%`:""))}};
