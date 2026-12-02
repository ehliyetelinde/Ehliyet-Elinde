(function(){
var d=document,root=d.documentElement,PLAY='https://play.google.com/store/apps/details?id=com.ehliyetelinde.app';
var RM=false;try{RM=matchMedia('(prefers-reduced-motion:reduce)').matches}catch(e){}
var tb=d.getElementById('themeBtn');
if(tb)tb.addEventListener('click',function(){var cur=root.getAttribute('data-theme')||(matchMedia('(prefers-color-scheme:light)').matches?'light':'dark');var n=cur==='dark'?'light':'dark';root.setAttribute('data-theme',n);try{localStorage.setItem('ehliyet_theme_pref',n)}catch(e){}});
var mb=d.getElementById('menuBtn'),ml=d.getElementById('menuList');
if(mb&&ml){mb.addEventListener('click',function(e){e.stopPropagation();var o=ml.classList.toggle('open');mb.setAttribute('aria-expanded',o)});
ml.addEventListener('click',function(e){if(e.target.tagName==='A'){ml.classList.remove('open');mb.setAttribute('aria-expanded','false')}});
d.addEventListener('click',function(e){if(!ml.contains(e.target)){ml.classList.remove('open');mb.setAttribute('aria-expanded','false')}});
d.addEventListener('keydown',function(e){if(e.key==='Escape'){ml.classList.remove('open');mb.setAttribute('aria-expanded','false')}})}

// video
var yp=d.getElementById('ytPlay');
if(yp)yp.addEventListener('click',function(e){e.preventDefault();var b=yp.parentNode;b.innerHTML='<iframe src="https://www.youtube-nocookie.com/embed/_UvWSna-Yg4?autoplay=1&playsinline=1&rel=0" title="Ehliyet Elinde tanıtım videosu" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>'});

// ekran görüntüsü karuseli
var sh=d.querySelector('.shots');
if(sh&&sh.children.length>1){
var car=d.createElement('div');car.className='car';sh.parentNode.insertBefore(car,sh);car.appendChild(sh);
var chev=function(r){return '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+(r?'M9 5l7 7-7 7':'M15 5l-7 7 7 7')+'"/></svg>'};
var ctl=d.createElement('div');ctl.className='car-ctl';
ctl.innerHTML='<button type="button" class="car-btn prev" aria-label="Önceki ekran görüntüsü">'+chev(0)+'</button><div class="car-dots" aria-hidden="true"></div><button type="button" class="car-btn next" aria-label="Sonraki ekran görüntüsü">'+chev(1)+'</button>';
car.appendChild(ctl);
var pb=ctl.querySelector('.prev'),nb=ctl.querySelector('.next'),dots=ctl.querySelector('.car-dots'),kids=[].slice.call(sh.children);
kids.forEach(function(){dots.appendChild(d.createElement('i'))});
var step=function(){return kids[1].offsetLeft-kids[0].offsetLeft};
var upd=function(){var max=sh.scrollWidth-sh.clientWidth-2;pb.disabled=sh.scrollLeft<=2;nb.disabled=sh.scrollLeft>=max;
var i=Math.round(sh.scrollLeft/step());if(sh.scrollLeft>=max)i=kids.length-1;[].forEach.call(dots.children,function(x,n){x.className=n===i?'on':''})};
pb.addEventListener('click',function(){sh.scrollBy({left:-step(),behavior:'smooth'})});
nb.addEventListener('click',function(){sh.scrollBy({left:step(),behavior:'smooth'})});
sh.addEventListener('scroll',function(){requestAnimationFrame(upd)},{passive:true});
sh.addEventListener('keydown',function(e){if(e.key==='ArrowRight'){e.preventDefault();nb.click()}else if(e.key==='ArrowLeft'){e.preventDefault();pb.click()}});
addEventListener('resize',upd);upd()}

// bölüm giriş animasyonları
if(root.classList.contains('js')){
var io=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){var t=en.target;t.classList.add('in');io.unobserve(t);if(t.hasAttribute('data-count'))count(t)}})},{threshold:.12,rootMargin:'0px 0px -6% 0px'});
d.querySelectorAll('.rv,.stg,.pod,.arena,.stat b[data-count]').forEach(function(el){io.observe(el)});
d.querySelectorAll('.stg').forEach(function(g){[].forEach.call(g.children,function(c,i){c.style.transitionDelay=Math.min(i,5)*70+'ms'})});
function count(el){var to=+el.getAttribute('data-count'),suf=el.getAttribute('data-suffix')||'',t0=null,fmt=new Intl.NumberFormat('tr-TR');
function st(t){if(!t0)t0=t;var p=Math.min((t-t0)/1100,1),v=Math.round(to*(1-Math.pow(1-p,3)));el.textContent=fmt.format(v)+(p<1?'':suf);if(p<1)requestAnimationFrame(st)}requestAnimationFrame(st)}}
else{d.querySelectorAll('.arena').forEach(function(a){a.classList.add('in')})}

