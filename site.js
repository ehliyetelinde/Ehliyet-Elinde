(function(){
var d=document,root=d.documentElement,PLAY='https://play.google.com/store/apps/details?id=com.ehliyetelinde.app';
var tb=d.getElementById('themeBtn');
if(tb)tb.addEventListener('click',function(){var cur=root.getAttribute('data-theme')||(matchMedia('(prefers-color-scheme:light)').matches?'light':'dark');var n=cur==='dark'?'light':'dark';root.setAttribute('data-theme',n);try{localStorage.setItem('ehliyet_theme_pref',n)}catch(e){}});
var mb=d.getElementById('menuBtn'),ml=d.getElementById('menuList');
if(mb&&ml){mb.addEventListener('click',function(e){e.stopPropagation();var o=ml.classList.toggle('open');mb.setAttribute('aria-expanded',o)});
d.addEventListener('click',function(e){if(!ml.contains(e.target)){ml.classList.remove('open');mb.setAttribute('aria-expanded','false')}});
d.addEventListener('keydown',function(e){if(e.key==='Escape'){ml.classList.remove('open');mb.setAttribute('aria-expanded','false')}})}
var yl=d.getElementById('ytLink'),yh=d.getElementById('ytHolder');
if(yl&&yh)yl.addEventListener('click',function(e){e.preventDefault();yh.hidden=false;yh.innerHTML='<div class="video"><iframe src="https://www.youtube-nocookie.com/embed/_UvWSna-Yg4?autoplay=1&rel=0" title="Ehliyet Elinde tanıtım videosu" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen loading="lazy"></iframe></div>';yl.hidden=true});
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
