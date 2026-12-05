"use strict";const s=require("../../../../../../../utils/cmdKit");module.exports=s({name:"daysinmonth",category:"utility",aliases:[],description:"Number of days in a month",usage:"daysinmonth [year] [month]",needsInput:!1,lines:!1,run:({args:t})=>{const a=new Date,e=t[0]?parseInt(t[0],10):a.getUTCFullYear(),n=t[1]?parseInt(t[1],10):a.getUTCMonth()+1;if(!e||e<1||e>9999||!n||n<1||n>12)throw new Error("Usage: .daysinmonth <year> <month 1-12>");return`\u{1F4C5} *DAYS IN MONTH*

${e}-${String(n).padStart(2,"0")} has ${new Date(Date.UTC(e,n,0)).getUTCDate()} days`}});