// kaydırma ilerleme çubuğu + alt İndir çubuğu
var pr=d.getElementById('progress'),dock=d.getElementById('dock'),hero=d.getElementById('top'),tk=false;
function onScroll(){tk=false;var h=root.scrollHeight-innerHeight,y=pageYOffset;if(pr)pr.style.transform='scaleX('+(h>0?Math.min(y/h,1):0)+')';
if(dock&&hero)dock.classList.toggle('show',y>hero.offsetTop+hero.offsetHeight-80)}
addEventListener('scroll',function(){if(!tk){tk=true;requestAnimationFrame(onScroll)}},{passive:true});addEventListener('resize',onScroll);onScroll();

// hero: dönen satır (daktilo) ve telefon ekranları
var rot=d.getElementById('rot');
if(rot&&!RM){var W=['animasyonlu sorular','canlı düello','5.000+ soru','60 E-Sınav testi','Gündem topluluğu'],wi=0,ci=W[0].length,del=true;
(function tick(){var w=W[wi],ms=70;
if(del){ci--;rot.textContent=w.slice(0,ci);ms=38;if(ci<=0){del=false;wi=(wi+1)%W.length;ms=260}}
else{var nw=W[wi];ci++;rot.textContent=nw.slice(0,ci);if(ci>=nw.length){del=true;ms=1700}}
setTimeout(tick,ms)})();
setTimeout(function(){},0)}
var ds=d.getElementById('devScreen'),dd=d.getElementById('devDots');
if(ds&&dd){var im=ds.children,dt=dd.children,cur=0,paused=false;
setInterval(function(){if(RM||d.hidden)return;im[cur].classList.remove('on');dt[cur].classList.remove('on');cur=(cur+1)%im.length;im[cur].classList.add('on');dt[cur].classList.add('on')},3200)}

// mini test
var qb=d.getElementById('qBody');
if(qb){
var Q=[
{q:'Yerleşim yeri içinde, otomobiller için genel azami hız sınırı kaç km/sa\'dir?',o:['30','50','70','90'],a:1,e:'Yerleşim yeri içinde otomobiller için genel hız sınırı 50 km/sa\'dir.'},
{q:'Siren çalarak ve ışık yakarak yaklaşan bir ambulans gördüğünde ne yapmalısın?',o:['Hızımı artırıp önünden uzaklaşmalıyım','Yol vermeli, gerekirse sağa çekip durmalıyım','Aynı şeritte aynı hızla devam etmeliyim','Dörtlü flaşörü yakıp kavşakta beklemeliyim'],a:1,e:'Geçiş üstünlüğü olan araçlara yol vermek zorunludur; gerekirse sağa yanaşıp durulur.'},
{q:'Temel yaşam desteğinde kalp masajı ile suni solunum oranı kaçtır?',o:['15 : 1','20 : 2','30 : 2','50 : 5'],a:2,e:'Temel yaşam desteğinde 30 kalp masajı ve 2 suni solunum uygulanır.'}];
var qi=0,sc=0,L=['A','B','C','D'];
var qStep=d.getElementById('qStep'),qScore=d.getElementById('qScore'),qBar=d.getElementById('qBar');
var esc=function(s){return s.replace(/&/g,'&amp;').replace(/</g,'&lt;')};
var show=function(){var x=Q[qi];qStep.textContent='Soru '+(qi+1)+' / '+Q.length;qScore.textContent='Puan: '+sc;qBar.style.width=(qi/Q.length*100)+'%';
qb.innerHTML='<p class="q-text" id="qt">'+esc(x.q)+'</p><div class="opts" role="group" aria-labelledby="qt">'+x.o.map(function(t,i){return '<button type="button" class="opt" data-i="'+i+'"><span class="k">'+L[i]+'</span><span>'+esc(t)+'</span></button>'}).join('')+'</div><div class="fb" id="fb" role="status"></div><button type="button" class="btn btn-primary q-next" id="qn" hidden>'+(qi<Q.length-1?'Sonraki soru':'Sonucu gör')+'</button>';
var btns=qb.querySelectorAll('.opt'),fb=d.getElementById('fb'),qn=d.getElementById('qn');
[].forEach.call(btns,function(b){b.addEventListener('click',function(){var i=+b.getAttribute('data-i'),ok=i===x.a;if(ok)sc++;
[].forEach.call(btns,function(o,n){o.disabled=true;if(n===x.a)o.classList.add('ok');else if(n===i)o.classList.add('no');else o.classList.add('dim')});
fb.className='fb show '+(ok?'good':'bad');fb.innerHTML='<b>'+(ok?'Doğru!':'Yanlış')+'</b>'+esc(x.e);qScore.textContent='Puan: '+sc;qn.hidden=false;qn.focus()})});
qn.addEventListener('click',function(){qi++;qi<Q.length?show():res()})};
var res=function(){qStep.textContent='Sonuç';qBar.style.width='100%';
var m=sc===3?['Harikasın!','Tam puan. Uygulamada 5.000+ soru seni bekliyor.']:sc===2?['Çok iyi gidiyorsun!','Birkaç tekrarla tam puanı yakalarsın.']:['İyi bir başlangıç!','Yanlışlarım ve akıllı tekrar tam bu iş için.'];
qb.innerHTML='<div class="q-res"><div class="ring-s"><svg width="130" height="130" viewBox="0 0 120 120" aria-hidden="true"><circle class="bg" cx="60" cy="60" r="50"/><circle class="fg" id="rf" cx="60" cy="60" r="50"/></svg><b>'+sc+'/3</b></div><h3>'+m[0]+'</h3><p>'+m[1]+' Ücretsiz indir, gerçek sınav düzeninde devam et.</p><div class="btns"><a class="btn btn-primary" href="'+PLAY+'" target="_blank" rel="noopener">Google Play\'den İndir</a><button type="button" class="btn btn-ghost" id="qr">Tekrar dene</button></div></div>';
setTimeout(function(){var f=d.getElementById('rf');if(f)f.style.strokeDashoffset=314-314*sc/3},60);
d.getElementById('qr').addEventListener('click',function(){qi=0;sc=0;show()})};
show()}

