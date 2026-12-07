'use strict';
// Dedicated scope /push208z/; no offline cache or personal information.
importScripts('./push-config.js');
const cfg=self.FVPush208Z;
if(!cfg?.enabled||self.location.origin!==cfg.origin||cfg.origin!=='https://itsvexor.github.io'||cfg.firebase.projectId!=='fluffyverse-3cbf2'||cfg.workerURL!=='https://fluffyverse-backend.dawid09230.workers.dev')throw Error('staging only');
self.addEventListener('notificationclick',event=>{event.notification.close();event.waitUntil(clients.openWindow(new URL('../game.html',self.registration.scope).href));});
importScripts('https://www.gstatic.com/firebasejs/11.10.0/firebase-app-compat.js','https://www.gstatic.com/firebasejs/11.10.0/firebase-messaging-compat.js');
firebase.initializeApp(cfg.firebase);
firebase.messaging().onBackgroundMessage(async p=>{
 try{const sent=Number(p.data?.sentAt),age=Date.now()-sent;if(p.notification||p.data?.stage!=='rc7'||!['test','announcement','activity'].includes(p.data?.kind)||!Number.isFinite(sent)||age<0||age>60000)return;
 const r=await fetch(cfg.workerURL+'/maintenance/status',{cache:'no-store',credentials:'omit',redirect:'error',signal:AbortSignal.timeout(5000)});if(!r.ok)return;const g=await r.json();if(g.mode!=='online'||g.pending!==false||g.shutdown!==false)return;
 await self.registration.showNotification('FluffyVerse · Stage',{body:p.data.kind==='test'?'Test powiadomień / Notification test':p.data.kind==='activity'?'Nowe zdarzenie w grze / New game activity':'Nowy komunikat / New announcement',icon:'../assets/app-icon-192.png',tag:'fv-rc7-notice'});
 }catch{}
});
