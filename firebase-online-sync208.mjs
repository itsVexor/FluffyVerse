import {STAGE_ROOMS,createConnectionEpoch,openPresence} from './presence-rc7.mjs?v=10';
import './chat-safety190.js?v=190';
import {backup154, transfer154, sequence154, revision154} from './wardrobe-gifts154.mjs?v=192';
import {slot151,envelope151} from './gallery151.mjs';
import {homeSnapshot150,validHomeTarget150} from './home-visits150.mjs';
import {validGiftTarget149,giftPayload149,giftOpenDecision149} from './social-gifts149.mjs';
// Pilot permission cache: account changes and errors fail closed, stale callbacks ignored.
export function createSparkAccess(watchAuth,watchPermission){
 let uid=null,status='signed-out',generation=0,stopPermission=null;
 const stopAuth=watchAuth(user=>{
  const current=++generation;stopPermission?.();stopPermission=null;uid=user?.uid||null;
  status=uid?'checking':'signed-out';if(!uid)return;
  stopPermission=watchPermission(uid,value=>{if(generation===current)status=value===true?'allowed':'denied'},()=>{if(generation===current)status='denied'});
 });
 return {get status(){return status},allowedFor(id){return !!id&&uid===id&&status==='allowed'},dispose(){generation++;stopPermission?.();stopAuth?.();uid=null;status='signed-out'}};
}
import {hugPayload148, validHugTarget148} from './social-hugs148.mjs';
import {localPilotMode} from './pilot145.mjs';
import {backupContains,backupTransactionDecision} from './online-sync.mjs';
const base='https://www.gstatic.com/firebasejs/11.10.0/';
let instance, connecting;

