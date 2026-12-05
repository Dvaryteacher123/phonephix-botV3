"use strict";const c=require("../../../../../../../utils/groupKit"),{parseDuration:p,human:m}=require("../../../../../../../utils/duration");module.exports=c({name:"opentime",aliases:["openfor","fungua"],description:"\u23F1\uFE0F Open the group now and close it automatically after a set time",usage:"opentime 30m (s, m, h)",admin:!0,botAdmin:!0,async run({sock:a,from:e,args:r,reply:i,timers:t,prefix:s}){const o=p(r[0]);if(!o)return i(`\u23F1\uFE0F Usage:
${s}opentime 30m
${s}opentime 2h

(from 10 seconds up to 24 hours)`);const n=`${e}`;t.has(n)&&clearTimeout(t.get(n)),await a.groupSettingUpdate(e,"not_announcement");const u=setTimeout(async()=>{t.delete(n);try{await a.groupSettingUpdate(e,"announcement"),await a.sendMessage(e,{text:"\u{1F512} Time is up. *The group is now closed.*"})}catch{}},o);return u.unref&&u.unref(),t.set(n,u),i(`\u{1F513} *Group opened* for ${m(o)}.
It will close automatically.`)}});
