(()=>{
 const nodes=[...document.querySelectorAll('[data-en]')], labels=[...document.querySelectorAll('[data-aria-en]')];
 nodes.forEach(n=>n.dataset.pl=n.textContent); labels.forEach(n=>n.dataset.ariaPl=n.getAttribute('aria-label'));
 const box=document.querySelector('#lightbox'), shots=[...document.querySelectorAll('[data-image]')];
 let language='pl', current=0, opener=null;
 function show(i){current=(i+shots.length)%shots.length;const n=shots[current], caption=language==='en'?n.dataset.captionEn:n.dataset.caption;const img=box.querySelector('img');img.src=n.querySelector('img').getAttribute('src');img.alt=caption;box.querySelector('p').textContent=`${caption} · ${current+1} / ${shots.length}`;}
 function change(l, persist=false){language=l==='en'?'en':'pl';document.documentElement.lang=language;labels.forEach(n=>n.setAttribute('aria-label',language==='en'?n.dataset.ariaEn:n.dataset.ariaPl));nodes.forEach(n=>n.textContent=n.dataset[language]);document.querySelectorAll('[data-lang]').forEach(n=>n.setAttribute('aria-pressed',String(n.dataset.lang===language)));if(box.open)show(current);if(persist)try{localStorage.setItem('fv-website-language',language);localStorage.setItem('fv-language60',language);const w=document.getElementById('gameFrame154')?.contentWindow;if(w?.fvLang60&&w.fvLang60.value!==language){w.fvLang60.set(language);if(w.document.getElementById('welcomePL92')?.offsetParent&&typeof w.drawWelcome92==='function')w.drawWelcome92()}}catch{}}
 document.querySelectorAll('[data-lang]').forEach(n=>n.addEventListener('click',()=>change(n.dataset.lang,true)));
 try{change(localStorage.getItem('fv-language60')||localStorage.getItem('fv-website-language')||((navigator.language||'pl').toLowerCase().startsWith('pl')?'pl':'en'))}catch{change('pl')}
 document.querySelectorAll('[data-play]').forEach(a=>a.addEventListener('click',e=>{const frame=document.getElementById('gameFrame154'),panel=document.getElementById('play');if(!frame||!panel)return;e.preventDefault();try{localStorage.setItem('fv-language60',language)}catch{}panel.hidden=false;panel.scrollIntoView({block:'start'});try{if(frame.contentWindow.fvStart156)frame.contentWindow.fvStart156();else frame.addEventListener('load',()=>frame.contentWindow.fvStart156?.(),{once:true})}catch{location.href='game.html'}}));
 window.addEventListener('storage',e=>{if(e.key==='fv-language60'&&e.newValue)change(e.newValue)});
 const frame=document.getElementById('gameFrame154'), full=document.getElementById('fullGame154');
 if(frame&&full){full.addEventListener('click',async()=>{try{if(frame.requestFullscreen)await frame.requestFullscreen();else window.open('game.html','_blank','noopener')}catch{window.open('game.html','_blank','noopener')}})}
 shots.forEach((n,i)=>n.addEventListener('click',()=>{opener=n;show(i);box.showModal();box.querySelector('.close').focus()}));
 box.querySelector('.close').addEventListener('click',()=>box.close());box.querySelector('.galleryPrev122').addEventListener('click',()=>show(current-1));box.querySelector('.galleryNext122').addEventListener('click',()=>show(current+1));
 box.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();show(current+(e.key==='ArrowLeft'?-1:1))}});box.addEventListener('click',e=>{if(e.target===box)box.close()});box.addEventListener('close',()=>opener?.focus());
})();
