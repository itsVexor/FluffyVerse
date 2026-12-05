// Free social keepsakes only; no coins, XP or paid inventory.
import {validHugTarget148} from './social-hugs148.mjs';
export const validGiftTarget149=validHugTarget148;
export const kinds149=['heart','star','flower'];
export function giftPayload149(current,nick,kind,wrap,stamp){
 if(typeof nick!=='string'||!/^[A-Za-z0-9_]{3,18}$/.test(nick)||!kinds149.includes(kind)||!Number.isInteger(wrap)||wrap<0||wrap>4)return;
 if(current!=null&&(current.opened!==true||!Number.isSafeInteger(current.count)||current.count<1||current.count>=1000000))return;
 return {nick,kind,wrap,at:stamp,count:current==null?1:current.count+1,opened:false};
}
export function giftOpenDecision149(current,count){return !!current&&Number.isSafeInteger(count)&&current.count===count&&current.opened===false;}