export function connect(){
 if(instance)return Promise.resolve(instance);
 if(!connecting)connecting=initialize().finally(()=>{connecting=null});
 return connecting;
}
async function initialize(){
 const config=window.FLuffyFirebaseConfig;
 const local=localPilotMode(config,window.location);
 if(!config?.apiKey||!config?.authDomain||!config?.projectId||!config?.appId)throw Error('not-configured');
 const [app,auth,db]=await Promise.all([import(base+'firebase-app.js'),import(base+'firebase-auth.js'),import(base+'firebase-database.js')]);
 const a=app.getApps().find(x=>x.name==='fluffyverse')||app.initializeApp(config,'fluffyverse');
 // Optional App Check. Configure the public reCAPTCHA Enterprise site key and enable enforcement in Firebase only after testing.
 let appCheckToken=null;
 if(!local&&config.appCheckSiteKey){const ac=await import(base+'firebase-app-check.js');const check=ac.initializeAppCheck(a,{provider:new ac.ReCaptchaEnterpriseProvider(config.appCheckSiteKey),isTokenAutoRefreshEnabled:true});appCheckToken=async()=>{const result=await ac.getToken(check);if(typeof result?.token!=='string'||!result.token||result.error)throw Error('app-check-unavailable');return result.token;};}
 const au=auth.getAuth(a);
 if(local)auth.connectAuthEmulator(au,'http://127.0.0.1:9099',{disableWarnings:false});
 const database=db.getDatabase(a);
 if(local)db.connectDatabaseEmulator(database,'127.0.0.1',9000);
 await auth.setPersistence(au,auth.browserSessionPersistence);
 await au.authStateReady();
 instance={auth:au, get user(){return au.currentUser}, async register(email,password,nick){if(typeof nick!=='string'||! /^[A-Za-z0-9_]{3,18}$/.test(nick)||!globalThis.FVChatSafety190.inspect(nick,18).ok)throw Error('invalid-nickname');const r=await auth.createUserWithEmailAndPassword(au,email,password);if(au.currentUser?.uid!==r.user.uid)throw Error('account-changed');await auth.updateProfile(r.user,{displayName:nick});return r.user},async login(email,password){const {signInTotp}=await import('./staff/mfa.mjs?v=19');return (await signInTotp(auth,au,()=>auth.signInWithEmailAndPassword(au,email,password))).user},async google(){if(local)throw Error('local-pilot-email-only');const {signInTotp}=await import('./staff/mfa.mjs?v=19');return (await signInTotp(auth,au,()=>auth.signInWithPopup(au,new auth.GoogleAuthProvider()))).user},async reset(email){await auth.sendPasswordResetEmail(au,email)},async logout(){await auth.signOut(au)}, watch(fn){return auth.onAuthStateChanged(au,fn)},async backup(json){if(!au.currentUser||!config.databaseURL)throw Error('database-unavailable');const current=await instance.retrieve();const result=await instance.compareBackup(json,current);if(!result.committed)throw Error('backup-conflict')},async retrieve(){if(!au.currentUser||!config.databaseURL)throw Error('database-unavailable');return (await db.get(db.ref(db.getDatabase(a),'users/'+au.currentUser.uid+'/backup'))).val()}};
 instance.getAppCheckToken208RC6=()=>appCheckToken?appCheckToken():Promise.resolve(null);
 const spark=createSparkAccess(fn=>auth.onAuthStateChanged(au,fn),(uid,fn,err)=>config.capacity204===true&&!local?(fn(true),()=>{}):(local&&!config.public153)?db.onValue(db.ref(database,'chatTesters095/'+uid),snap=>fn(snap.val()),err):db.onValue(db.ref(database,'socialRelease153/'+uid),()=>fn(true),err));
 Object.defineProperties(instance,{sparkLocalPilot:{value:local},sparkPilotStatus:{get:()=>spark.status},sparkPilotAllowed:{get:()=>(au.currentUser?.emailVerified===true&&spark.allowedFor(au.currentUser?.uid))},sparkSocialHugs:{get:()=>(au.currentUser?.emailVerified===true&&spark.allowedFor(au.currentUser?.uid))},sparkSocialGifts:{get:()=>(au.currentUser?.emailVerified===true&&spark.allowedFor(au.currentUser?.uid))},sparkVerifiedEconomy:{value:false},sparkHomeVisits:{get:()=>(au.currentUser?.emailVerified===true&&spark.allowedFor(au.currentUser?.uid))},sparkPublicGallery:{get:()=>(au.currentUser?.emailVerified===true&&spark.allowedFor(au.currentUser?.uid))}});
 const owner=()=>{if(!au.currentUser)throw Error('not-signed-in');if(au.currentUser.emailVerified!==true)throw Error('email-not-verified');return au.currentUser.uid};
 const moderationEnabled193=config.moderation193===true;
 const fn193=async(name,data)=>{if(!moderationEnabled193)throw Error('moderation-not-deployed');const uid=owner();const f=await import(base+'firebase-functions.js');const funcs=f.getFunctions(a,'europe-west1');if(owner()!==uid)throw Error('account-changed');const out=await f.httpsCallable(funcs,name)(data);if(owner()!==uid)throw Error('account-changed');return out.data};
 const sendModerated193=async data=>{const out=await fn193('fvModerate193',data);if(out?.ok!==true){const e=Error(out?.code||'moderation-unavailable');e.moderation193=out;throw e}return out.at};
 Object.defineProperty(instance,'moderationEnabled193',{value:moderationEnabled193});
 instance.readIdentity193=async target=>{if(typeof target!=='string'||! /^[A-Za-z0-9_-]{1,128}$/.test(target))throw Error('invalid-target');const uid=owner();const [cos,role,vip]=await Promise.all([db.get(db.ref(database,'identities193/'+target)).then(s=>s.val()).catch(()=>null),db.get(db.ref(database,'roles193/'+target)).then(s=>s.val()).catch(()=>null),db.get(db.ref(database,'vip203/'+target)).then(s=>s.val()).catch(()=>null)]);if(owner()!==uid)throw Error('account-changed');return {...(cos||{}),owner:role?.owner===true,admin:role?.admin===true,vip203:vip&&typeof vip.until==='number'?{until:vip.until,badge:vip.badge}:null}};
 instance.writeIdentity193=async v=>{const uid=owner();await db.set(db.ref(database,'identities193/'+uid),{style:v.style,frame:v.frame,country:v.country,...(v.nickFont?{nickFont:v.nickFont}:{}),...(v.chatFont?{chatFont:v.chatFont}:{}),...(v.chatColor?{chatColor:v.chatColor}:{})});if(owner()!==uid)throw Error('account-changed')};
 instance.checkEmail201=async()=>{const u=au.currentUser;if(!u)throw Error('not-signed-in');await auth.reload(u);if(au.currentUser?.uid!==u.uid)throw Error('account-changed');if(u.emailVerified)await u.getIdToken(true);return u.emailVerified===true};
 const emailSent201=new Map();
 instance.verifyEmail193=async(language='en')=>{const u=au.currentUser;if(!u)throw Error('not-signed-in');if(await instance.checkEmail201())return {verified:true};if(au.currentUser?.uid!==u.uid)throw Error('account-changed');const prev=emailSent201.get(u.uid)||0;if(Date.now()-prev<60000)throw Error('verification-cooldown');emailSent201.set(u.uid,Date.now());au.languageCode=language==='pl'?'pl':'en';try{await auth.sendEmailVerification(u)}catch(e){if(e.code!=='auth/too-many-requests')emailSent201.delete(u.uid);throw e}if(au.currentUser?.uid!==u.uid)throw Error('account-changed');return {verified:false}};
 instance.listenMaintenance203=(fn,err)=>db.onValue(db.ref(database,'system203/maintenance'),s=>fn(s.val()),err);
 instance.vip203=async data=>fn193('fvVip203',data);
 instance.admission204=async()=>fn193('fvAdmission204',{});
 Object.defineProperty(instance,'roomsEnabled206',{value:config.rooms206===true&&moderationEnabled193});
 instance.rooms206=async d=>fn193('fvRooms206',d);
 instance.offline204=()=>db.goOffline(database);
 instance.online204=()=>db.goOnline(database);
 instance.creative196=async data=>fn193('fvCreative196',data);
 instance.staff193=async data=>fn193('fvStaff193',data); // Server authorizes every action, including delegation.
 instance.notice193=()=>fn193('fvNotice193',{});
 instance.ack206=at=>fn193('fvAck206',{at});
 instance.appeal193=()=>fn193('fvAppeal193',{});
 instance.recordBlocked193=data=>moderationEnabled193?fn193('fvModerate193',data):Promise.resolve(null);
 const roomPath=(base,room)=>{if(instance.roomsEnabled206&&/^[a-z]+~[1-6]$/.test(room)&&['rooms094','chat095'].includes(base))return (base==='rooms094'?'rooms206':'chat206')+'/'+room;if(!room.startsWith('home:'))return base+'/'+room;const [,uid,area]=room.split(':');if(!uid||!['yard','inside'].includes(area))throw Error('invalid home');return ({rooms094:'homePresence100',chat095:'homeChat100',chatReports095:'homeChatReports100'}[base]||base)+'/'+uid+'/'+area};
 const backupRef=uid=>db.ref(database,'users/'+uid+'/backup');
 // Beta 208: keep an active read while the transaction obtains its initial state.
 instance.compareBackup=async function(game,expected){
  const uid=owner(),r=backupRef(uid);let stop=()=>{},timer;
  try{
   await new Promise((resolve,reject)=>{
    timer=setTimeout(()=>reject(Error('backup-read-timeout')),15000);
    stop=db.onValue(r,()=>resolve(),reject);
   });
   clearTimeout(timer);
   if(owner()!==uid)throw Error('account-changed');
   const initial=(await db.get(r)).val();
   if(owner()!==uid)throw Error('account-changed');
   if(backupContains(initial,game))return {committed:true,value:initial};
   if(backupTransactionDecision(initial,expected,game)!=='write')return {committed:false,value:initial};
   const result=await db.runTransaction(r,current=>{
    if(au.currentUser?.uid!==uid||au.currentUser?.emailVerified!==true)return;
    if(backupTransactionDecision(current,expected,game)!=='write')return;
    return backup154(game,current,db.serverTimestamp());
   },{applyLocally:false});
   if(owner()!==uid)throw Error('account-changed');
   if(result.committed)return {committed:true,value:result.snapshot.val()};
   const actual=(await db.get(r)).val();
   if(owner()!==uid)throw Error('account-changed');
   return {committed:backupContains(actual,game),value:actual};
  }finally{clearTimeout(timer);stop()}
 };
 const presenceStage=config.stageChat208r===true&&!local;
 const presenceConnection=createConnectionEpoch();
 db.onValue(db.ref(database,'.info/connected'),s=>presenceConnection.set(s.val()===true),()=>presenceConnection.set(false));
 instance.connection=fn=>db.onValue(db.ref(database,'.info/connected'),s=>fn(s.val()===true),()=>fn(false));
 instance.listenRoom=(room,fn,err)=>{if(!presenceStage)return db.onValue(db.query(db.ref(database,roomPath('rooms094',room)),db.orderByChild('updatedAt'),db.limitToLast(40)),s=>fn(s.val()||{}),err);const uid=owner(),epoch=presenceConnection.capture(),active=()=>presenceConnection.valid(epoch)&&au.currentUser?.uid===uid&&instance.sparkPilotAllowed;if(!STAGE_ROOMS.includes(room)||!active())throw Error('presence-unavailable');let stopped=false;const off=db.onValue(db.query(db.ref(database,roomPath('rooms094',room)),db.orderByChild('updatedAt'),db.limitToLast(40)),s=>{if(!stopped&&active())fn(s.val()||{});},e=>{if(!stopped)err?.(e)});return ()=>{stopped=true;off();}};
 instance.joinRoom=async function(room,key){let uid=owner(),r=db.ref(database,roomPath('rooms094',room)+'/'+(instance.roomsEnabled206&&room.includes('~')?uid:uid+'_'+key));let disc=db.onDisconnect(r);if(presenceStage){if(!STAGE_ROOMS.includes(room)||!/^[a-f0-9]{32}$/.test(key))throw Error('invalid-presence-room');return openPresence({uid,connection:presenceConnection,owner:()=>au.currentUser?.uid,allowed:()=>instance.sparkPilotAllowed,arm:()=>disc.remove(),write:p=>db.set(r,{...p,uid,updatedAt:db.serverTimestamp()}),remove:()=>db.remove(r),cancel:()=>disc.cancel()});}await disc.remove();return {async update(p){if(owner()!==uid)throw Error('account-changed');await db.set(r,{...p,uid,updatedAt:db.serverTimestamp()})},async leave(){await db.remove(r);await disc.cancel()}}};
 instance.chatAccess095=async()=>config.stageChat208r?false:spark.allowedFor(owner());
 instance.listenChat095=(room,fn,err)=>config.stageChat208r?(()=>{}):db.onValue(db.query(db.ref(database,roomPath('chat095',room)),db.orderByChild('at'),db.limitToLast(40)),s=>fn(s.val()||{}),err);
 instance.sendChat095=(room,nick,text)=>{if(config.stageChat208r)throw Error('legacy-chat-disabled');if(moderationEnabled193)return sendModerated193({kind:'public',room,text});const v=globalThis.FVChatSafety190.inspect(text,120);if(!v.ok)throw Error('unsafe-chat');return db.set(db.ref(database,roomPath('chat095',room)+'/'+owner()),{uid:owner(),nick,text:v.text,at:db.serverTimestamp()});};
 instance.reportChat095=(room,m)=>config.stageChat208r?Promise.reject(Error('legacy-chat-disabled')):moderationEnabled193?fn193('fvReport206',{target:m.uid,reason:'other',room}):db.set(db.ref(database,(room.startsWith('home:')?roomPath('chatReports095',room)+'/'+owner()+'/'+m.uid:'chatReports095/'+owner()+'/'+room+'/'+m.uid)),{uid:m.uid,nick:m.nick,text:m.text,at:m.at,reportedAt:db.serverTimestamp()});
 const hugOwner148=()=>{const uid=owner();if(!instance.sparkSocialHugs)throw Error('hugs-not-enabled');return uid};
 instance.readHug115=async target=>{const uid=hugOwner148();if(!validHugTarget148(uid,target))throw Error('invalid-target');const v=(await db.get(db.ref(database,'socialHugs148/'+target+'/'+uid))).val();if(hugOwner148()!==uid)throw Error('account-changed');return v};
 instance.sendHug098=async(target,nick)=>{const uid=hugOwner148();if(!validHugTarget148(uid,target))throw Error('invalid-target');const ref=db.ref(database,'socialHugs148/'+target+'/'+uid);await db.get(ref);if(hugOwner148()!==uid)throw Error('account-changed');const result=await db.runTransaction(ref,current=>{if(au.currentUser?.uid!==uid||!instance.sparkSocialHugs)return;return hugPayload148(current,nick,db.serverTimestamp())},{applyLocally:false});if(hugOwner148()!==uid||!result.committed)throw Error('hug-not-committed');return result.snapshot.val()};
 instance.listenHugs098=(fn,err)=>{const uid=hugOwner148();return db.onValue(db.query(db.ref(database,'socialHugs148/'+uid),db.orderByChild('at'),db.limitToLast(100)),s=>{if(instance.sparkSocialHugs&&au.currentUser?.uid===uid)fn(s.val()||{})},err)};
 const giftOwner149=()=>{const uid=owner();if(!instance.sparkSocialGifts)throw Error('gifts-not-enabled');return uid};
 instance.sendSocialGift149=async(target,nick,kind,wrap)=>{const uid=giftOwner149();if(!validGiftTarget149(uid,target))throw Error('invalid-target');const r=db.ref(database,'socialGifts149/'+target+'/'+uid);await db.get(r);if(giftOwner149()!==uid)throw Error('account-changed');const result=await db.runTransaction(r,current=>{if(au.currentUser?.uid!==uid||!instance.sparkSocialGifts)return;return giftPayload149(current,nick,kind,wrap,db.serverTimestamp())},{applyLocally:false});if(giftOwner149()!==uid||!result.committed)throw Error('gift-not-committed');return result.snapshot.val()};
 instance.openSocialGift149=async(sender,count)=>{const uid=giftOwner149();if(!validGiftTarget149(uid,sender))throw Error('invalid-target');const r=db.ref(database,'socialGifts149/'+uid+'/'+sender);await db.get(r);if(giftOwner149()!==uid)throw Error('account-changed');const result=await db.runTransaction(r,current=>{if(au.currentUser?.uid!==uid||!instance.sparkSocialGifts||!giftOpenDecision149(current,count))return;return {...current,opened:true}},{applyLocally:false});if(giftOwner149()!==uid||!result.committed)throw Error('gift-not-opened');return result.snapshot.val()};
 instance.listenSocialGifts149=(fn,err)=>{const uid=giftOwner149();return db.onValue(db.query(db.ref(database,'socialGifts149/'+uid),db.orderByChild('at'),db.limitToLast(100)),s=>{if(instance.sparkSocialGifts&&au.currentUser?.uid===uid)fn(s.val()||{})},err)};

 instance.transferWardrobe154=async (other,game,expected,details)=>{
  const uid=giftOwner149(),claim=details.claim===true;
  if(!claim&&/^(?:fur[0-3]|outfit[0-3]|vipGala206|royal204|diamond204)$/.test(details.item||'')){const [a,b]=await Promise.all([instance.readIdentity193(uid),instance.readIdentity193(other)]);if(!(a.vip203?.until>Date.now()&&b.vip203?.until>Date.now()))throw Error('vip-recipient-required');throw Error('vip-server-wallet-required');}
  if(!validGiftTarget149(uid,other))throw Error('invalid-target');
  const r=db.ref(database,'wardrobeGifts154/'+(claim?uid+'/'+other:other+'/'+uid));
  const [backupSnap,parcelSnap]=await Promise.all([db.get(backupRef(uid)),db.get(r)]);
  if(giftOwner149()!==uid)throw Error('account-changed');
  let current=backupSnap.val();if(backupTransactionDecision(current,expected,game)==='conflict'||revision154(current)!==revision154(expected)||sequence154(current)!==sequence154(expected))throw Error('backup-conflict');
  // Upgrade a legacy backup with a compare-and-swap before the first gift.
  if(!revision154(current)){const old=current;const upgraded=await db.runTransaction(backupRef(uid),v=>{if(au.currentUser?.uid!==uid||revision154(v)||backupTransactionDecision(v,old,game)==='conflict')return;return backup154(game,v,db.serverTimestamp())},{applyLocally:false});if(!upgraded.committed||giftOwner149()!==uid)throw Error('backup-conflict');current=upgraded.snapshot.val()}
  const parcel=parcelSnap.val();if(!claim&&parcel?.opened===true&&instance.raceNow156()-parcel.at<300000)throw Error('gift-cooldown');const op=claim?details.op:db.push(db.ref(database,'wardrobeGifts154/'+other+'/'+uid)).key;
  const next=transfer154({actor:uid,other,game,backup:current,parcel,stamp:db.serverTimestamp(),...details,op,claim});
  await db.update(db.ref(database),next.updates);
  if(owner()!==uid)throw Error('account-changed');
  return {item:next.item,backup:next.backup,parcel:next.parcel};
 };
 instance.listenWardrobe154=(fn,err)=>{const uid=giftOwner149();return db.onValue(db.query(db.ref(database,'wardrobeGifts154/'+uid),db.orderByChild('at'),db.limitToLast(100)),s=>{if(instance.sparkSocialGifts&&au.currentUser?.uid===uid)fn(s.val()||{})},err)};
 instance.reportPlayer098=(target,reason,room,privateReport=false)=>moderationEnabled193?fn193('fvReport206',{target,reason,room,private:privateReport}):db.set(db.ref(database,'playerReports098/'+owner()+'/'+target),{reason,room:room.startsWith('home:')?'home':room,at:db.serverTimestamp()});
 instance.block098=(target,on)=>db.set(db.ref(database,'blocks098/'+owner()+'/'+target),on?true:null);
 instance.publishHome098=async v=>{const uid=owner();if(!instance.sparkHomeVisits)throw Error('home-not-enabled');await db.set(db.ref(database,'homes098/'+uid),v===null?null:homeSnapshot150(v));if(owner()!==uid)throw Error('account-changed')};
 instance.readHome098=async target=>{const uid=owner();if(!instance.sparkHomeVisits||!validHomeTarget150(target))throw Error('home-not-enabled');const v=(await db.get(db.ref(database,'homes098/'+target))).val();if(owner()!==uid||!instance.sparkHomeVisits)throw Error('account-changed');return v===null?null:homeSnapshot150(v)};

 instance.listenOnline099=(fn,err)=>db.onValue(db.query(db.ref(database,'online099'),db.orderByChild('at'),db.limitToLast(60)),s=>fn(s.val()||{}),err);
 instance.joinOnline099=async key=>{const uid=owner(),r=db.ref(database,'online099/'+uid+'_'+key),disc=db.onDisconnect(r);await disc.remove();return {async update(){if(owner()!==uid)throw Error('account changed');await db.set(r,{uid,at:db.serverTimestamp()})},async leave(){await db.remove(r);await disc.cancel()}}};
 instance.listenFriends099=(field,fn,err)=>db.onValue(db.query(db.ref(database,'friendLinks099'),db.orderByChild(field),db.equalTo(owner()),db.limitToLast(100)),s=>fn(s.val()||{}),err);
 instance.requestFriend099=(target,senderNick,recipientNick)=>db.set(db.ref(database,'friendLinks099/'+owner()+'_'+target),{sender:owner(),recipient:target,senderNick,recipientNick,status:'pending',at:db.serverTimestamp()});
 instance.respondFriend099=(key,accept)=>accept?db.update(db.ref(database,'friendLinks099/'+key),{status:'accepted'}):db.remove(db.ref(database,'friendLinks099/'+key));
 instance.publishProfile100=v=>db.set(db.ref(database,'friendProfiles100/'+owner()),v);
 instance.readProfile100=async uid=>(await db.get(db.ref(database,'friendProfiles100/'+uid))).val();
 instance.listenLeaderboard101=(fn,err)=>db.onValue(db.query(db.ref(database,'leaderboard101'),db.orderByChild('score'),db.limitToLast(100)),s=>fn(s.val()||{}),err);
 instance.publishLeaderboard101=v=>db.set(db.ref(database,'leaderboard101/'+owner()),{...v,updatedAt:db.serverTimestamp()});

 instance.removeLeaderboard102=()=>db.remove(db.ref(database,'leaderboard101/'+owner()));
 const galleryOwner151=()=>{const uid=owner();if(!instance.sparkPublicGallery)throw Error('gallery-not-enabled');return uid};
 instance.readOwnCreative159=async kind=>{const uid=galleryOwner151();const snap=await db.get(db.ref(database,'creative151/'+slot151(uid,kind)));if(galleryOwner151()!==uid)throw Error('account-changed');return snap.val()};
 instance.readCreative110=async()=>{const uid=galleryOwner151();const [feed,...own]=await Promise.allSettled([db.get(db.query(db.ref(database,'creative151'),db.orderByChild('at'),db.limitToLast(20))),...['movies','looks'].map(k=>db.get(db.ref(database,'creative151/'+slot151(uid,k))))]);if(galleryOwner151()!==uid)throw Error('account-changed');if(feed.status==='rejected'&&own.every(r=>r.status==='rejected'))throw feed.reason;const rows=feed.status==='fulfilled'?(feed.value.val()||{}):{};for(const r of own)if(r.status==='fulfilled'&&r.value.exists())rows[r.value.key]=r.value.val();return rows};
 instance.publishCreative110=async(key,v)=>{const uid=galleryOwner151();await db.set(db.ref(database,'creative151/'+key),{...envelope151(uid,key,v),at:db.serverTimestamp()});if(galleryOwner151()!==uid)throw Error('account-changed')};
 instance.removeCreative110=async(key)=>{const uid=owner();if(!instance.sparkPublicGallery||!['movies','looks'].some(k=>slot151(uid,k)===key))throw Error('invalid-slot');await db.remove(db.ref(database,'creative151/'+key));if(owner()!==uid)throw Error('account-changed')};

 // Friend-only direct messages: bounded reads, authenticated sender, atomic rate marker.
 const dmParts155=(key,target)=>{const uid=owner();if(!instance.sparkPilotAllowed||typeof target!=='string'||! /^[A-Za-z0-9_-]{1,128}$/.test(target)||target===uid||![uid+'_'+target,target+'_'+uid].includes(key))throw Error('invalid-conversation');return {uid,path:'private155/'+key}};
 instance.listenPrivate155=(key,target,fn,err)=>{const {uid,path}=dmParts155(key,target),stops=[];try{for(const sender of [uid,target])stops.push(db.onValue(db.query(db.ref(database,path+'/'+sender+'/messages'),db.orderByChild('at'),db.limitToLast(30)),s=>{if(au.currentUser?.uid===uid&&instance.sparkPilotAllowed)fn(sender,s.val()||{})},err));}catch(e){stops.forEach(f=>f());throw e}return ()=>stops.forEach(f=>f())};
 instance.listenMeet157=(key,target,fn,err)=>{const {uid,path}=dmParts155(key,target);return db.onValue(db.query(db.ref(database,path+'/'+target+'/messages'),db.orderByChild('at'),db.limitToLast(12)),s=>{if(au.currentUser?.uid===uid&&instance.sparkPilotAllowed)fn(s.val()||{})},err)};
 const sendPrivateRaw190=async(key,target,text,returnTime=false)=>{const {uid,path}=dmParts155(key,target);if(typeof text!=='string'||!text.trim()||text.length>240)throw Error('invalid-message');const r=db.ref(database,path+'/'+uid),id=db.push(db.child(r,'messages')).key;await db.update(r,{['messages/'+id]:{sender:uid,text:text.trim(),at:db.serverTimestamp()},last:{id,at:db.serverTimestamp()}});if(au.currentUser?.uid!==uid)throw Error('account-changed');if(returnTime){try{const snap=await db.get(db.query(db.child(r,'messages'),db.orderByChild('at'),db.limitToLast(12)));return snap.val()?.[id]?.at??instance.raceNow156()}catch{return instance.raceNow156()}}};
 instance.sendPrivate155=async(key,target,text)=>{if(config.stageChat208r)throw Error('legacy-chat-disabled');if(moderationEnabled193)return sendModerated193({kind:'private',key,target,text});const v=globalThis.FVChatSafety190.inspect(text,240);if(!v.ok)throw Error('unsafe-chat');return sendPrivateRaw190(key,target,v.text)};
 instance.sendSignal190=async(key,target,text,returnTime=false)=>{if(config.stageChat208r)throw Error('legacy-chat-disabled');if(moderationEnabled193){const at=await sendModerated193({kind:'signal',key,target,text});return returnTime?at:undefined}if(!globalThis.FVChatSafety190.signal(text))throw Error('invalid-signal');return sendPrivateRaw190(key,target,text,returnTime)};

 // Friend racing: one room per host, expiring invitations, independent driver writes.
 let serverOffset156=0;db.onValue(db.ref(database,'.info/serverTimeOffset'),s=>{serverOffset156=Number(s.val())||0});
 instance.raceNow156=()=>Date.now()+serverOffset156;
 const raceId156=v=>{if(typeof v!=='string'||! /^[A-Za-z0-9_-]{1,128}$/.test(v))throw Error('invalid-race-id');return v};
 const raceRef156=(host,tail='')=>db.ref(database,'raceRooms156/'+raceId156(host)+(tail?'/'+tail:''));
 const inviteRef156=(guest,host)=>db.ref(database,'raceInvites156/'+raceId156(guest)+'/'+raceId156(host));
 const raceOwner156=()=>{const uid=owner();if(!instance.sparkPilotAllowed)throw Error('race-unavailable');return uid};
 instance.createRace156=async(friends,track)=>{const uid=raceOwner156();if(!Array.isArray(friends)||friends.length<1||friends.length>2||![0,1].includes(track))throw Error('invalid-roster');const ids=friends.map(f=>raceId156(f.id));if(ids.includes(uid)||new Set(ids).size!==ids.length)throw Error('invalid-roster');for(const f of friends)raceId156(f.key);const round=db.push(db.ref(database,'raceRooms156')).key,meta={round,created:db.serverTimestamp(),a:ids[0],b:ids[1]||'',la:friends[0].key,lb:friends[1]?.key||'',track};const previous=(await db.get(raceRef156(uid))).val();if(owner()!==uid)throw Error('account-changed');if(previous?.meta)await db.remove(raceRef156(uid));const prior=await Promise.all(ids.map(id=>db.get(inviteRef156(id,uid))));const wait=Math.max(0,...prior.map(s=>10000-(instance.raceNow156()-(s.val()?.at||0))));if(wait>0)await new Promise(r=>setTimeout(r,Math.min(10500,wait+200)));if(owner()!==uid)throw Error('account-changed');await db.set(raceRef156(uid),{meta});try{const updates={};for(const id of ids)updates['raceInvites156/'+id+'/'+uid]={round,track,at:db.serverTimestamp(),status:'pending'};await db.update(db.ref(database),updates)}catch(e){if(au.currentUser?.uid===uid)await db.remove(raceRef156(uid)).catch(()=>{});throw e}if(owner()!==uid)throw Error('account-changed');return meta};
 instance.listenRaceInvites156=(fn,err)=>{const uid=raceOwner156();return db.onValue(db.query(db.ref(database,'raceInvites156/'+uid),db.orderByChild('at'),db.limitToLast(20)),s=>{if(au.currentUser?.uid===uid)fn(s.val()||{})},err)};
 instance.readRaceInvite156=async(guest,host)=>{raceOwner156();return (await db.get(inviteRef156(guest,host))).val()};
 instance.respondRace156=async(host,v,status)=>{const uid=raceOwner156();if(!['accepted','declined'].includes(status))throw Error('invalid-response');await db.runTransaction(inviteRef156(uid,host),cur=>cur?.round===v.round&&cur.status==='pending'?{...cur,status}:undefined,{applyLocally:false}).then(r=>{if(!r.committed)throw Error('expired')})};
 instance.readRace156=async host=>{raceOwner156();return (await db.get(raceRef156(host))).val()};
 instance.listenRace156=(host,fn,err)=>{const uid=raceOwner156();return db.onValue(raceRef156(host),s=>{if(au.currentUser?.uid===uid)fn(s.val())},err)};
 instance.startRace156=async(host,round)=>{if(raceOwner156()!==host)throw Error('host-only');await db.set(raceRef156(host,'start'),{round,at:db.serverTimestamp()})};
 instance.cancelRace156=async host=>{if(raceOwner156()!==host)throw Error('host-only');await db.remove(raceRef156(host))};
 instance.writeRace156=async(host,round,packet)=>{const uid=raceOwner156();await db.set(raceRef156(host,'players/'+uid),{...packet,round,at:db.serverTimestamp()})};

 return instance;
}
