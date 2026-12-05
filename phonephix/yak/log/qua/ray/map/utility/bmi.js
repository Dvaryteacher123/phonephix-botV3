"use strict";module.exports={name:"bmi",category:"utility",aliases:[],description:"Calculate Body Mass Index",usage:".bmi <weight_kg> <height_cm>",ownerOnly:!1,cooldown:3,async execute(r){const{sock:c,from:g,msg:l,args:s}=r,o=m=>c.sendMessage(g,{text:m},{quoted:l}),i=parseFloat(s?.[0]),a=parseFloat(s?.[1]);if(!i||!a)return o("\u274C Usage: .bmi <weight_kg> <height_cm>");const n=a/100,e=i/(n*n);let t="Normal weight";return e<18.5?t="Underweight":e>=25&&e<30?t="Overweight":e>=30&&(t="Obese"),o(`\u2696\uFE0F *BMI RESULT*

BMI: ${e.toFixed(1)}
Category: ${t}`)}};
