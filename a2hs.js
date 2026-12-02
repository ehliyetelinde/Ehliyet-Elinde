(function(){
/* "Ana ekrana ekle" yönlendirme katmanı (iOS). Saf DOM; sitedeki a2hs.js ile aynı kaynak.
   Yalnızca iOS ve standalone değilken kullanılır. Test: ?platform=ios&browser=safari|chrome|edge|firefox|other&device=iphone|ipad */
function a2hsDetect() {
  var nav = typeof navigator !== 'undefined' ? navigator : {};
  var ua = nav.userAgent || '';
  var q = {};
  try { var sp = new URLSearchParams(window.location.search); q = { platform: sp.get('platform'), browser: sp.get('browser'), device: sp.get('device') }; } catch (e) {}
  var forced = q.platform === 'ios';
  var macTouch = /Macintosh/i.test(ua) && (nav.maxTouchPoints || 0) > 1;
  var ios = forced || /iPhone|iPad|iPod/i.test(ua) || macTouch;
  if (q.platform === 'android') ios = false;
  var device = /iPad/i.test(ua) || macTouch ? 'ipad' : 'iphone';
  if (q.device === 'ipad' || q.device === 'iphone') device = q.device;
  var browser = 'safari';
  if (/CriOS/i.test(ua)) browser = 'chrome';
  else if (/EdgiOS/i.test(ua)) browser = 'edge';
  else if (/FxiOS/i.test(ua)) browser = 'firefox';
  else if (/OPiOS|OPT\/|GSA\/|FBAN|FBAV|FB_IAB|Instagram|Line\/|Twitter|Snapchat|MicroMessenger|TikTok|musical_ly|LinkedInApp|Pinterest|Telegram|WhatsApp|DuckDuckGo|YaBrowser|SamsungBrowser|UCBrowser/i.test(ua)) browser = 'other';
  else if (!/Safari\//i.test(ua) && /AppleWebKit/i.test(ua) && /iPhone|iPad|iPod/i.test(ua)) browser = 'other'; // WebView
  if (['safari', 'chrome', 'edge', 'firefox', 'other'].indexOf(q.browser) >= 0) browser = q.browser;
  var ver = null;
  var m = /OS (\d+)[_.](\d+)/.exec(ua);
  if (m && /iPhone|iPad|iPod/i.test(ua)) ver = [parseInt(m[1], 10), parseInt(m[2], 10)];
  var standalone = false;
  try { standalone = nav.standalone === true || (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches); } catch (e) {}
  return { ios: ios, device: device, browser: browser, version: ver, standalone: standalone };
}

function a2hsAvailable() {
  var d = a2hsDetect();
  return d.ios && !d.standalone;
}

var STYLE_ID = 'a2hs-style';
var CSS = '.a2hs-ov{position:fixed;inset:0;z-index:2147483000;background:rgba(0,0,0,.82);display:flex;align-items:center;justify-content:center;padding:16px;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Inter,Roboto,sans-serif;animation:a2hsIn .2s ease-out;-webkit-tap-highlight-color:transparent}'
  + '.a2hs-card{position:relative;width:100%;max-width:400px;max-height:calc(100% - 150px);overflow:auto;background:#181818;border:1px solid #2A2A2A;border-radius:24px;padding:20px 18px 16px;color:#fff;text-align:center;box-sizing:border-box}'
  + '.a2hs-card h3{margin:0 0 4px;font-size:20px;font-weight:900;line-height:1.25;color:#fff}'
  + '.a2hs-card p.a2hs-sub{margin:0 0 14px;font-size:13.5px;color:#A1A1AA;line-height:1.45}'
  + '.a2hs-step{display:flex;align-items:center;gap:12px;text-align:left;background:#202020;border:1px solid #2A2A2A;border-radius:16px;padding:12px;margin-bottom:9px}'
  + '.a2hs-n{flex:none;width:24px;height:24px;border-radius:50%;background:#3498db;color:#fff;font-size:13px;font-weight:800;display:flex;align-items:center;justify-content:center}'
  + '.a2hs-ic{flex:none;width:46px;height:46px;border-radius:12px;background:#121212;border:1px solid #2A2A2A;display:flex;align-items:center;justify-content:center;color:#3498db}'
  + '.a2hs-ic svg{width:26px;height:26px}'
  + '.a2hs-tx{flex:1;font-size:15px;line-height:1.35;color:#E5E7EB}.a2hs-tx b{color:#fff;font-weight:800}'
  + '.a2hs-note{margin:6px 2px 12px;font-size:12.5px;color:#A1A1AA;line-height:1.45}'
  + '.a2hs-btn{display:block;width:100%;box-sizing:border-box;border:0;border-radius:16px;padding:14px;font-size:16px;font-weight:800;font-family:inherit;cursor:pointer;background:#3498db;color:#fff;margin-top:8px}'
  + '.a2hs-btn.ghost{background:transparent;border:1px solid #2A2A2A;color:#A1A1AA}'
  + '.a2hs-arrow{position:absolute;width:64px;height:64px;color:#3498db;filter:drop-shadow(0 2px 8px rgba(52,152,219,.6));pointer-events:none;animation:a2hsBounceY 1.1s ease-in-out infinite}'
  + '.a2hs-arrow svg{width:100%;height:100%}'
  + '.a2hs-arrow.up{animation-name:a2hsBounceUp}'
  + '.a2hs-lbl{position:absolute;font-size:13px;font-weight:800;color:#fff;background:#3498db;border-radius:999px;padding:4px 11px;pointer-events:none;white-space:nowrap}'
  + '@keyframes a2hsIn{from{opacity:0}to{opacity:1}}'
  + '@keyframes a2hsBounceY{0%,100%{transform:translateY(0)}50%{transform:translateY(12px)}}'
  + '@keyframes a2hsBounceUp{0%,100%{transform:translateY(0)}50%{transform:translateY(-12px)}}'
  + '@media (prefers-reduced-motion:reduce){.a2hs-ov{animation:none}.a2hs-arrow{animation:none}}';

var ICON = {
  share: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 15V3"/><path d="m8 7 4-4 4 4"/><path d="M7 10H6a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7a2 2 0 0 0-2-2h-1"/></svg>',
  add: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="3.5" width="17" height="17" rx="4"/><path d="M12 8v8M8 12h8"/></svg>',
  ekle: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="7" width="19" height="10" rx="5"/><path d="m8.5 12 2.4 2.4 4.6-4.8"/></svg>',
  dots: '<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="5.5" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="18.5" cy="12" r="2"/></svg>',
  menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 6.5h16M4 12h16M4 17.5h16"/></svg>',
  safari: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9.5"/><path d="m15.5 8.5-2 5-5 2 2-5z"/></svg>',
  copy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="12" height="12" rx="3"/><path d="M5 15V6a2 2 0 0 1 2-2h8"/></svg>',
  paste: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="4" width="14" height="17" rx="3"/><path d="M9 4h6v3H9z"/><path d="M9 13h6M9 17h4"/></svg>',
  down: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v17"/><path d="m5 13 7 7 7-7"/></svg>',
  up: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21V4"/><path d="m5 11 7-7 7 7"/></svg>'
};

/** Tarayıcı + cihaza göre içerik planı */
function a2hsPlan(d) {
  d = d || a2hsDetect();
  var ipad = d.device === 'ipad';
  var oldOs = d.version && (d.version[0] < 16 || (d.version[0] === 16 && d.version[1] < 4));
  if (d.browser === 'other' || (d.browser !== 'safari' && oldOs)) return { kind: 'safari' };
  if (d.browser === 'safari') {
    return {
      kind: 'steps', arrow: ipad ? 'top-right' : 'bottom-center', label: 'Paylaş',
      steps: [
        { i: 'share', t: '<b>Paylaş</b> simgesine dokun' + (ipad ? ' (adres çubuğunun yanında)' : ' (alt çubukta)') },
        { i: 'add', t: 'Listeyi kaydır, <b>Ana Ekrana Ekle</b>\'yi seç' },
        { i: 'ekle', t: 'Sağ üstte <b>Ekle</b>\'ye dokun' }
      ],
      note: ipad ? '' : 'Alt çubuk görünmüyorsa sayfayı biraz yukarı kaydır.'
    };
  }
  if (d.browser === 'chrome') {
    return { kind: 'steps', arrow: 'top-right', label: 'Paylaş', steps: [
      { i: 'share', t: 'Adres çubuğundaki <b>Paylaş</b> simgesine dokun' },
      { i: 'add', t: '<b>Ana Ekrana Ekle</b>\'yi seç' },
      { i: 'ekle', t: 'Sağ üstte <b>Ekle</b>\'ye dokun' }
    ], note: '' };
  }
  if (d.browser === 'edge') {
    return { kind: 'steps', arrow: ipad ? 'top-right' : 'bottom-center', label: 'Menü', steps: [
      { i: 'dots', t: '<b>⋯</b> menüsüne dokun' },
      { i: 'share', t: '<b>Paylaş</b>\'ı seç' },
      { i: 'add', t: '<b>Ana Ekrana Ekle</b>\'yi seç' }
    ], note: '' };
  }
  return { kind: 'steps', arrow: ipad ? 'top-right' : 'bottom-right', label: 'Menü', steps: [
    { i: 'menu', t: '<b>☰</b> menüsüne dokun' },
    { i: 'share', t: '<b>Paylaş</b>\'ı seç' },
    { i: 'add', t: '<b>Ana Ekrana Ekle</b>\'yi seç' }
  ], note: '' };
}

function copyText(text, done) {
  var ok = function () { done(true); };
  var fallback = function () {
    try {
      var ta = document.createElement('textarea');
      ta.value = text; ta.setAttribute('readonly', ''); ta.style.cssText = 'position:fixed;top:0;left:0;opacity:0;font-size:16px';
      document.body.appendChild(ta); ta.focus(); ta.select(); ta.setSelectionRange(0, text.length);
      var r = document.execCommand('copy'); document.body.removeChild(ta); done(!!r);
    } catch (e) { done(false); }
  };
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(ok, fallback);
    else fallback();
  } catch (e) { fallback(); }
}

var current = null;

function a2hsClose() {
  if (current) { current(); current = null; }
}

/** Rehberi açar. Yalnızca iOS ve standalone değilken çalışır. onClose: kapanınca çağrılır. */
function a2hsOpen(onClose) {
  if (typeof document === 'undefined') return;
  var d = a2hsDetect();
  if (!d.ios || d.standalone) return;
  a2hsClose();
  if (!document.getElementById(STYLE_ID)) {
    var st = document.createElement('style'); st.id = STYLE_ID; st.textContent = CSS; document.head.appendChild(st);
  }
  var plan = a2hsPlan(d);
  var ov = document.createElement('div');
  ov.className = 'a2hs-ov'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true'); ov.setAttribute('aria-label', 'Ana ekrana ekle rehberi');
  var html = '';
  if (plan.kind === 'steps') {
    var pos = plan.arrow, up = pos.indexOf('top') === 0;
    var ap = up ? 'top:max(10px,env(safe-area-inset-top));' : 'bottom:max(10px,env(safe-area-inset-bottom));';
    var h = pos.indexOf('right') >= 0 ? 'right:' + (pos === 'top-right' ? '14px' : '18px') + ';' : 'left:50%;margin-left:-32px;';
    var lblTop = up ? 'top:calc(max(10px,env(safe-area-inset-top)) + 70px);' : 'bottom:calc(max(10px,env(safe-area-inset-bottom)) + 70px);';
    var lblH = pos.indexOf('right') >= 0 ? 'right:14px;' : 'left:50%;transform:translateX(-50%);';
    html += '<div class="a2hs-arrow ' + (up ? 'up' : 'down') + '" style="' + ap + h + '" aria-hidden="true">' + (up ? ICON.up : ICON.down) + '</div>';
    html += '<div class="a2hs-lbl" style="' + lblTop + lblH + '" aria-hidden="true">' + plan.label + '</div>';
  }
  html += '<div class="a2hs-card">';
  if (plan.kind === 'steps') {
    html += '<h3>Ana ekrana ekle</h3><p class="a2hs-sub">3 adımda uygulama gibi tam ekran aç.</p>';
    plan.steps.forEach(function (s, i) {
      html += '<div class="a2hs-step"><span class="a2hs-n">' + (i + 1) + '</span><span class="a2hs-ic" aria-hidden="true">' + ICON[s.i] + '</span><span class="a2hs-tx">' + s.t + '</span></div>';
    });
    if (plan.note) html += '<p class="a2hs-note">' + plan.note + '</p>';
  } else {
    html += '<h3>Safari\'de aç</h3><p class="a2hs-sub">Ana ekrana eklemek için bu sayfayı <b>Safari</b>\'de açın.</p>';
    html += '<div class="a2hs-step"><span class="a2hs-n">1</span><span class="a2hs-ic" aria-hidden="true">' + ICON.copy + '</span><span class="a2hs-tx">Aşağıdaki düğmeyle <b>bağlantıyı kopyala</b></span></div>';
    html += '<div class="a2hs-step"><span class="a2hs-n">2</span><span class="a2hs-ic" aria-hidden="true">' + ICON.safari + '</span><span class="a2hs-tx"><b>Safari</b>\'yi aç</span></div>';
    html += '<div class="a2hs-step"><span class="a2hs-n">3</span><span class="a2hs-ic" aria-hidden="true">' + ICON.paste + '</span><span class="a2hs-tx">Adres çubuğuna <b>yapıştır</b> ve git</span></div>';
    html += '<button type="button" class="a2hs-btn" data-copy>Bağlantıyı kopyala</button>';
  }
  html += '<button type="button" class="a2hs-btn' + (plan.kind === 'steps' ? '' : ' ghost') + '" data-close>Tamam, anladım</button></div>';
  ov.innerHTML = html;
  document.body.appendChild(ov);

  var closed = false;
  var onKey = function (e) { if (e.key === 'Escape') close(); };
  var close = function () {
    if (closed) return; closed = true;
    document.removeEventListener('keydown', onKey);
    if (ov.parentNode) ov.parentNode.removeChild(ov);
    if (onClose) { try { onClose(); } catch (e) {} }
    if (current === close) current = null;
  };
  current = close;
  document.addEventListener('keydown', onKey);
  ov.addEventListener('click', function (e) { if (e.target === ov || (e.target.closest && e.target.closest('[data-close]'))) close(); });
  var cb = ov.querySelector('[data-copy]');
  if (cb) cb.addEventListener('click', function () {
    var url = window.location.href;
    copyText(url, function (ok) { cb.textContent = ok ? 'Kopyalandı ✓ Şimdi Safari\'ye yapıştır' : 'Kopyalanamadı: adres çubuğundan elle kopyala'; });
  });
  var first = ov.querySelector('[data-close]'); if (first && first.focus) { try { first.focus({ preventScroll: true }); } catch (e) {} }
}

/** Test: ?a2hs=open ile (platform=ios ile birlikte) rehberi açar. Üretimde parametre yoktur, zararsızdır. */
function a2hsAutoOpenFromQuery() {
  try {
    if (new URLSearchParams(window.location.search).get('a2hs') === 'open' && a2hsAvailable()) a2hsOpen();
  } catch (e) {}
}
window.EhliyetA2HS={available:a2hsAvailable,open:a2hsOpen,close:a2hsClose,detect:a2hsDetect};
try{
  if(a2hsAvailable()){
    [].forEach.call(document.querySelectorAll('[data-a2hs]'),function(b){
      b.hidden=false;
      b.addEventListener('click',function(e){e.preventDefault();a2hsOpen()});
    });
    a2hsAutoOpenFromQuery();
  }
}catch(e){}
})();
