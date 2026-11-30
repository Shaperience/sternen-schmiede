/* Sternen-Schmiede – Scroll, 3D, Galerie */
(function(){
'use strict';
document.documentElement.classList.add('js');
var RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
var $ = function(s,r){return (r||document).querySelector(s)};
var $$ = function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var clamp=function(v,a,b){return Math.min(b,Math.max(a,v))};
var sm=function(a,b,v){var t=clamp((v-a)/(b-a),0,1);return t*t*(3-2*t)};

/* ---- Inhalte (Bildunterschriften bitte von Dagmar prüfen lassen) ---- */
var G = [
 {f:'armspange-randak',t:'Armspange Randak',c:'Armschmuck',m:'Gold'},
 {f:'ring-rosegold-stern',t:'Filigraner Ring',c:'Ringe',m:'Roségold · Brillant'},
 {f:'collier-indiana',t:'Collier Indiana',c:'Ketten',m:'Gold · Blautopas'},
 {f:'igelring-blau',t:'Igelring',c:'Ringe',m:'Gold · Perle'},
 {f:'spirale-gold',t:'Spiralanhänger',c:'Anhänger',m:'Gold'},
 {f:'ring-filigran-blau',t:'Ring „Belot“',c:'Ringe',m:'Gelbgold'},
 {f:'kettenlaeufer',t:'Kettenläufer',c:'Anhänger',m:'Gold · Edelstein'},
 {f:'armspange-gold',t:'Armspange Imker',c:'Armschmuck',m:'Gold'},
 {f:'herz-brillanten',t:'Herz mit Brillanten',c:'Anhänger',m:'Roségold · Brillanten'},
 {f:'ring-amethyst',t:'Blumenring',c:'Ringe',m:'Gold · Amethyst'},
 {f:'anhaenger-smaragd',t:'Anhänger mit grünem Stein',c:'Anhänger',m:'Gold · Edelstein'},
 {f:'perlenkette',t:'Tahiti-Perlenkette',c:'Ketten',m:'Tahiti-Perlen'},
 {f:'armspange-spirale',t:'Armspange mit Edelstein',c:'Armschmuck',m:'Roségold'},
 {f:'kreuz-tuerkis',t:'Kreuzanhänger',c:'Anhänger',m:'Gold · Türkis'},
 {f:'manschettenknoepfe',t:'Manschettenknöpfe',c:'Herren',m:'Gold'},
 {f:'tennisarmband',t:'Tennisarmband',c:'Armschmuck',m:'Gold · Brillanten'},
 {f:'ohrstecker',t:'Ohrstecker Indiana',c:'Ohrschmuck',m:'Gold · Edelstein'},
 {f:'ring-solitaer',t:'Solitärring',c:'Ringe',m:'Roségold · Brillant'}
];
var SHOP = (function(s){ /* Kategorien abwechselnd mischen, damit "Alle" bunt wirkt */
 var by={},keys=[],out=[];(s||[]).forEach(function(g){if(!by[g.c]){by[g.c]=[];keys.push(g.c)}by[g.c].push(g)});
 for(var i=0;out.length<(s||[]).length;i++){keys.forEach(function(k){if(by[k][i])out.push(by[k][i])})}
 return out;
})(window.SS_SHOP);
/* Galerie: Schreiber raus, nach Kategorie alphabetisch (Anhänger zuerst), darin nach Name */
var ORDER = ['Anhänger','Armschmuck','Herren','Ketten','Ohrschmuck','Ringe'];
var pri=function(g){return (g.c==='Anhänger'&&g.k==='Virtuosa')||(g.c==='Ringe'&&/Solit/i.test(g.t))?0:1};
var ALL = G.concat(SHOP).filter(function(g){return ORDER.indexOf(g.c)>-1}).sort(function(a,b){return (ORDER.indexOf(a.c)-ORDER.indexOf(b.c))||(pri(a)-pri(b))||a.t.localeCompare(b.t,'de')});
var IMG = function(f){return 'assets/img/'+f+'.jpg'};
var esc = function(s){return String(s||'').replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};


/* ---- Header / Footer ---- */
var page = document.body.getAttribute('data-page')||'';
function cur(p){return page===p?' aria-current="page"':''}
var hdr = $('#site-header');
if(hdr){
 hdr.outerHTML = '<header class="hdr" id="hdr"><a class="logo" href="index.html" aria-label="Sternen-Schmiede, Startseite"><img src="assets/img/logo-wortmarke-gold.png" alt="Sternen-Schmiede"></a>'+
 '<button class="burger" aria-label="Menü" aria-expanded="false"><i></i><i></i></button>'+
 '<nav class="nav" aria-label="Hauptmenü"><a href="galerie.html"'+cur('galerie')+'>Galerie</a><a href="handwerk.html"'+cur('handwerk')+'>Handwerk</a><a href="ueber-uns.html"'+cur('ueber')+'>Über uns</a><a class="btn" href="anfrage.html"'+cur('anfrage')+'>Anfrage</a></nav></header>';
}
var ftr = $('#site-footer');
if(ftr){
 ftr.outerHTML = '<footer class="ftr"><div class="ftr-top"><div><img src="assets/img/logo-wortmarke-gold.png" alt="Sternen-Schmiede"><p style="color:var(--muted);margin-top:18px;max-width:22em">Schmuck mit Liebe &amp; Seele. Handgefertigt in Deutschland.</p></div>'+
 '<div><h4>Entdecken</h4><ul><li><a href="galerie.html">Galerie</a></li><li><a href="handwerk.html">Handwerk</a></li><li><a href="ueber-uns.html">Über uns</a></li></ul></div>'+
 '<div><h4>Kontakt</h4><ul><li><a href="anfrage.html">Anfrage stellen</a></li><li><a href="mailto:info@sternen-schmiede.de">info@sternen-schmiede.de</a></li><li><a href="tel:+4996618129099">09661 – 812 90 99</a></li><li>Lohestraße 17<br>92237 Sulzbach-Rosenberg</li></ul></div>'+
 '<div><h4>Rechtliches</h4><ul><li><a href="impressum.html">Impressum</a></li><li><a href="datenschutz.html">Datenschutz</a></li></ul></div></div>'+
 '<div class="ftr-bot"><span>© <span id="yr"></span> Sternen-Schmiede · Dagmar Schmidt</span><span>Preise nennen wir persönlich auf Anfrage.</span></div></footer>';
 var y=$('#yr'); if(y) y.textContent=new Date().getFullYear();
}
var h=$('#hdr');
if(h){
 var burger=$('.burger',h);
 burger.addEventListener('click',function(){var o=document.body.classList.toggle('menu-open');burger.setAttribute('aria-expanded',o)});
 $$('.nav a',h).forEach(function(a){a.addEventListener('click',function(){document.body.classList.remove('menu-open')})});
}

/* ---- Intro ---- */
var intro=$('.intro');
function ready(){document.body.classList.add('ready'); if(intro) intro.classList.add('done')}
if(intro && !RM){ setTimeout(ready,1700) } else { ready() }

/* ---- Cursorlicht ---- */
var glow=$('.glow'), gx=0, gy=0, mx=0, my=0;
if(glow && matchMedia('(hover:hover)').matches && !RM){
 addEventListener('mousemove',function(e){gx=e.clientX;gy=e.clientY;glow.classList.add('on')});
}
/* Maus-Parallax für Hero */
var px=0, py=0, tpx=0, tpy=0;
addEventListener('mousemove',function(e){tpx=(e.clientX/innerWidth-.5)*2;tpy=(e.clientY/innerHeight-.5)*2});

/* ---- Reveal ---- */
if('IntersectionObserver' in window){
 var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12,rootMargin:'0px 0px -6% 0px'});
 $$('.rv').forEach(function(el){io.observe(el)});
}else{$$('.rv').forEach(function(el){el.classList.add('in')})}

