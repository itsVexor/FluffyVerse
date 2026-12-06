'use strict';
self.addEventListener('notificationclick',event=>{event.notification.close();const url=new URL('game.html',self.registration.scope).href;event.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(async windows=>{const open=windows.find(c=>c.url.startsWith(self.registration.scope));if(open){await open.focus();return}return clients.openWindow(url)}))});
// No scheduled push or subscription is created in this beta. A server sender is required.
