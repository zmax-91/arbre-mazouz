// Notifications seulement : aucune page ni donnée n'est gardée ici
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("push",e=>{let d={};try{d=e.data.json()}catch{}
  e.waitUntil(Promise.all([self.registration.showNotification("Arbre Mazouz",{body:d.texte||"Des modifications à valider",icon:"icones/192.png",tag:"valider",renotify:true}),d.n&&self.navigator.setAppBadge?self.navigator.setAppBadge(d.n).catch(()=>{}):0]))});
self.addEventListener("notificationclick",e=>{e.notification.close();e.waitUntil(self.clients.matchAll({type:"window",includeUncontrolled:true}).then(async l=>{
  const c=l.find(c=>c.url.startsWith(self.registration.scope));if(c){await c.focus();c.postMessage("valider")}else await self.clients.openWindow("./?vue=valider")}))});