/* ---- Lightbox ---- */
var lb=null, lbList=[], lbI=0;
function buildLb(){
 lb=document.createElement('div');lb.className='lb';lb.setAttribute('role','dialog');lb.setAttribute('aria-modal','true');
 lb.innerHTML='<button class="x" aria-label="Schließen">×</button><button class="p" aria-label="Zurück">‹</button><button class="n" aria-label="Weiter">›</button><figure><img alt=""><figcaption></figcaption></figure><a class="btn solid cta" href="anfrage.html">Dazu anfragen</a>';
 document.body.appendChild(lb);
 $('.x',lb).onclick=closeLb;$('.p',lb).onclick=function(){showLb(lbI-1)};$('.n',lb).onclick=function(){showLb(lbI+1)};
 lb.addEventListener('click',function(e){if(e.target===lb)closeLb()});
 addEventListener('keydown',function(e){if(!lb.classList.contains('open'))return;if(e.key==='Escape')closeLb();if(e.key==='ArrowLeft')showLb(lbI-1);if(e.key==='ArrowRight')showLb(lbI+1)});
}
function meta(g){return [g.c,g.k&&('Kollektion '+g.k),g.m].filter(Boolean).join(' · ')}
function showLb(i){lbI=(i+lbList.length)%lbList.length;var g=lbList[lbI];var im=$('img',lb);im.src=IMG(g.f);im.alt=g.t+(g.m?', '+g.m:'');$('figcaption',lb).innerHTML=esc(g.t)+'<small>'+esc(meta(g))+'</small>'+(g.d?'<span class="story-t">'+esc(g.d)+'</span>':'');var cta=$('.cta',lb);cta.href='anfrage.html?stueck='+encodeURIComponent(g.t)}
function openLb(list,i){if(!lb)buildLb();lbList=list;lb.classList.add('open');document.body.style.overflow='hidden';showLb(i)}
function closeLb(){lb.classList.remove('open');document.body.style.overflow=''}

