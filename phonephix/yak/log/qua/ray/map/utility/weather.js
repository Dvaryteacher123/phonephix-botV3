"use strict";const m=require("https");function u(t){return new Promise((r,e)=>{m.get(t,a=>{let o="";a.on("data",n=>{o+=n}),a.on("end",()=>{try{r(JSON.parse(o))}catch(n){e(n)}})}).on("error",e)})}module.exports={name:"weather",category:"utility",aliases:["hali"],description:"Check weather information",usage:".weather Mwanza",ownerOnly:!1,cooldown:10,async execute(t){const r=async e=>{await t.sock.sendMessage(t.from,{text:String(e)},{quoted:t.msg})};try{const e=Array.isArray(t.args)?t.args.join(" ").trim():"";if(!e)return r(`\u274C Enter a city name.

Example:
\`.weather London\``);const a=process.env.WEATHER_API_KEY;if(!a)return r("\u274C WEATHER_API_KEY is not set in `.env`.");const o=`https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(e)}&appid=${a}&units=metric`,n=await u(o);if(n.cod!==200)return r(`\u274C Weather for "${e}" was not found.`);const i=Math.round(n.main.temp),s=Math.round(n.main.feels_like),c=n.main.humidity,d=n.weather?.[0]?.description||"Unknown";return r(`\u256D\u2501\u2501\u2501\u3014 \u{1F324}\uFE0F WEATHER \u3015\u2501\u2501\u2501\u256E
\u2503
\u2503 \u{1F4CD} City: ${n.name}
\u2503 \u{1F321}\uFE0F Temperature: ${i}\xB0C
\u2503 \u{1F917} Feels like: ${s}\xB0C
\u2503 \u{1F4A7} Humidity: ${c}%
\u2503 \u2601\uFE0F Condition: ${d}
\u2503
\u2570\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u256F`)}catch(e){return console.error("[WEATHER ERROR]",e),r(`\u274C Weather failed.

${e?.message||e}`)}}};
