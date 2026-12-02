(function(){
var d=document,root=d.documentElement,PLAY='https://play.google.com/store/apps/details?id=com.ehliyetelinde.app';
var tb=d.getElementById('themeBtn');
if(tb)tb.addEventListener('click',function(){var cur=root.getAttribute('data-theme')||(matchMedia('(prefers-color-scheme:light)').matches?'light':'dark');var n=cur==='dark'?'light':'dark';root.setAttribute('data-theme',n);try{localStorage.setItem('ehliyet_theme_pref',n)}catch(e){}});
var mb=d.getElementById('menuBtn'),ml=d.getElementById('menuList');
if(mb&&ml){mb.addEventListener('click',function(e){e.stopPropagation();var o=ml.classList.toggle('open');mb.setAttribute('aria-expanded',o)});
d.addEventListener('click',function(e){if(!ml.contains(e.target)){ml.classList.remove('open');mb.setAttribute('aria-expanded','false')}});
d.addEventListener('keydown',function(e){if(e.key==='Escape'){ml.classList.remove('open');mb.setAttribute('aria-expanded','false')}})}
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
// animasyonlar
if(root.classList.contains('js')){
var io=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){var t=en.target;t.classList.add('in');io.unobserve(t);if(t.hasAttribute('data-count'))count(t)}})},{threshold:.12,rootMargin:'0px 0px -6% 0px'});
d.querySelectorAll('.rv,.stg,.pod,.stat b[data-count]').forEach(function(el){io.observe(el)});
d.querySelectorAll('.stg').forEach(function(g){[].forEach.call(g.children,function(c,i){c.style.transitionDelay=Math.min(i,5)*70+'ms'})});
function count(el){var to=+el.getAttribute('data-count'),suf=el.getAttribute('data-suffix')||'',t0=null,fmt=new Intl.NumberFormat('tr-TR');
function step(t){if(!t0)t0=t;var p=Math.min((t-t0)/1100,1),v=Math.round(to*(1-Math.pow(1-p,3)));el.textContent=fmt.format(v)+(p<1?'':suf);if(p<1)requestAnimationFrame(step)}requestAnimationFrame(step)}}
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
if(d.readyState==='complete')setTimeout(init,600);else addEventListener('load',function(){setTimeout(init,600)})}}
})();