/* ---- Galerie-Seite ---- */
var mas=$('.masonry');
if(mas){
 /* Eigene Fotos zuerst, dann Shop-Stücke gemischt nach Kategorie */
 var cats=['Alle'].concat(ORDER.filter(function(c){return ALL.some(function(g){return g.c===c})}));
 var fb=$('.filters'), cbar=$('.coll-bar'), gcnt=$('.gcount');
 var curC='Alle', curK=new URLSearchParams(location.search).get('k')||'';
 fb.innerHTML=cats.map(function(c,i){return '<button class="'+(i?'':'on')+'" data-c="'+c+'">'+c+'</button>'}).join('');
 mas.innerHTML=ALL.map(function(g,i){var v=i<10?'':(i%6===2?'p':(i%9===5?'s':(i%11===7?'w':'')));return '<button class="tile rv" data-v="'+v+'" data-c="'+esc(g.c)+'" data-k="'+esc(g.k||'')+'" data-i="'+i+'"><img loading="lazy" decoding="async" src="'+IMG(g.f)+'" alt="'+esc(g.t+(g.m?', '+g.m:''))+'"><span class="t"><b>'+esc(g.t)+'</b><span>'+esc(g.m||g.c)+'</span></span></button>'}).join('');
 function apply(){
  var n=0;
  $$('.tile',mas).forEach(function(t){var h=(curC!=='Alle'&&t.dataset.c!==curC)||(curK&&t.dataset.k!==curK);t.classList.toggle('hide',h);if(!h)n++});
  if(cbar){cbar.hidden=!curK;if(curK)$('b',cbar).textContent=curK}
  if(gcnt)gcnt.textContent=n+' Stücke';
 }
 $$('.tile',mas).forEach(function(t){io&&io.observe(t);t.addEventListener('click',function(){var vis=$$('.tile:not(.hide)',mas).map(function(x){return ALL[+x.dataset.i]});openLb(vis,vis.indexOf(ALL[+t.dataset.i]))})});
 fb.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;$$('button',fb).forEach(function(x){x.classList.toggle('on',x===b)});curC=b.dataset.c;apply()});
 if(cbar)$('button',cbar).addEventListener('click',function(){curK='';history.replaceState(null,'','galerie.html');apply()});
 apply();
}

