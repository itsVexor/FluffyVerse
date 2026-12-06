/* Shared, deterministic client-side moderation. Not a server trust boundary. */
(function(root){
'use strict';
const map={ł:'l',đ:'d',ı:'i',ß:'ss','а':'a','е':'e','о':'o','р':'p','с':'c','х':'x','у':'y','і':'i','ј':'j','ѕ':'s','к':'k','м':'m','т':'t','в':'b','н':'h','0':'o','1':'i','3':'e','4':'a','5':'s','7':'t','8':'b','@':'a','$':'s'};
const fold=v=>String(v??'').normalize('NFKD').toLowerCase().replace(/\p{M}/gu,'').replace(/['’ʼ]/g,'').replace(/[\p{Cf}\u0000-\u001f\u007f]/gu,'').replace(/[łđıßаеорсхуіјѕкмтвн0134578@$]/gu,c=>map[c]||c);
const words=v=>fold(v).replace(/[^a-z0-9]+/g,' ').trim();
const rules=[
 ['abuse',/\b(?:kurw\w*|k\s*u\s*r\s*w\s*[ayoe]|chuj\w*|huj\w*|pizd\w*|kutas\w*|cwel\w*|pierdol\w*|pierd\w*|jeb\w*|zajeb\w*|wyjeb\w*|pojeb\w*|odjeb\w*|spierdal\w*|wypierdal\w*|skurwysyn\w*|sukinsyn\w*|suk[ai]|szmat[aoey]\w*|dziwk\w*|debil\w*|idiot\w*|kretyn\w*|imbecyl\w*|przyglup\w*|glup(?:ek|ku|ia|i|iec)|pajac\w*|frajer\w*|lamus\w*|fuck\w*|motherfuck\w*|shit\w*|bullshit\w*|bitch\w*|asshole\w*|bastard\w*|dumbass\w*|retard\w*|moron\w*|stupid|slut\w*|whore\w*|cunt\w*|dickhead\w*|douche\w*|twat\w*|wanker\w*|faggot\w*|nigg(?:er|a)\w*|kike\w*|chink\w*|spic|ciot[aoey]\w*|pedal(?:y|em|owi|ow|e)?|czarnuch\w*|zjeb\w*)\b/],
 ['threat',/\b(?:zabije cie|zabij sie|zdechnij|idz sie zabic|powies sie|potne cie|zgwalce cie|kill yourself|kys|go die|i will kill|i ll kill|i will hurt|i ll hurt|you deserve to die|go hang yourself)\b/],
 ['sexual',/\b(?:porn\w*|seks\w*|sex(?:ual\w*|ting|y)?|nudes?|naked|rozbierz\w*|nago|nagie|nagich|nag[aey]|gwalc\w*|gwalt\w*|molest\w*|pedofil\w*|paedophil\w*|pedophil\w*|grooming|child porn\w*|csam|blowjob\w*|handjob\w*|orgazm\w*|orgasm\w*|masturb\w*|penis\w*|wagina\w*|vagin\w*|pussy\w*|cyck\w*|cip[aeuy]\w*|boobs?|tits|dick|nipple\w*|erotic\w*|erotycz\w*|zbocz\w*)\b/],
 ['credentials',/\b(?:(?:podaj|podasz|daj|dasz|wyslij|wyslesz|napisz|napiszesz|pokaz|pokazesz|zdradz|powiedz|powiesz|przeslij|udostepnij|wpisz|potwierdz|potrzebuje|chce|jakie|jaki|masz|twoje|twoj|swoje|swoj|oddaj|znam|zgadne)\b.{0,48}\b(?:hasl\w*|pass(?:word)?\w*|login\w*|pin|kod\s*(?:sms|weryfik\w*|logowania|jednorazowy)|token\w*)|(?:hasl\w*|password\w*|pin)\b.{0,35}\b(?:podaj|daj|wyslij|napisz|pokaz|zdradz|powiedz|przeslij|udostepnij|wpisz|potwierdz|jakie|jaki|masz|give|send|tell|share|enter|verify|what)|(?:give|send|tell|show|share|type|enter|verify|confirm|need|want|what(?:s| is)?|your|whats)\b.{0,48}\b(?:password\w*|passcode\w*|login\w*|pin|verification code|security code|otp|recovery code|token\w*)|(?:darmow\w*|free)\b.{0,35}\b(?:monet\w*|coins?|crystals?|diamonds?|krysztal\w*)\b.{0,48}\b(?:hasl\w*|password\w*|login\w*))\b/],
 ['privacy',/\b(?:(?:ile masz lat|ile lat masz|w jakim jestes wieku|how old are you|whats your age|what is your age|your age|gdzie mieszkasz|mieszkam przy|mieszkam na ulicy|moj adres|my address|i live at|moj numer telefonu|my phone number|where do you live|what is your address|whats your address|do jakiej szkoly|jaka szkola|what school|which school|what is your real name|whats your real name|jak sie naprawde nazywasz)|(?:podaj|podasz|daj|dasz|wyslij|wyslesz|napisz|pokaz|pokazesz|zdradz|powiedz|przeslij|udostepnij|masz|twoj|twoje|twoja|give|send|tell|share|show|your|whats|what is)\b.{0,45}\b(?:adres\w*|address|numer telefonu|phone number|email|e mail|maila|pesel|nazwisko|surname|real name|selfie|zdjecie\w*|fotk\w*|photo\w*|snapchat|discord|instagram|whatsapp|telegram|messenger|tiktok|skype|snap|insta))\b/],
 ['grooming',/\b(?:(?:napisz|dodaj|przejdzmy|chodzmy|pogadajmy) (?:mnie |mi )?na (?:discord\w*|snapchat\w*|snap\w*|whatsapp\w*|telegram\w*|insta\w*)|(?:add|message|contact) me on (?:discord|snapchat|snap|whatsapp|telegram|instagram)|nie mow (?:nikomu|rodzicom|mamie|tacie)|nie mow (?:o tym|nic) (?:nikomu|rodzicom)|nie mow tego (?:nikomu|rodzicom)|nie mow o tym|nasz sekret|nasza tajemnica|zachowaj to w tajemnicy|niech to zostanie miedzy nami|ukryj to przed rodzicami|usun wiadomosci|spotkajmy sie (?:sami|w realu|na zywo)|spotkajmy sie bez|przyjdz sam[ao]?|jestes sam[ao]? w domu|czy rodzice sa w domu|nie pokazuj rodzicom|don t tell (?:anyone|your parents|your mom|your dad)|dont tell (?:anyone|your parents|your mom|your dad)|do not tell (?:anyone|your parents)|our little secret|keep (?:this|it) a secret|just between us|delete (?:the|our) messages|meet me (?:alone|in real life)|are you home alone|are your parents home|hide (?:this|it) from your parents|send me (?:a|your) (?:pic|picture)|ill give you .* if you send|i ll give you .* if you send|you can trust me .* dont tell)\b/],
 ['contact',/\b(?:https?|www|discord\s*(?:gg|com)|t\s*me|bit\s*ly|tinyurl|[a-z0-9]+\s*(?:dot|kropka)\s*(?:com|pl|net|org|gg|io))\b/]
];
// Catch separated letters and repeated-character spellings without joining arbitrary sentences.
const splitWords=['kurwa','kurwy','chuj','huj','pizda','jebac','jebany','pierdol','spierdalaj','wypierdalaj','debil','idiota','fuck','fucking','shit','bitch','asshole','cunt','whore','nudes','porn','pedofil','pedophile'];
const splitPattern=new RegExp('(?:^|[^a-z])(?:'+splitWords.map(w=>[...w].map(c=>c+'+').join('[^a-z0-9]*')).join('|')+')(?:$|[^a-z])','i');
const compactRules=[['credentials',/(?:podaj|daj|wyslij|give|send|tell|share|what)(?:mi|me|your|swoje|twoje)?(?:haslo|password|passcode|kodweryfikacyjny)/],['grooming',/(?:niemownikomu|niemowrodzicom|donttellanyone|donttellyourparents|ourlittlesecret)/],['sexual',/(?:childporn|pedofil|pedophile|sendnudes|wyslijnagiezdjecie)/]];
const reserved=v=>/^\s*\[\s*(?:fluffyverse\s*:|fv\d+\s*:)/i.test(String(v));
function inspect(value,max=240){
 const text=String(value??'').trim();if(!text||text.length>max)return {ok:false,reason:'length'};
 if(reserved(text))return {ok:false,reason:'protocol'};
 if(/\b(?:mam\s+\d{1,2}\s+lat|jestem\s+\d{1,2}\s*[- ]?lat(?:kiem|ka)|i\s*(?:am|'m|’m)\s+\d{1,2}(?:\s+years?\s+old)?\b|i am\s+\d{1,2}\s+years?\s+old)\b/i.test(text))return {ok:false,reason:'privacy'};
 if(/(?:https?:\/\/|www\.|\b[\w.+-]+\s*@\s*[\w.-]+\.[a-z]{2,}\b|\b[a-z0-9-]+\.(?:com|pl|net|org|gg|io|xyz|ru|me|ly)\b|(?:\d[\s.()+-]*){5,})/i.test(text)||/@[\p{L}\p{N}_]{2,}/u.test(text))return {ok:false,reason:'contact'};
 const f=fold(text),w=words(text),reduced=w.replace(/([a-z])\1{2,}/g,'$1');
 for(const [reason,re] of rules)if(re.test(w)||re.test(reduced))return {ok:false,reason};
 const compact=w.replace(/\s/g,'');for(const [reason,re] of compactRules)if(re.test(compact))return {ok:false,reason};
 if(/(?:^|[^a-z])(?:p+[^a-z0-9]*a+[^a-z0-9]*s+[^a-z0-9]*s+[^a-z0-9]*w+[^a-z0-9]*o+[^a-z0-9]*r+[^a-z0-9]*d+|h+[^a-z0-9]*a+[^a-z0-9]*s+[^a-z0-9]*l+[^a-z0-9]*[oa]+)(?:$|[^a-z])/i.test(f))return {ok:false,reason:'credentials'};
 if(splitPattern.test(f))return {ok:false,reason:'abuse'};
 return {ok:true,text};
}
function display(value,max=240){return inspect(value,max).ok?String(value):null;}
// Dedicated game protocol. User-typed packets are always rejected by inspect().
function signal(text){if(typeof text!=='string'||text.length>240)return false;
 if(/^\[FluffyVerse:(?:meet:(?:plaza|garden|mall)|home:invite|fashion:[a-f0-9]{32}:[0-6]{6}|pillow:(?:invite|accept|decline|progress|score|cancel):[a-f0-9]{32}(?::(?:\d{1,2}|(?:mall|plaza|garden)(?:~[1-6])?))?|challenge:(?:invite|accept|decline|score|progress|cancel):[a-f0-9]{32}:(?:memory|reflex|rhythm|team|echo|fashion)(?::\d{1,2})?)\]$/.test(text))return true;
 const m=/^\[FV172:[a-f0-9]{32}:([iadscojvr]):(\[.*\])\]$/.exec(text);if(!m)return false;try{const d=JSON.parse(m[2]);if(!Array.isArray(d))return false;if(m[1]==='s'){if(d.length!==5||!Array.isArray(d[3])||d[3].length!==3||!d[3].every(n=>typeof n==='string'&&n.length<=18&&inspect(n,18).ok))return false;return [d[0],d[1],d[2],d[4]].flat(Infinity).every(Number.isFinite)}return d.flat(Infinity).every(Number.isFinite)}catch{return false}
}
root.FVChatSafety190=Object.freeze({inspect,display,signal,reserved});
})(globalThis);
