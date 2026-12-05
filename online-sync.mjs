// Pure helpers, also used by the local tests. A mismatch never silently replaces progress.
// A timestamp-only change is not a change to the saved game.
export function sameBackupContent(a,b){
 if(a===null||b===null)return a===b;
 return !!a&&!!b&&a.schema===1&&b.schema===1&&typeof a.game==='string'&&a.game===b.game && (a.revision154||0)===(b.revision154||0) && (a.giftSeq154||0)===(b.giftSeq154||0);
}
export function backupContains(backup,game){return !!backup&&backup.schema===1&&typeof game==='string'&&backup.game===game;}
export function syncDecision(local, cloud, base){
 if(!cloud)return 'upload';
 if(backupContains(cloud,local))return 'same';
 if(base && sameBackupContent(base,cloud))return 'upload';
 return 'conflict';
}
// Abort instead of overwriting if a different device has changed the game.
export function backupTransactionDecision(current,expected,game){
 if(backupContains(current,game))return 'same';
 return sameBackupContent(current,expected)?'write':'conflict';
}
export function validNick(n){return typeof n==='string' && /^[A-Za-z0-9_]{3,18}$/.test(n)}
export const lookKeys=['species','fur','hair','eye','hairStyle','ears87','mouth87','tail92','marked','accessory','outfit','face82','pattern82'];
export function publicLook(p){return Object.fromEntries(lookKeys.map(k=>[k,Math.max(0,Math.min(99,Math.floor(Number(p[k])||0)))]))}