// akordeon
[].forEach.call(d.querySelectorAll('.faq details'),function(dt){var sm=dt.querySelector('summary'),a=dt.querySelector('.a');
sm.addEventListener('click',function(e){if(RM||!a.animate)return;e.preventDefault();
if(dt.open){var h=a.offsetHeight;var an=a.animate({height:[h+'px','0px'],opacity:[1,0]},{duration:260,easing:'ease'});a.style.overflow='hidden';an.onfinish=function(){dt.open=false;a.style.overflow=''}}
else{dt.open=true;var h2=a.offsetHeight;a.style.overflow='hidden';var an2=a.animate({height:['0px',h2+'px'],opacity:[0,1]},{duration:300,easing:'ease'});an2.onfinish=function(){a.style.overflow=''}}})});

// hoş geldin penceresi
if(d.querySelector('.hero')){
var KEY='ee_welcome_seen_v1',seen=false;
try{seen=!!localStorage.getItem(KEY)}catch(e){}
if(!seen){
var init=function(){var w=d.createElement('div');w.className='welcome';
w.innerHTML='<div class="box" role="dialog" aria-modal="true" aria-labelledby="wt"><button class="x" type="button" aria-label="Kapat">&#10005;</button><img src="app-logo.png" width="84" height="84" alt="Ehliyet Elinde logosu"><h2 id="wt">Ehliyet Elinde</h2><p>Ehliyet sınavına en kolay hazırlık</p><a class="btn btn-primary" href="'+PLAY+'" target="_blank" rel="noopener">Google Play\'den İndir</a><button class="btn btn-ghost" type="button">Siteye Devam Et</button></div>';
d.body.appendChild(w);
var save=function(){try{localStorage.setItem(KEY,'1')}catch(e){}};
var k=function(e){if(e.key==='Escape')close()};
var close=function(){save();d.removeEventListener('keydown',k);w.remove()};
d.addEventListener('keydown',k);
w.querySelector('.x').onclick=close;w.querySelector('.btn-ghost').onclick=close;w.querySelector('.btn-primary').onclick=save;
w.addEventListener('click',function(e){if(e.target===w)close()});w.querySelector('.btn-primary').focus()};
if(d.readyState==='complete')setTimeout(init,900);else addEventListener('load',function(){setTimeout(init,900)})}}
})();
