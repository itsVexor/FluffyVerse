const base='https://www.gstatic.com/firebasejs/11.10.0/';
let instance;
export async function connect(){
 if(instance)return instance;
 const config=window.FLuffyFirebaseConfig;
 if(!config?.apiKey||!config?.authDomain||!config?.projectId||!config?.appId)throw Error('not-configured');
 const [app,auth,db]=await Promise.all([import(base+'firebase-app.js'),import(base+'firebase-auth.js'),import(base+'firebase-database.js')]);
 const a=app.initializeApp(config,'fluffyverse'), au=auth.getAuth(a);
 await auth.setPersistence(au,auth.browserSessionPersistence);
 await au.authStateReady();
 instance={auth:au, get user(){return au.currentUser}, async register(email,password){const r=await auth.createUserWithEmailAndPassword(au,email,password);return r.user},async login(email,password){return (await auth.signInWithEmailAndPassword(au,email,password)).user},async google(){return (await auth.signInWithPopup(au,new auth.GoogleAuthProvider())).user},async reset(email){await auth.sendPasswordResetEmail(au,email)},async logout(){await auth.signOut(au)}, watch(fn){return auth.onAuthStateChanged(au,fn)},async backup(json){if(!au.currentUser||!config.databaseURL)throw Error('database-unavailable');await db.set(db.ref(db.getDatabase(a),'users/'+au.currentUser.uid+'/backup'),{schema:1,game:json,updatedAt:db.serverTimestamp()})},async retrieve(){if(!au.currentUser||!config.databaseURL)throw Error('database-unavailable');return (await db.get(db.ref(db.getDatabase(a),'users/'+au.currentUser.uid+'/backup'))).val()}};
 return instance;
}