/* ---- Sterne: Funkeln auf Canvas (Hero, Manifest, ganze Seite) ---- */
var skies=[];
function Sky(cv,o){
 var s={cv:cv,ctx:cv.getContext('2d'),o:o,stars:[],vis:true,w:0,h:0,reveal:1};
 function fill(){
  var dpr=Math.min(devicePixelRatio||1,2),b=cv.getBoundingClientRect();
  s.w=b.width;s.h=b.height;cv.width=b.width*dpr;cv.height=b.height*dpr;s.ctx.setTransform(dpr,0,0,dpr,0,0);
  var n=Math.round(o.density*s.w*s.h/1e5);n=clamp(n,o.min||10,o.max||200);
  s.stars=[];for(var i=0;i<n;i++)s.stars.push({x:Math.random(),y:Math.random(),r:o.size[0]+Math.random()*(o.size[1]-o.size[0]),ph:Math.random()*6.28,sp:.4+Math.random()*1.1,g:Math.random()<o.glint,d:.2+Math.random()*.8,k:Math.random()});
 }
 s.fill=fill;fill();
 if('IntersectionObserver' in window&&!o.fixed){new IntersectionObserver(function(e){s.vis=e[0].isIntersecting}).observe(cv)}
 skies.push(s);return s;
}
function drawSky(s,t){
 var c=s.ctx,o=s.o;c.clearRect(0,0,s.w,s.h);
 var sy=o.fixed?scrollY:0;
 s.stars.forEach(function(st){
  if(st.k>s.reveal)return;
  var tw=.5+.5*Math.sin(t*.001*st.sp+st.ph);tw=tw*tw;
  var a=o.alpha*(.2+.8*tw);
  var x=st.x*s.w+(o.par?-px*o.par*st.d:0);
  var y=st.y*s.h-(o.drift?t*.004*st.d:0)-sy*o.scroll*st.d+(o.par?-py*o.par*st.d:0);
  y=((y%s.h)+s.h)%s.h;
  var r=st.r*(.7+.5*tw);
  var col=o.color;
  var g=c.createRadialGradient(x,y,0,x,y,r*4);g.addColorStop(0,'rgba('+col+','+a+')');g.addColorStop(1,'rgba('+col+',0)');
  c.fillStyle=g;c.beginPath();c.arc(x,y,r*4,0,6.283);c.fill();
  if(st.g&&tw>.35){ /* Brillant-Glanz: vierzackiger Stern */
   var L=r*(3+4*tw);c.strokeStyle='rgba(255,248,230,'+(a*.9)+')';c.lineWidth=.8;
   c.beginPath();c.moveTo(x-L,y);c.lineTo(x+L,y);c.moveTo(x,y-L);c.lineTo(x,y+L);c.stroke();
   c.lineWidth=.5;var l=L*.45;c.beginPath();c.moveTo(x-l,y-l);c.lineTo(x+l,y+l);c.moveTo(x+l,y-l);c.lineTo(x-l,y+l);c.stroke();
   c.fillStyle='rgba(255,255,255,'+a+')';c.beginPath();c.arc(x,y,r*.7,0,6.283);c.fill();
  }
 });
}
if(!RM){
 $$('.sky').forEach(function(cv){Sky(cv,{density:4,size:[.5,1.3],glint:.015,alpha:.55,color:'240,215,160',par:10,drift:true,scroll:0,min:30,max:90})});
 var gems=$('.gems');if(gems)gems._s=Sky(gems,{density:3,size:[.5,1.2],glint:.012,alpha:.5,color:'235,205,150',par:6,drift:false,scroll:0,min:24,max:70});
 var sd=document.createElement('canvas');sd.className='stardust';sd.setAttribute('aria-hidden','true');document.body.appendChild(sd);
 Sky(sd,{density:1.2,size:[.4,1.1],glint:0,alpha:.28,color:'225,195,130',par:0,drift:true,scroll:.1,fixed:true,min:14,max:36});
 addEventListener('resize',function(){skies.forEach(function(s){s.fill()})});
}

