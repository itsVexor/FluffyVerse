// Spark: atomic transfer of ordinary in-game wardrobe items (legacy, client-owned economy).
export const clothing154=Object.freeze({bow:'accessory',star:'accessory',hoodie:'outfit',scarf:'outfit',vest:'outfit',jacket18:'outfit',cape18:'outfit'});
export const validItem154=id=>typeof id==='string'&&Object.hasOwn(clothing154,id);
export const validUid154=id=>typeof id==='string'&&/^[A-Za-z0-9_-]{1,128}$/.test(id);
export const revision154=b=>Number.isSafeInteger(b?.revision154)&&b.revision154>=0?b.revision154:0;
export const sequence154=b=>Number.isSafeInteger(b?.giftSeq154)&&b.giftSeq154>=0?b.giftSeq154:0;
export function backup154(game,current,stamp,op){
 if(typeof game!=='string'||game.length>150000)throw Error('invalid-backup');
 const value={schema:1,game,updatedAt:stamp,revision154:revision154(current)+1,giftSeq154:sequence154(current)+(op?1:0)};
 if(op)value.giftOp154=op;
 return value;
}
export function inventory154(state,id,claim=false){
 if(!validItem154(id)||!Array.isArray(state?.owned))throw Error('invalid-item');
 const owned=state.owned.includes(id),worn=[state,...(Array.isArray(state.teamPets)?state.teamPets:[])].some(p=>p?.[clothing154[id]]===id);
 if(claim){if(owned||worn)throw Error('already-owned');return {...state,owned:[...state.owned,id]};}
 if(!owned||worn)throw Error('not-transferable');
 const key=clothing154[id],strip=p=>p?.[key]===id?{...p,[key]:'none'}:p;
 const next={...strip(state),owned:state.owned.filter(v=>v!==id)};if(Array.isArray(state.teamPets))next.teamPets=state.teamPets.map(strip);return next;
}
export function transfer154({actor,other,game,backup,parcel,item,wrap,nick,op,claim=false,stamp}){
 if(!validUid154(actor)||!validUid154(other)||actor===other)throw Error('invalid-target');
 const state=JSON.parse(game);let entry;
 if(claim){if(!parcel||parcel.opened!==false||parcel.op!==op||!validItem154(parcel.item))throw Error('parcel-unavailable');item=parcel.item;entry={...parcel,opened:true};}
 else {if(!/^[A-Za-z0-9_]{3,18}$/.test(nick)||!Number.isInteger(wrap)||wrap<0||wrap>4||!/^[-A-Za-z0-9_]{16,40}$/.test(op)||!validItem154(item))throw Error('invalid-gift');if(parcel&&parcel.opened!==true)throw Error('pending-parcel');entry={nick,item,wrap,op,at:stamp,opened:false};}
 const next=inventory154(state,item,claim),nextGame=JSON.stringify(next),marker=(claim?'claim:':'send:')+other+':'+op;
 const nextBackup=backup154(nextGame,backup,stamp,marker),path='wardrobeGifts154/'+(claim?actor+'/'+other:other+'/'+actor);
 return {item,backup:nextBackup,parcel:entry,updates:{['users/'+actor+'/backup']:nextBackup,[path]:entry}};
}
