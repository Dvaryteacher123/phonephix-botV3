"use strict";const t=require("../../../../../../../utils/groupKit");module.exports=t({name:"revoke",aliases:["resetlink","revokelink"],description:"\u267B\uFE0F Revoke the old group link and create a new one",admin:!0,botAdmin:!0,async run({sock:e,from:n,reply:o}){const r=await e.groupRevokeInvite(n);return o(`\u267B\uFE0F *New link created*

https://chat.whatsapp.com/${r}

The old link no longer works.`)}});