/* ---- Hero: schwingender Anhänger, Tiefe beim Scrollen ---- */
var hero=$('.hero');
var hPiece,hCopy,hCue;
if(hero){hPiece=$('.hero-photo',hero);hCopy=$('.hero-copy',hero);hCue=$('.cue',hero)}
function heroUpdate(){
 if(!hero)return;
 var r=hero.getBoundingClientRect(), total=Math.max(1,hero.offsetHeight-innerHeight);
 var p=RM?0:clamp(-r.top/total,0,1);
 px+=(tpx-px)*.06;py+=(tpy-py)*.06;
 if(hPiece)hPiece.style.transform='translate3d('+(px*-12)+'px,'+(py*-8-p*50)+'px,0)';
 if(hCopy){var o=1-sm(.15,.8,p);hCopy.style.opacity=o;hCopy.style.transform='translate3d(0,'+(-p*120)+'px,0)';hCopy.style.pointerEvents=o>.4?'auto':'none'}
 if(hCue)hCue.style.opacity=.8*(1-sm(0,.12,p));
}

/* ---- Manifest: Wörter leuchten ---- */
var man=$('.manifest p');
var words=[];
if(man){
 var raw=man.getAttribute('data-t')||man.textContent;
 man.innerHTML=raw.trim().split(/\s+/).map(function(w){return '<span class="w">'+w+'</span>'}).join(' ');
 words=$$('.w',man);
}
function manUpdate(){
 if(!words.length)return;
 var r=man.getBoundingClientRect();
 var p=RM?1:clamp((innerHeight*.82-r.top)/(r.height+innerHeight*.35),0,1);
 var n=Math.round(p*words.length);
 words.forEach(function(w,i){w.classList.toggle('on',i<n)});
 var g=$('.gems');if(g&&g._s)g._s.reveal=.25+.75*p; /* mit jedem Wort leuchten mehr Steine auf */
}

/* ---- Videos: nur abspielen, wenn sichtbar ---- */
var vids=$$('video[data-lazy]');
if(vids.length && 'IntersectionObserver' in window){
 var vo=new IntersectionObserver(function(es){es.forEach(function(e){var v=e.target;if(e.isIntersecting){if(!v.src&&v.dataset.src)v.src=v.dataset.src;if(!RM)v.play().catch(function(){})}else{v.pause()}})},{threshold:.35});
 vids.forEach(function(v){vo.observe(v)});
}
/* Clip-Tilt */
if(!RM && matchMedia('(hover:hover)').matches){
 $$('.clip .vid').forEach(function(v){
  v.addEventListener('mousemove',function(e){var b=v.getBoundingClientRect();var x=(e.clientX-b.left)/b.width-.5,y=(e.clientY-b.top)/b.height-.5;v.style.transform='perspective(900px) rotateY('+(x*10)+'deg) rotateX('+(-y*10)+'deg) translateZ(14px)'});
  v.addEventListener('mouseleave',function(){v.style.transform=''});
 });
}

