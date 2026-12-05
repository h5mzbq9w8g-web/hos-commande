(()=>{
'use strict';
const WA='596696273099';
const P=window.HOS||[];
const by=Object.fromEntries(P.map(p=>[p.r,p]));
const FAM=[['barq','Barquettes','barq-noire'],['pots','Pots à sauce','il-pots'],['gob','Gobelets et pailles','gob500'],['serv','Couverts et serviettes','couverts'],['sacs','Sacs bretelle','bretelle'],['poub10','Sacs poubelle, par 10','sac160t'],['poubpro','Sacs poubelle pro','sac30'],['gants','Gants','il-gants']];
const PACKS=[
 {n:'Pack Fêtes',s:'Barquettes 1000 et 750 ml, pots 2 oz, serviettes',q:{PBD0019:2,PBD0121:2,PBD0013:1,PBD0109:10}},
 {n:'Pack Snack du mois',s:'Barquettes 650 ml, pots, gobelets, serviettes, sacs, gants',q:{'PBD-650':1,PBD0013:1,PBD0031:4,NH406BL:1,BD100GR011:1,'ISOGV308 L':1}},
 {n:'Pack Restaurant',s:'Barquettes 650 et 1000 ml, pots, serviettes, sacs, gants',q:{'PBD-650':2,PBD0019:1,PBD0013:1,NH406BL:1,BD131NR014:1,'ISOGNB321 L':1}},
 {n:'Pack Hygiène',s:'Sacs 30, 100 et 130 L, gants vinyle et nitrile',q:{BD030GR035:1,BD100GR011:1,BD131NR014:2,'ISOGV308 L':1,'ISOGNB321 L':1}}
];
const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const eur=v=>v.toLocaleString('fr-FR',{minimumFractionDigits:2,maximumFractionDigits:2})+' €';
const st={get(k,d){try{const v=localStorage.getItem('hos_'+k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem('hos_'+k,JSON.stringify(v))}catch(e){}}};
const qs=new URLSearchParams(location.search);
const src=(qs.get('src')||qs.get('utm_source')||'').replace(/[^\w\- ]/g,'').slice(0,24);
let cart=st.get('cart',{}),favs=new Set(st.get('favs',[])),info=st.get('info',{}),cat='all',q='',sheetMode=null,day=null;
for(const k in cart)if(!by[k]||!(cart[k]>0))delete cart[k];
const vib=n=>{try{navigator.vibrate&&navigator.vibrate(n)}catch(e){}};
const FC={barq:['#0d2440','Barquette','box'],pots:['#d06f10','Pot à sauce','pot'],gob:['#1e6fa8','Gobelet','cup'],serv:['#9a7432','Table','nap'],sacs:['#2f6f6a','Sac bretelle','bag'],poub10:['#2b2f36','Sac poubelle','bin'],poubpro:['#3d4a5c','Sac poubelle pro','bin'],gants:['#2f5fa8','Gants','glove']};
function spec(p){const d=p.d;let m;
 if(p.f==='gants')return 'T. '+p.r.replace('-',' ').split(/\s+/).pop();
 if((m=d.match(/(\d[\d ]*)\s?ml/i)))return m[1].trim()+' ml';
 if((m=d.match(/(\d+)\s?(?:L|litres)\b/)))return m[1]+' L';
 if((m=d.match(/(\d)\s?oz/)))return m[1]+' oz';
 if((m=d.match(/(\d+)\s?cc/)))return m[1]+' cc';
 if((m=d.match(/(\d+)\s?mm/)))return m[1]+' mm';
 if((m=d.match(/(\d+)\s?×\s?(\d+)\s?cm/)))return m[1]+'×'+m[2];
 if(/3 en 1/.test(d))return '3 en 1';
 if(/1 pli/.test(d))return '1 pli';return ''}
const ICO={box:'<path d="M4 9h16l-1.5 9h-13z M3 9h18 M6 6h12"/>',pot:'<path d="M6 8h12l-1.5 10h-9z M5 8h14"/>',cup:'<path d="M6 5h12l-1.6 15H7.6z M7 9h10"/>',nap:'<path d="M5 7h14v11H5z M5 11h14"/>',bag:'<path d="M6 8h12l1 12H5z M9 8V6a3 3 0 0 1 6 0v2"/>',bin:'<path d="M7 8c1-3 9-3 10 0l1 12H6z M10 5c1 1 3 1 4 0"/>',glove:'<path d="M8 20v-7L6 9a1.3 1.3 0 0 1 2.3-1L10 11V4.5a1.2 1.2 0 0 1 2.4 0V10V3.8a1.2 1.2 0 0 1 2.4 0V10V5.3a1.2 1.2 0 0 1 2.4 0V14c0 3-1.6 6-4.2 6z"/>'};
function pic(p,cls=''){const [c,lab,ic]=FC[p.f]||FC.barq;const sp=spec(p);const tr=/transparent/.test(p.d)?'transparent':/blanc/.test(p.d)?'blanc':/noir/.test(p.d)?'noir':/bleu/.test(p.d)?'bleu':'';
 return `<div class="tile ${cls}" style="--c:${c}" role="img" aria-label="${esc(p.t)}"><span class="tl">${esc(lab)}</span><b class="sp${sp.length>6?' sm':''}">${esc(sp||lab)}${tr?`<small>${tr}</small>`:''}</b><svg class="ti" viewBox="0 0 24 24">${ICO[ic]}</svg></div>`}
const unitTxt=p=>{const u=p.ht/p.p;return u<0.1?u.toLocaleString('fr-FR',{maximumFractionDigits:3})+' € HT/pièce':eur(u)+' HT/pièce'};
function stepper(r,n){return `<div class="step" data-r="${esc(r)}"><button data-d="-1" aria-label="Retirer"><svg><use href="#i-minus"/></svg></button><span>${n}</span><button data-d="1" aria-label="Ajouter"><svg><use href="#i-plus"/></svg></button></div>`}
function card(p){const n=cart[p.r]||0;return `<article class="prod${n?' in':''}" data-r="${esc(p.r)}">
 <div class="pic" data-open="${esc(p.r)}">${pic(p)}${p.top?'<span class="badge">Top vente</span>':''}<button class="fav${favs.has(p.r)?' on':''}" data-fav="${esc(p.r)}" aria-label="Favori"><svg><use href="#i-heart"/></svg></button></div>
 <div class="info"><div class="nm" data-open="${esc(p.r)}">${esc(p.t)}${p.re?' · réutilisable':''}</div><div class="un">${esc(p.u)}</div>
 <div class="row"><div class="price">${eur(p.ht)}<small>HT · ${eur(p.ttc)} TTC</small></div>${n?stepper(p.r,n):`<button class="plus" data-add="${esc(p.r)}" aria-label="Ajouter ${esc(p.t)}"><svg><use href="#i-plus"/></svg></button>`}</div></div></article>`}
function packTotal(k){return Object.entries(k.q).reduce((s,[r,n])=>s+by[r].ht*n,0)}
function renderCats(){$('cats').innerHTML=[['all','Tout']].concat(FAM).map(([k,n])=>`<button class="cat${cat===k?' on':''}" data-cat="${k}">${esc(n)}</button>`).join('')}
function renderHome(){
 $('packs').innerHTML=PACKS.map((k,i)=>{const ims=Object.entries(k.q).map(([r,n])=>`<li><b>${n}×</b> ${esc(by[r].t)}</li>`).join('');return `<div class="pack"><div class="bd"><b>${esc(k.n)}</b><ul class="im">${ims}</ul><div class="ft"><span class="px">${eur(packTotal(k))}<small> HT</small></span><button class="add-pack" data-pack="${i}">Ajouter</button></div></div></div>`}).join('');
 $('topGrid').innerHTML=P.filter(p=>p.top).map(card).join('');
 const fv=P.filter(p=>favs.has(p.r));
 $('favBox').innerHTML=fv.length?`<h3 class="sec">Mes favoris</h3><div class="grid">${fv.map(card).join('')}</div>`:'';
 const last=st.get('last',null);
 if(last&&last.items&&Object.keys(last.items).some(r=>by[r])){const n=Object.values(last.items).reduce((a,b)=>a+b,0);
  $('againBox').innerHTML=`<div class="again"><div class="t"><b>Recommander comme la dernière fois</b><span>${n} article${n>1?'s':''} · commande du ${esc(last.date)}</span></div><button id="againBtn">Recommander</button></div>`}
 else $('againBox').innerHTML='';
}
function renderCatalogue(){
 const t=q.trim().toLowerCase();const words=t.split(/\s+/).filter(Boolean);
 const ok=p=>(cat==='all'||p.f===cat)&&words.every(w=>(p.t+' '+p.d+' '+p.r+' '+p.u).toLowerCase().replace(/[’']/g,' ').includes(w));
 const html=FAM.map(([k,n])=>{const ps=P.filter(p=>p.f===k&&ok(p));return ps.length?`<h3 class="sec" id="f-${k}">${esc(n)} <small>${ps.length} réf.</small></h3><div class="grid">${ps.map(card).join('')}</div>`:''}).join('');
 $('catalogue').innerHTML=html||`<div class="empty">Rien trouvé pour « ${esc(q)} ».<br>Écrivez-le à Pierre dans la commande : il vous trouve l'équivalent.</div>`;
 $('home').hidden=!!t||cat!=='all';
}
function lines(){return Object.entries(cart).filter(([r,n])=>by[r]&&n>0).map(([r,n])=>({p:by[r],n}))}
function totals(){const ht=lines().reduce((s,l)=>s+l.p.ht*l.n,0);return{ht,ttc:Math.round(ht*108.5)/100,n:lines().reduce((s,l)=>s+l.n,0)}}
function updateCartUI(bump){
 st.set('cart',cart);const t=totals();
 $('fcN').textContent=t.n;$('fcT').textContent=eur(t.ht)+' HT';$('fcS').textContent=eur(t.ttc)+' TTC';
 $('fcart').classList.toggle('show',t.n>0&&sheetMode!=='cart');
 if(bump){$('fcart').classList.remove('bump');void $('fcart').offsetWidth;$('fcart').classList.add('bump')}
}
function refreshCards(r){for(const el of document.querySelectorAll(`.prod[data-r="${CSS.escape(r)}"]`))el.outerHTML=card(by[r])}
function setQty(r,n,from){n=Math.max(0,Math.min(999,n|0));const before=cart[r]||0;if(n)cart[r]=n;else delete cart[r];
 refreshCards(r);updateCartUI(n>before);if(n>before){vib(12);if(from)fly(from,r)}
 if(sheetMode==='cart')renderCart();if(sheetMode==='det')renderDet(r)}
function fly(el,r){try{const a=el.getBoundingClientRect(),b=$('fcart').getBoundingClientRect();if(!b.width)return;const f=document.createElement('div');f.className='fly';f.innerHTML=pic(by[r]);f.style.left=a.left+'px';f.style.top=a.top+'px';document.body.appendChild(f);requestAnimationFrame(()=>{f.style.transform=`translate(${b.left+20-a.left}px,${b.top-a.top}px) scale(.4)`;f.style.opacity='.2'});setTimeout(()=>f.remove(),600)}catch(e){}}
function toast(t){const e=$('toast');e.textContent=t;e.classList.add('on');clearTimeout(toast.h);toast.h=setTimeout(()=>e.classList.remove('on'),2400)}
/* Sheets */
function openSheet(mode,title){sheetMode=mode;$('shT').textContent=title;$('sheet').classList.add('on');$('scrim').classList.add('on');document.body.style.overflow='hidden';updateCartUI();try{if(location.hash!=='#'+mode)history.pushState({s:mode},'','#'+mode)}catch(e){}}
function closeSheet(fromPop){if(!sheetMode)return;sheetMode=null;$('sheet').classList.remove('on');$('scrim').classList.remove('on');document.body.style.overflow='';updateCartUI();try{if(!fromPop&&location.hash)history.back()}catch(e){}}
addEventListener('popstate',()=>{if(sheetMode)closeSheet(true)});
function renderDet(r){const p=by[r],n=cart[r]||0;
 $('shB').innerHTML=`<div class="det"><div class="big">${pic(p)}</div><h5>${esc(p.t)}</h5><div class="un" style="color:var(--mut)">${esc(p.d)}</div>
 <dl class="spec"><dt>Prix</dt><dd>${eur(p.ht)} HT · ${eur(p.ttc)} TTC</dd><dt>Unité de vente</dt><dd>${esc(p.u)}</dd><dt>Prix à la pièce</dt><dd>${unitTxt(p)}</dd><dt>Référence</dt><dd>${esc(p.r)}</dd>${p.ean?`<dt>EAN</dt><dd>${esc(p.ean)}</dd>`:''}${p.pcb?`<dt>Colisage</dt><dd>${esc(p.pcb)} par carton</dd>`:''}</dl></div>`;
 $('shF').innerHTML=n?`<div style="display:flex;gap:10px;align-items:center">${stepper(r,n)}<button class="btnp" data-cartopen style="flex:1">Voir le panier · ${eur(totals().ht)}</button></div>`:`<button class="btnp" data-add="${esc(r)}">Ajouter au panier · ${eur(p.ht)} HT</button>`}
function nextDays(){const out=[],d=new Date();d.setHours(12);for(let i=1;out.length<6;i++){const x=new Date(d);x.setDate(d.getDate()+i);if(x.getDay()!==0)out.push(x)}return out}
function orderText(num){const t=totals();let m=`*Commande Ho's ${num}*\n`;
 for(const l of lines())m+=`• ${l.n} × ${l.p.t} (${l.p.u}, réf. ${l.p.r}) : ${eur(l.p.ht*l.n)} HT\n`;
 m+=`\n*Total : ${eur(t.ht)} HT* (${eur(t.ttc)} TTC)\n\n`;
 m+=`Établissement : ${info.etab||''}\n`;if(info.nom)m+=`Contact : ${info.nom}\n`;m+=`Commune : ${info.ville||''}\n`;if(info.adr)m+=`Adresse : ${info.adr}\n`;
 m+=`Livraison souhaitée : ${day||'dès que possible'}\n`;if(info.note)m+=`Remarque : ${info.note}\n`;if(src)m+=`(source : ${src})`;return m.trim()}
function newNum(){const d=new Date(),p=n=>String(n).padStart(2,'0');return 'HOS-'+p(d.getDate())+p(d.getMonth()+1)+'-'+Math.random().toString(36).slice(2,6).toUpperCase()}
let pendingNum=null;
function renderCart(){
 const L=lines(),t=totals();
 if(!L.length){$('shB').innerHTML=`<div class="empty">Votre panier est vide.<br>Ajoutez des produits ou un pack prêt.</div>`;$('shF').innerHTML=`<button class="btnp" data-close>Voir le catalogue</button>`;return}
 if(!pendingNum)pendingNum=newNum();
 const days=nextDays().map(x=>{const lab=x.toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long'});return `<button class="day${day===lab?' on':''}" data-day="${esc(lab)}">${esc(x.toLocaleDateString('fr-FR',{weekday:'short'}))}<b>${x.getDate()}</b></button>`}).join('');
 $('shB').innerHTML=L.map(l=>`<div class="line"><div class="th">${pic(l.p)}</div><div class="t"><b>${esc(l.p.t)}</b><span>${esc(l.p.u)} · ${eur(l.p.ht)} HT</span></div><div style="display:grid;gap:6px;justify-items:end"><span class="lp">${eur(l.p.ht*l.n)}</span>${stepper(l.p.r,l.n)}</div></div>`).join('')+
 `<h3 class="sec" style="margin-top:20px">Livraison</h3><div class="days" role="group" aria-label="Jour de livraison souhaité"><button class="day${!day?' on':''}" data-day="">Au plus<b>vite</b></button>${days}</div>
 <div class="fld"><span>Établissement *</span><input id="fEtab" autocomplete="organization" value="${esc(info.etab||'')}" placeholder="Nom du snack, restaurant, traiteur…"></div>
 <div class="two"><div class="fld"><span>Commune *</span><input id="fVille" autocomplete="address-level2" list="communes" value="${esc(info.ville||'')}"></div><div class="fld"><span>Votre prénom</span><input id="fNom" autocomplete="given-name" value="${esc(info.nom||'')}"></div></div>
 <div class="fld"><span>Adresse ou repère</span><input id="fAdr" autocomplete="street-address" value="${esc(info.adr||'')}" placeholder="Ex. à côté de la pharmacie"></div>
 <div class="fld"><span>Remarque</span><textarea id="fNote" rows="2" placeholder="Horaires, autre produit recherché…">${esc(info.note||'')}</textarea></div>
 <datalist id="communes">${['Le Marin','Sainte-Anne','Le Vauclin','Rivière-Pilote','Sainte-Luce','Le Diamant',"Les Anses-d'Arlet",'Les Trois-Îlets','Rivière-Salée','Ducos','Saint-Esprit','Le François','Le Lamentin','Fort-de-France','Schœlcher','Saint-Joseph','Le Robert'].map(c=>`<option value="${esc(c)}">`).join('')}</datalist>`;
 footCart();
}
function footCart(){const t=totals(),ok=info.etab&&info.ville;
 $('shF').innerHTML=`<div class="tot"><b>${eur(t.ht)} HT</b><span>${eur(t.ttc)} TTC<br>${t.n} article${t.n>1?'s':''}</span></div>
 <a class="send" id="send" href="${ok?'https://wa.me/'+WA+'?text='+encodeURIComponent(orderText(pendingNum)):'#'}" target="_blank" rel="noopener" aria-disabled="${ok?'false':'true'}"><svg><use href="#i-wa"/></svg>Envoyer la commande</a>
 <div class="hint">${ok?'WhatsApp s\'ouvre avec la commande déjà écrite : appuyez sur Envoyer.':'Indiquez votre établissement et votre commune.'}</div>`}
function done(){const num=pendingNum;st.set('last',{items:{...cart},date:new Date().toLocaleDateString('fr-FR',{day:'numeric',month:'long'}),num});
 const hist=st.get('hist',[]);hist.unshift({num,ht:totals().ht,date:new Date().toISOString().slice(0,10)});st.set('hist',hist.slice(0,20));
 cart={};pendingNum=null;updateCartUI();renderHome();renderCatalogue();
 $('shT').textContent='Commande envoyée';
 $('shB').innerHTML=`<div class="done"><div class="ok"><svg><use href="#i-check"/></svg></div><h5>Merci !</h5><p>Votre commande part sur WhatsApp. Pierre vous confirme le total et le jour de livraison.</p><div class="num">${esc(num)}</div><p style="color:var(--mut);font-size:14px">La prochaine fois, « Recommander » refait la même commande en une touche.</p></div>`;
 $('shF').innerHTML=`<button class="btnp" id="shareBtn">Partager Ho's à un collègue</button><button class="ghost" data-close>Retour au catalogue</button>`}
/* Events */
document.addEventListener('click',e=>{
 const a=e.target.closest('[data-add]');if(a){e.preventDefault();e.stopPropagation();const r=a.dataset.add;setQty(r,(cart[r]||0)+1,a.closest('.prod')?.querySelector('.pic')||a);if(sheetMode!=='det')toast('Ajouté au panier');return}
 const s=e.target.closest('.step button');if(s){e.stopPropagation();const r=s.closest('.step').dataset.r;setQty(r,(cart[r]||0)+ +s.dataset.d,null);return}
 const f=e.target.closest('[data-fav]');if(f){e.stopPropagation();const r=f.dataset.fav;favs.has(r)?favs.delete(r):favs.add(r);st.set('favs',[...favs]);vib(8);renderHome();refreshCards(r);toast(favs.has(r)?'Ajouté à vos favoris':'Retiré des favoris');return}
 const o=e.target.closest('[data-open]');if(o){renderDet(o.dataset.open);openSheet('det','Produit');return}
 const pk=e.target.closest('[data-pack]');if(pk){const k=PACKS[+pk.dataset.pack];for(const [r,n] of Object.entries(k.q))cart[r]=(cart[r]||0)+n;for(const r of Object.keys(k.q))refreshCards(r);updateCartUI(true);vib([10,40,10]);toast(`${k.n} ajouté : ${eur(packTotal(k))} HT`);return}
 const c=e.target.closest('[data-cat]');if(c){cat=c.dataset.cat;renderCats();renderCatalogue();scrollTo({top:0});return}
 const g=e.target.closest('[data-go]');if(g){cat=g.dataset.go;renderCats();renderCatalogue();scrollTo({top:0});return}
 const d=e.target.closest('[data-day]');if(d){day=d.dataset.day||null;for(const x of document.querySelectorAll('.day'))x.classList.toggle('on',x===d);footCart();return}
 if(e.target.closest('[data-close]')){closeSheet();return}
 if(e.target.closest('[data-cartopen]')){renderCart();openSheet('cart','Votre commande');return}
 if(e.target.closest('#againBtn')){const last=st.get('last',null);if(last){for(const [r,n] of Object.entries(last.items))if(by[r])cart[r]=(cart[r]||0)+n;renderCatalogue();renderHome();updateCartUI(true);renderCart();openSheet('cart','Votre commande')}return}
 if(e.target.closest('#shareBtn')){const url=location.origin+location.pathname+'?src=parrainage';const data={title:"Ho's Import Export",text:"J'achète mes emballages chez Ho's : stock en Martinique, livré, commande en 1 minute.",url};if(navigator.share)navigator.share(data).catch(()=>{});else{navigator.clipboard?.writeText(url).then(()=>toast('Lien copié')).catch(()=>toast(url))}return}
});
$('fcart').addEventListener('click',()=>{renderCart();openSheet('cart','Votre commande')});
$('shX').addEventListener('click',()=>closeSheet());$('scrim').addEventListener('click',()=>closeSheet());
addEventListener('keydown',e=>{if(e.key==='Escape')closeSheet()});
$('shB').addEventListener('input',e=>{const m={fEtab:'etab',fVille:'ville',fNom:'nom',fAdr:'adr',fNote:'note'}[e.target.id];if(!m)return;info[m]=e.target.value.trim();st.set('info',info);clearTimeout(footCart.h);footCart.h=setTimeout(()=>{const a=document.activeElement;footCart();a&&a.focus()},250)});
$('shF').addEventListener('click',e=>{const s=e.target.closest('#send');if(!s)return;
 if(s.getAttribute('aria-disabled')==='true'){e.preventDefault();const el=!info.etab?$('fEtab'):$('fVille');el&&(el.scrollIntoView({block:'center',behavior:'smooth'}),el.focus());toast('Indiquez votre établissement et votre commune');return}
 s.href='https://wa.me/'+WA+'?text='+encodeURIComponent(orderText(pendingNum));setTimeout(done,400)});
const qi=$('q');let qt;qi.addEventListener('input',()=>{clearTimeout(qt);qt=setTimeout(()=>{q=qi.value;$('sbox').classList.toggle('has',!!q);renderCatalogue()},120)});
$('qx').addEventListener('click',()=>{qi.value='';q='';$('sbox').classList.remove('has');renderCatalogue();qi.focus()});
/* Hero dots + auto */
const hero=$('hero');hero.addEventListener('scroll',()=>{const i=Math.round(hero.scrollLeft/(hero.firstElementChild.offsetWidth+12));[...$('dots').children].forEach((d,k)=>d.classList.toggle('on',k===i))},{passive:true});
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){let hi=0,paused=false;hero.addEventListener('touchstart',()=>paused=true,{passive:true});setInterval(()=>{if(paused||document.hidden)return;hi=(hi+1)%hero.children.length;hero.scrollTo({left:hero.children[hi].offsetLeft-16,behavior:'smooth'})},5000)}
/* Install (PWA) */
let deferred=null;
addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferred=e;$('install').classList.add('on')});
const standalone=matchMedia('(display-mode: standalone)').matches||navigator.standalone;
if(!standalone&&/iphone|ipad|ipod/i.test(navigator.userAgent)){$('install').classList.add('on');$('instTxt').textContent='Touchez Partager puis « Sur l’écran d’accueil ».';$('instBtn').hidden=true}
$('instBtn').addEventListener('click',async()=>{if(!deferred)return;deferred.prompt();try{await deferred.userChoice}catch(e){}deferred=null;$('install').classList.remove('on')});
if('serviceWorker' in navigator&&location.protocol==='https:')addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
/* Contact link carries the source */
$('contact').href='https://wa.me/'+WA+'?text='+encodeURIComponent("Bonjour Pierre, j'ai une question sur les produits Ho's.");
try{if(location.hash)history.replaceState(null,'',location.pathname+location.search)}catch(e){}
renderCats();renderHome();renderCatalogue();updateCartUI();
})();
