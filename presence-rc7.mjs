// RC7 Stage presence: one ephemeral session per connection/room, never a global online count.
export const STAGE_ROOMS=Object.freeze(['plaza','garden','club','mall','gym','shop','lake','forest','cave','meadow','gallery']);
export const HEARTBEAT_MS=15000, STALE_MS=45000, MOVE_MS=1000;
const idOK=v=>typeof v==='string'&&/^[A-Za-z0-9_-]{1,128}$/.test(v);
export function shouldPublish({signature,lastSignature,now,lastPush}){
 return now-lastPush>=HEARTBEAT_MS||(signature!==lastSignature&&now-lastPush>=MOVE_MS);
}
export function visiblePlayers(rows,{uid,blocked={},now}){
 const result=Object.create(null),seen=new Set();
 const entries=Object.entries(rows&&typeof rows==='object'?rows:{}).filter(([key,p])=>p&&idOK(p.uid)&&key.startsWith(p.uid+'_')&&p.uid!==uid&&!Object.hasOwn(blocked||{},p.uid)&&typeof p.nick==='string'&&/^[A-Za-z0-9_]{3,18}$/.test(p.nick)&&Number.isFinite(p.updatedAt)&&p.updatedAt<=now+5000&&now-p.updatedAt<=STALE_MS&&Number.isFinite(p.x)&&p.x>=0&&p.x<=1&&Number.isFinite(p.y)&&p.y>=.55&&p.y<=.9);
 entries.sort((a,b)=>b[1].updatedAt-a[1].updatedAt||a[0].localeCompare(b[0]));
 for(const [key,p] of entries){if(seen.has(p.uid))continue;seen.add(p.uid);result[key]=p;}
 return result;
}
// Caller supplies Firebase operations. A connection epoch invalidates pending writes/listeners.
export function createConnectionEpoch(){let connected=false,epoch=0;return {set(v){v=v===true;if(v!==connected){connected=v;epoch++;}},get connected(){return connected;},capture(){return epoch;},valid(token){return connected&&epoch===token;}};}
export async function openPresence({uid,connection,owner,allowed,arm,write,remove,cancel}){
 const epoch=connection.capture();let closed=false;
 const active=()=>!closed&&connection.valid(epoch)&&owner()===uid&&allowed();
 if(!active())throw Error('presence-unavailable');
 await arm(); // install onDisconnect cleanup before first write
 if(!active())throw Error('presence-stale');
 return {async update(p){if(!active())throw Error('presence-stale');await write(p);if(!active())throw Error('presence-stale');},async leave(){if(closed)return;closed=true; // never queue a removal across reconnect; onDisconnect or expiry handles it
 if(!connection.valid(epoch)||owner()!==uid)return;
 await remove();if(connection.valid(epoch)&&owner()===uid)await cancel();}};
}
export function roomStatus({connected,ack,snapshot,count,lang='pl'}){
 const pl=lang==='pl';if(!connected)return pl?'Brak połączenia':'Disconnected';
 if(!ack||!snapshot)return pl?'Łączenie ze światem…':'Connecting to world…';
 return (pl?'W tej lokacji: ':'In this location: ')+(Math.max(0,count)+1);
}