/* ---- Coverflow ---- */
var cf=$('.cflow');
var cards=[];
if(cf){
 var trk=$('.track',cf), cnt=$('.cnt b',cf);
 /* Eigene Fotos im Wechsel mit je einem Stück pro Kollektion */
 var kolls=['Die Besonderen','Galaxie','Kraft','Freude','Die Mutter der Perle','Sinnlichkeit','Virtuosa','Sommergruß'];
 var showList=[];
 G.slice(0,8).forEach(function(g,i){showList.push(g);var s=SHOP.filter(function(x){return x.k===kolls[i]})[0];if(s)showList.push(s)});
 var tot=$('.cnt .tot',cf); if(tot)tot.textContent=showList.length;
 trk.innerHTML=showList.map(function(g,i){return '<div class="card" data-i="'+i+'" tabindex="0" role="button" aria-label="'+esc(g.t)+' vergrößern"><img loading="lazy" src="'+IMG(g.f)+'" alt="'+esc(g.t+(g.m?', '+g.m:''))+'"><div class="cap"><b>'+esc(g.t)+'</b><span>'+esc(g.k||g.c)+'</span></div></div>'}).join('');
 cards=$$('.card',cf);
 cards.forEach(function(c,i){var go=function(){openLb(showList,i)};c.addEventListener('click',go);c.addEventListener('keydown',function(e){if(e.key==='Enter')go()})});
}
function cfUpdate(){
 if(!cf)return;
 var r=cf.getBoundingClientRect(), total=cf.offsetHeight-innerHeight;
 var p=RM?0:clamp(-r.top/total,0,1);
 var n=cards.length, pos=p*(n-1);
 var mob=innerWidth<700, W=Math.min(mob?innerWidth*.78:innerWidth*.52,760);
 var step=W*(mob?.62:.5);
 cards.forEach(function(c,i){
  var o=i-pos, a=Math.abs(o);
  var x=o*step + Math.sign(o)*Math.min(a,1)*W*.42;
  var z=-Math.min(a,3)*220 - (a<1?0:80);
  var ry=clamp(-o,-1,1)*-38; ry = -clamp(o,-1,1)*38;
  var op=1-clamp((a-2.4)/1.2,0,1);
  c.style.transform='translate3d('+x+'px,0,'+z+'px) rotateY('+ry+'deg)';
  c.style.opacity=op;
  c.style.zIndex=100-Math.round(a*10);
  c.style.setProperty('--shade','rgba(21,17,13,'+clamp(a*.5,0,.78)+')');
  c.style.setProperty('--cap',a<.4?1:0);
  c.style.pointerEvents=a<1.6?'auto':'none';
 });
 if(cnt)cnt.textContent=String(clamp(Math.round(pos)+1,1,n)).padStart(2,'0');
}

/* ---- Parallax-Bild (Über uns) ---- */
var par=$$('.about .pic img');
function parUpdate(){
 par.forEach(function(im){var b=im.parentNode.getBoundingClientRect();var t=(b.top+b.height/2-innerHeight/2)/innerHeight;im.style.transform='translateY('+(t*-7)+'%)'});
}

/* ---- Header-Zustand ---- */
function hdrUpdate(){if(h)h.classList.toggle('solid',scrollY>40)}

/* ---- Loop ---- */
var ticking=false;
function frame(){
 ticking=false;
 heroUpdate();manUpdate();cfUpdate();parUpdate();hdrUpdate();
}
function req(){if(!ticking){ticking=true;requestAnimationFrame(frame)}}
addEventListener('scroll',req,{passive:true});addEventListener('resize',req);
(function loop(t){
 t=t||0; skies.forEach(function(s){if(s.vis)drawSky(s,t)});
 if(glow){mx+=(gx-mx)*.1;my+=(gy-my)*.1;glow.style.transform='translate('+mx+'px,'+my+'px)'}
 if(hero&&!RM&&(Math.abs(tpx-px)>.002||Math.abs(tpy-py)>.002))heroUpdate();
 requestAnimationFrame(loop);
})();
frame();

/* ---- Formular ---- */
var form=$('#ask-form');
if(form){
 var qs=new URLSearchParams(location.search), st=qs.get('stueck');
 var ta=$('textarea',form);
 if(st&&ta&&!ta.value){ta.value='Ich interessiere mich für: '+st+'.\n\n'}
 form.addEventListener('submit',function(e){
  e.preventDefault();
  var m=$('.msg',form);
  if($('.hp input',form).value){return}
  /* TODO: Versand anbinden (n8n-Webhook oder Mail-Backend). Bis dahin nur Demo. */
  m.textContent='Danke! (Demo: Das Formular ist noch nicht mit dem Versand verbunden.)';
  form.reset();
 });
}
})();
