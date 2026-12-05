export const furnitureKeys150=Object.freeze(['pouf','bed','shelf','cushion','plant','lamp','rug','table','toy']);
const integer=(n,min,max)=>Number.isInteger(n)&&n>=min&&n<=max;
export const validHomeTarget150=uid=>typeof uid==='string'&&/^[A-Za-z0-9_-]{1,128}$/.test(uid);
export function homeSnapshot150(v){
 if(!v||v.shared!==true)throw Error('invalid-home');
 const out={shared:true};for(const k of ['wall','floor','bedding']){if(!integer(v[k],0,3))throw Error('invalid-color');out[k]=v[k]}
 for(const k of furnitureKeys150){if(typeof v[k]!=='boolean')throw Error('invalid-furniture');out[k]=v[k]}
 for(const k of furnitureKeys150){const p=v.layout102?.[k];if(!out[k]||p==null)continue;if(!integer(p.x,90,910)||!integer(p.y,140,505))throw Error('invalid-position');(out.layout102??={})[k]={x:p.x,y:p.y};}
 return out;
}
