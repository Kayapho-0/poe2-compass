/* POE2 입문 나침반 — language runtime (ko / en / ja / zh-CN)
   · ?lang= → localStorage → 브라우저 언어 → ko
   · data-i18n / data-i18n-html / data-i18n-aria / data-i18n-title / data-i18n-ph 를 채웁니다
   · html lang · title · OG · canonical 을 현재 언어에 맞춥니다
   · 다른 스크립트는 POE2.t(key) / POE2.lang / POE2.onChange(fn) 을 씁니다 */
(function () {
  var LANGS = ['ko', 'en', 'ja', 'zh'];
  var HTML_LANG = { ko: 'ko', en: 'en', ja: 'ja', zh: 'zh-Hans' };
  var OG_LOCALE = { ko: 'ko_KR', en: 'en_US', ja: 'ja_JP', zh: 'zh_CN' };
  var STORE = 'poe2-lang';
  var BASE = 'https://poe2-compass.pages.dev';
  var listeners = [];

  function norm(v) {
    if (!v) return null;
    var n = String(v).toLowerCase();
    if (n === 'zh-cn' || n === 'zh-hans' || n === 'zh_hans' || n === 'cn' || n === 'zh') return 'zh';
    if (LANGS.indexOf(n) >= 0) return n;
    return null;
  }

  function detect() {
    try {
      var q = norm(new URLSearchParams(location.search).get('lang'));
      if (q) return q;
      var saved = norm(localStorage.getItem(STORE));
      if (saved) return saved;
      var nav = (navigator.language || 'ko').toLowerCase();
      if (nav.indexOf('ko') === 0) return 'ko';
      if (nav.indexOf('ja') === 0) return 'ja';
      if (nav.indexOf('zh') === 0) return 'zh';
      if (nav.indexOf('en') === 0) return 'en';
    } catch (e) { /* private mode */ }
    return 'ko';
  }

  var lang = detect();

  function dict() {
    return (window.POE2_I18N && window.POE2_I18N[lang]) || {};
  }

  function uiDict() {
    var d = window.POE2_L10N && window.POE2_L10N[lang];
    return (d && d.ui) || {};
  }

  function t(key, vars) {
    var d = dict();
    var s = d[key];
    if (s === undefined) s = uiDict()[key];
    if (s === undefined) {
      var koUi = window.POE2_L10N && window.POE2_L10N.ko && window.POE2_L10N.ko.ui;
      if (koUi) s = koUi[key];
    }
    if (s === undefined && window.POE2_I18N && window.POE2_I18N.ko) s = window.POE2_I18N.ko[key];
    if (s === undefined) return key;
    if (vars) Object.keys(vars).forEach(function (k) { s = s.split('{' + k + '}').join(vars[k]); });
    return s;
  }

  function pageKey() {
    return (document.body && document.body.getAttribute('data-page')) || 'index';
  }

  function applyMeta() {
    var md = document.querySelector('meta[name="description"]');
    var desc = md ? md.getAttribute('content') : '';
    var set = function (sel, attr, val) {
      var el = document.querySelector(sel);
      if (el && val) el.setAttribute(attr, val);
    };
    set('meta[property="og:title"]', 'content', document.title);
    set('meta[name="twitter:title"]', 'content', document.title);
    set('meta[property="og:description"]', 'content', desc);
    set('meta[name="twitter:description"]', 'content', desc);
    set('meta[property="og:locale"]', 'content', OG_LOCALE[lang]);
    var path = location.pathname.replace(/index\.html$/, '').replace(/\/farming-guide\.html$/, '/farming-guide');
    if (/(^|\.)github\.io$/i.test(location.hostname) && path.indexOf('/poe2-compass/') === 0) path = path.slice('/poe2-compass'.length);
    var url = BASE + path;
    if (path === '/' || path === '') url = BASE + '/';
    set('meta[property="og:url"]', 'content', url);
    var link = document.querySelector('link[rel="canonical"]');
    if (link) link.setAttribute('href', url);
    var oi = document.querySelector('meta[property="og:image"]');
    if (oi) oi.setAttribute('content', BASE + '/og.jpg');
    var ti = document.querySelector('meta[name="twitter:image"]');
    if (ti) ti.setAttribute('content', BASE + '/og.jpg');
  }

  function apply() {
    document.documentElement.lang = HTML_LANG[lang];
    document.documentElement.setAttribute('data-lang', lang);
    if (document.body) document.body.setAttribute('data-lang', lang);
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var v = t(el.getAttribute('data-i18n'));
      if (v !== el.textContent) el.textContent = v;
    });
    document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
      var v = t(el.getAttribute('data-i18n-html'));
      if (v !== el.innerHTML) el.innerHTML = v;
    });
    document.querySelectorAll('[data-i18n-content]').forEach(function (el) {
      var v = t(el.getAttribute('data-i18n-content'));
      if (v !== el.getAttribute('content')) el.setAttribute('content', v);
    });
    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      el.setAttribute('aria-label', t(el.getAttribute('data-i18n-aria')));
    });
    document.querySelectorAll('[data-i18n-title]').forEach(function (el) {
      el.setAttribute('title', t(el.getAttribute('data-i18n-title')));
    });
    document.querySelectorAll('[data-i18n-ph]').forEach(function (el) {
      el.setAttribute('placeholder', t(el.getAttribute('data-i18n-ph')));
    });
    document.querySelectorAll('.langsw button[data-lang]').forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-lang') === lang ? 'true' : 'false');
    });
    document.querySelectorAll('[data-nav]').forEach(function (a) {
      if (a.getAttribute('data-nav') === pageKey()) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
    applyMeta();
    listeners.forEach(function (fn) { try { fn(lang); } catch (e) { if (window.console) console.error(e); } });
  }

  function setLang(next, opts) {
    next = norm(next) || 'ko';
    if (next === lang) { apply(); return; }
    lang = next;
    try { localStorage.setItem(STORE, lang); } catch (e) {}
    try {
      var url = new URL(location.href);
      if (lang === 'ko') url.searchParams.delete('lang'); else url.searchParams.set('lang', lang);
      history.replaceState(null, '', url.pathname + (url.search || '') + url.hash);
    } catch (e) {}
    apply();
    if (opts && opts.toast && typeof window.POE2_TOAST === 'function') window.POE2_TOAST(t('lang.saved'));
  }

  function onChange(fn) { listeners.push(fn); }

  function bind() {
    document.querySelectorAll('.langsw button[data-lang]').forEach(function (b) {
      b.addEventListener('click', function () { setLang(b.getAttribute('data-lang'), { toast: true }); });
    });
    var y = document.getElementById('year');
    if (y) y.textContent = new Date().getFullYear();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { bind(); apply(); });
  } else {
    bind(); apply();
  }

  window.POE2 = window.POE2 || {};
  window.POE2.lang = function () { return lang; };
  window.POE2.t = t;
  window.POE2.setLang = setLang;
  window.POE2.apply = apply;
  window.POE2.onChange = onChange;
  window.POE2.LANGS = LANGS;
  window.POE2.BASE = BASE;
  window.POE2.dict = dict;
})();
