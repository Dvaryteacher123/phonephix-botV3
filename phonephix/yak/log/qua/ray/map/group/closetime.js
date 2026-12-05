"use strict";const c=require("../../../../../../../utils/groupKit"),{parseDuration:l,human:m}=require("../../../../../../../utils/duration");module.exports=c({name:"closetime",aliases:["closefor","funga"],description:"\u23F1\uFE0F Close the group now and reopen it automatically after a set time",usage:"closetime 30m (s, m, h)",admin:!0,botAdmin:!0,async run({sock:a,from:e,args:r,reply:u,timers:t,prefix:i}){const o=l(r[0]);if(!o)return u(`\u23F1\uFE0F Usage:
${i}closetime 30m
${i}closetime 2h

(from 10 seconds up to 24 hours)`);const n=`${e}`;t.has(n)&&clearTimeout(t.get(n)),await a.groupSettingUpdate(e,"announcement");const s=setTimeout(async()=>{t.delete(n);try{await a.groupSettingUpdate(e,"not_announcement"),await a.sendMessage(e,{text:"\u{1F513} Time is up. *The group is now open.*"})}catch{}},o);return s.unref&&s.unref(),t.set(n,s),u(`\u{1F512} *Group closed* for ${m(o)}.
It will reopen automatically.`)}});
