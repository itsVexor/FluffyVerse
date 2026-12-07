// Firebase owns the TOTP secret and verification. No secret/code is sent to our API or stored locally.
export function askTotp({title,description,secret='',hints=[]}){
 return new Promise(resolve=>{
  const d=document.createElement('dialog');d.className='fv-totp-dialog';d.dataset.fvMfa='true';
  d.style.cssText='max-width:min(420px,90vw);border:1px solid #ba8dd9;border-radius:20px;padding:24px;color:#fff4fb;background:#30213f;box-shadow:0 20px 70px #100a1bb0;font:15px/1.5 system-ui';
  const add=(tag,text,parent=d)=>{const e=document.createElement(tag);if(text)e.textContent=text;parent.append(e);return e;};
  add('h2',title);add('p',description);
  if(secret){add('p','Dodaj klucz ręcznie w aplikacji Authenticator (typ: czasowy / TOTP). Nie udostępniaj go.');const key=add('code',secret);key.style.cssText='display:block;overflow-wrap:anywhere;user-select:all;padding:12px;background:#1f152b;border-radius:8px';}
  const f=add('form','');f.method='dialog';let selection=null;
  if(hints.length){const l=add('label','Authenticator / urządzenie',f);selection=add('select','',l);for(const h of hints){const o=add('option',h.displayName||'Authenticator',selection);o.value=h.uid;}selection.style.cssText='display:block;width:100%;margin:8px 0;padding:8px';}
  const label=add('label','Kod 6-cyfrowy / 6-digit code',f);const code=add('input','',label);code.type='text';code.inputMode='numeric';code.autocomplete='one-time-code';code.maxLength=6;code.pattern='[0-9]{6}';code.required=true;code.style.cssText='display:block;box-sizing:border-box;width:100%;padding:12px;font-size:20px;letter-spacing:5px;margin:8px 0 16px';
  const cancel=add('button','Anuluj / Cancel',f);cancel.type='button';cancel.style.cssText='padding:10px;margin-right:8px';cancel.onclick=()=>d.close('cancel');
  const ok=add('button','Potwierdź / Verify',f);ok.type='submit';ok.value='ok';ok.style.cssText='padding:10px;background:#e6b7ef;color:#30213f;border:0;border-radius:8px';
  let result=null;f.onsubmit=e=>{e.preventDefault();if(!/^[0-9]{6}$/.test(code.value))return;result={code:code.value,uid:selection?.value};d.close('ok');};
  d.addEventListener('close',()=>{const out=d.returnValue==='ok'?result:null;code.value='';d.replaceChildren();d.remove();resolve(out);},{once:true});document.body.append(d);d.showModal();code.focus();
 });
}
export async function signInTotp(A,auth,fn,ask=askTotp){
 try{return await fn();}catch(e){if(e.code!=='auth/multi-factor-auth-required')throw e;
  const resolver=A.getMultiFactorResolver(auth,e),hints=resolver.hints.filter(h=>h.factorId===A.TotpMultiFactorGenerator.FACTOR_ID);
  if(!hints.length)throw Error('staff-mfa-unsupported');
  const a=await ask({title:'Weryfikacja 2FA / Two-step verification',description:'Wpisz aktualny kod z aplikacji Authenticator. / Enter your current authenticator code.',hints});
  if(!a)throw Error('staff-mfa-cancelled');if(!hints.some(h=>h.uid===a.uid)||!/^[0-9]{6}$/.test(a.code))throw Error('staff-mfa-invalid');
  return await resolver.resolveSignIn(A.TotpMultiFactorGenerator.assertionForSignIn(a.uid,a.code));
 }
}
export async function enrollTotp(A,user,ask=askTotp){
 const m=A.multiFactor(user);const secret=await A.TotpMultiFactorGenerator.generateSecret(await m.getSession());
 const a=await ask({title:'Konfiguracja 2FA / Set up 2FA',description:'Dodaj nowe konto FluffyVerse Stage w aplikacji uwierzytelniającej.',secret:secret.secretKey});
 if(!a)return false;if(!/^[0-9]{6}$/.test(a.code))throw Error('staff-mfa-invalid');
 await m.enroll(A.TotpMultiFactorGenerator.assertionForEnrollment(secret,a.code),'FluffyVerse Stage');return true;
}
