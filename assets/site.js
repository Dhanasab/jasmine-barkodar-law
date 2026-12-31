(function () {
  'use strict';
  var CONFIG = {"formEndpoint": "https://formspree.io/f/xgayqkbl", "tel": "+13102790135", "phone": "(310) 279-0135", "ga4": ""};
  var lang = (document.documentElement.getAttribute('lang') || 'en').slice(0, 2);
  var TEXT = {
    en: { sending: 'Sending…', open: 'Open menu', close: 'Close menu' },
    es: { sending: 'Enviando…', open: 'Abrir menú', close: 'Cerrar menú' },
    fa: { sending: 'در حال ارسال…', open: 'باز کردن منو', close: 'بستن منو' },
    he: { sending: 'שולח…', open: 'פתיחת התפריט', close: 'סגירת התפריט' }
  };
  var T = TEXT[lang] || TEXT.en;
  function each(sel, fn, root) { Array.prototype.forEach.call((root || document).querySelectorAll(sel), fn); }
  function closest(el, sel) {
    while (el && el.nodeType === 1) { if (el.matches(sel)) return el; el = el.parentElement; }
    return null;
  }
  window.dataLayer = window.dataLayer || [];
  if (CONFIG.ga4) {
    var g = document.createElement('script');
    g.async = true;
    g.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(CONFIG.ga4);
    document.head.appendChild(g);
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', CONFIG.ga4);
  }
  function track(name, params) {
    params = params || {};
    if (window.gtag && CONFIG.ga4) { window.gtag('event', name, params); return; }
    var o = { event: name };
    for (var k in params) { if (Object.prototype.hasOwnProperty.call(params, k)) o[k] = params[k]; }
    window.dataLayer.push(o);
  }
  function placeOf(el) {
    if (closest(el, '.mbar')) return 'mobile_bar';
    if (closest(el, 'header')) return 'header';
    if (closest(el, '.topbar')) return 'topbar';
    if (closest(el, 'footer')) return 'footer';
    if (closest(el, '.cta-strip')) return 'cta_strip';
    if (closest(el, '.page-hero, .hero')) return 'hero';
    return 'content';
  }
  document.addEventListener('click', function (e) {
    var a = closest(e.target, 'a[href^="tel:"], a[href^="sms:"]');
    if (!a) return;
    track(a.getAttribute('href').indexOf('tel:') === 0 ? 'phone_click' : 'sms_click', { link_location: placeOf(a) });
  });
  var burger = document.querySelector('.burger');
  var nav = document.getElementById('site-nav');
  function setNav(open) {
    if (!nav || !burger) return;
    nav.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    burger.setAttribute('aria-label', open ? T.close : T.open);
  }
  if (burger && nav) {
    burger.addEventListener('click', function () { setNav(!nav.classList.contains('open')); });
    document.addEventListener('keydown', function (e) {
      if ((e.key === 'Escape' || e.key === 'Esc') && nav.classList.contains('open')) { setNav(false); burger.focus(); }
    });
    nav.addEventListener('click', function (e) { if (closest(e.target, 'a')) setNav(false); });
    document.addEventListener('click', function (e) {
      if (nav.classList.contains('open') && !closest(e.target, '#site-nav') && !closest(e.target, '.burger')) setNav(false);
    });
  }
  each('.sub-toggle', function (btn) {
    btn.addEventListener('click', function () {
      var li = closest(btn, 'li');
      var open = !li.classList.contains('sub-open');
      li.classList.toggle('sub-open', open);
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  });
  each('.belt', function (belt) {
    var ul = belt.querySelector('ul'), stop = belt.querySelector('.belt-stop'), calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion:reduce)').matches;
    if (calm) return;
    var copy = ul.cloneNode(true);
    copy.setAttribute('aria-hidden', 'true');
    each('a', function (a) { a.tabIndex = -1; }, copy);
    each('img', function (i) { i.alt = ''; }, copy);
    ul.parentNode.appendChild(copy);
    belt.classList.add('run');
    stop.hidden = false;
    stop.addEventListener('click', function () {
      var off = belt.classList.toggle('paused');
      stop.setAttribute('aria-label', stop.getAttribute(off ? 'data-play' : 'data-pause'));
    });
  });
  each('.map-facade', function (box) {
    var btn = box.querySelector('button');
    if (!btn) return;
    btn.addEventListener('click', function () {
      var f = document.createElement('iframe');
      f.className = 'map';
      f.src = box.getAttribute('data-src');
      f.title = box.getAttribute('data-title') || 'Office map';
      f.setAttribute('loading', 'lazy');
      f.setAttribute('referrerpolicy', 'no-referrer-when-downgrade');
      box.parentNode.replaceChild(f, box);
    });
  });
  var phone = window.matchMedia && window.matchMedia('(pointer:coarse)').matches;
  if (phone) {
    document.documentElement.classList.add('is-phone');
  }
  var ASK = {
    en: { num: { title: 'Text us from your phone', text: 'Send a text to this number:', copy: 'Copy number' },
          msg: { title: 'Not sent yet: one more step', text: 'Copy this message and text it to us, or call and we will take the details by phone.', copy: 'Copy message' }, done: 'Copied', close: 'Close' },
    es: { num: { title: 'Escríbanos desde su teléfono', text: 'Envíe un mensaje de texto a este número:', copy: 'Copiar número' },
          msg: { title: 'Aún no se ha enviado: falta un paso', text: 'Copie este mensaje y envíenoslo por texto, o llámenos y tomaremos los datos por teléfono.', copy: 'Copiar mensaje' }, done: 'Copiado', close: 'Cerrar' },
    fa: { num: { title: 'از تلفن خود پیامک بفرستید', text: 'به این شماره پیامک بفرستید:', copy: 'کپی شماره' },
          msg: { title: 'هنوز ارسال نشده است: یک قدم دیگر', text: 'این پیام را کپی کنید و برای ما پیامک بفرستید، یا تماس بگیرید تا اطلاعات را تلفنی بگیریم.', copy: 'کپی پیام' }, done: 'کپی شد', close: 'بستن' },
    he: { num: { title: 'שלחו לנו הודעה מהטלפון', text: 'שלחו הודעת טקסט למספר הזה:', copy: 'העתקת המספר' },
          msg: { title: 'עדיין לא נשלח: נשאר עוד צעד אחד', text: 'העתיקו את ההודעה ושלחו לנו אותה, או התקשרו ונרשום את הפרטים בטלפון.', copy: 'העתקת ההודעה' }, done: 'הועתק', close: 'סגירה' }
  };
  function askToText(message) {
    var A = ASK[lang] || ASK.en, V = message ? A.msg : A.num, d = document.createElement('dialog');
    if (!d.showModal) return false;
    d.className = 'ask';
    d.setAttribute('aria-labelledby', 'ask-t');
    d.innerHTML = '<h2 id="ask-t"></h2><p></p><a class="num" dir="ltr"></a>' + (message ? '<textarea readonly></textarea>' : '') +
      '<div class="btns"><button type="button" class="btn btn-primary"></button><button type="button" class="btn btn-ghost"></button></div>';
    d.querySelector('h2').textContent = V.title;
    d.querySelector('p').textContent = V.text;
    var num = d.querySelector('.num'), box = d.querySelector('textarea'), btns = d.querySelectorAll('button'), copy = btns[0], close = btns[1];
    num.textContent = CONFIG.phone;
    num.href = 'tel:' + CONFIG.tel;
    if (box) { box.value = message; box.setAttribute('aria-label', V.copy); }
    copy.textContent = V.copy;
    close.textContent = A.close;
    function done() { copy.textContent = A.done; }
    function copyOld() {
      if (box) box.select(); else window.getSelection().selectAllChildren(num);
      try { if (document.execCommand('copy')) done(); } catch (x) {}
    }
    copy.addEventListener('click', function () {
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(message || CONFIG.phone).then(done, copyOld); else copyOld();
    });
    close.addEventListener('click', function () { d.close(); });
    d.addEventListener('click', function (e) { if (e.target === d) d.close(); });
    d.addEventListener('close', function () { d.parentNode.removeChild(d); });
    document.body.appendChild(d);
    d.showModal();
    return true;
  }
  if (!phone) {
    document.addEventListener('click', function (e) {
      var a = closest(e.target, 'a[href^="sms:"]');
      if (a && askToText('')) e.preventDefault();
    });
  }
  each('.chat', function (chat) {
    var q = function (x) { return chat.querySelector(x); };
    var tease = q('.chat-tease'), open = q('.chat-open'), box = q('.chat-box'), one = q('.ch-1'), two = q('.ch-2'), msg = q('#ch-m');
    var seen = false;
    try { seen = !!sessionStorage.getItem('chat'); } catch (x) {}
    function hush() { seen = true; tease.hidden = true; try { sessionStorage.setItem('chat', '1'); } catch (x) {} }
    function isOnline() {
      if (!chat.hasAttribute('data-hours')) return false;
      var h = JSON.parse(chat.getAttribute('data-hours')), la = new Date(new Date().toLocaleString('en-US', { timeZone: 'America/Los_Angeles' })), t = la.getHours() + la.getMinutes() / 60;
      return h.days.indexOf(la.getDay()) !== -1 && t >= h.from && t < h.to;
    }
    if (isOnline()) { chat.classList.add('online'); q('.chat-state').textContent = chat.getAttribute('data-on'); }
    function show(on) {
      hush();
      box.hidden = !on;
      open.setAttribute('aria-expanded', on ? 'true' : 'false');
      chat.classList.toggle('is-open', on);
      if (on) { track('chat_open'); if (!one.hidden) msg.focus({ preventScroll: true }); } else open.focus({ preventScroll: true });
    }
    function next() {
      if (!msg.value.trim()) { msg.value = ''; msg.reportValidity(); return; }
      q('.me').textContent = msg.value.trim();
      one.hidden = true; two.hidden = false;
      q('#ch-p').focus({ preventScroll: true });
    }
    open.addEventListener('click', function () { show(box.hidden); });
    tease.addEventListener('click', function () { show(true); });
    q('.chat-close').addEventListener('click', function () { show(false); });
    q('.ch-next').addEventListener('click', next);
    chat.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !box.hidden) show(false); });
    q('form').addEventListener('submit', function (e) { if (two.hidden) { e.preventDefault(); e.stopImmediatePropagation(); next(); } });
    var forms = [].filter.call(document.querySelectorAll('form.intake'), function (f) { return !chat.contains(f); });
    function place() {
      var h = window.innerHeight;
      chat.classList.toggle('top', window.pageYOffset < h * 0.6 || forms.some(function (f) { var r = f.getBoundingClientRect(); return r.height && r.top < h - 60 && r.bottom > 60; }));
    }
    place();
    window.addEventListener('scroll', function () {
      place();
      if (window.innerWidth > 1020 && !seen && tease.hidden && !chat.classList.contains('top') && window.pageYOffset > window.innerHeight * 1.2) { tease.hidden = false; track('chat_teaser'); setTimeout(hush, 12000); seen = true; }
    }, { passive: true });
  });
  var small = window.matchMedia ? window.matchMedia('(max-width:640px)') : { matches: false }, lists = 0;
  each('footer .cols h2', function (h) {
    var list = h.nextElementSibling, name = h.innerHTML;
    if (!list || list.tagName !== 'UL') return;
    list.id = 'f-list' + (lists += 1);
    function fit() {
      h.innerHTML = small.matches ? '<button type="button" aria-expanded="false" aria-controls="' + list.id + '">' + name + '</button>' : name;
      list.hidden = small.matches;
    }
    h.addEventListener('click', function (e) {
      var b = closest(e.target, 'button');
      if (!b) return;
      list.hidden = !list.hidden;
      b.setAttribute('aria-expanded', list.hidden ? 'false' : 'true');
    });
    fit();
    if (small.addEventListener) small.addEventListener('change', fit);
  });
  each('.share', function (b) {
    if (!navigator.share) return;
    b.hidden = false;
    b.addEventListener('click', function () { navigator.share({ title: document.title, url: location.href }).catch(function () {}); track('share_click'); });
  });
  each('.booking .days', function (box) {
    var d = new Date(), out = '', n = 0, loc = lang === 'fa' ? 'fa-IR-u-ca-gregory' : lang === 'es' ? 'es-US' : lang === 'he' ? 'he-IL' : 'en-US';
    while (n < 8) {
      d.setDate(d.getDate() + 1);
      if (d.getDay() === 0 || d.getDay() === 6) continue;
      if (/^(1\/1|7\/4|12\/25)$/.test((d.getMonth() + 1) + '/' + d.getDate())) continue;
      n++;
      out += '<label class="pick"><input type="radio" name="Day" required value="' + d.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' }) + '"><span><b>' +
        d.toLocaleDateString(loc, { weekday: 'short' }) + '</b>' + d.toLocaleDateString(loc, { month: 'short', day: 'numeric' }) + '</span></label>';
    }
    box.innerHTML = out;
  });
  function messageFrom(form) {
    var f = new FormData(form), lines = [];
    ['Name', 'Phone', 'Case type', 'Day', 'Time', 'Meeting', 'Reply by', 'Message'].forEach(function (k) { var v = f.get(k); if (v) lines.push(k + ': ' + v); });
    var head = form.classList.contains('booking') ? 'Consultation request' : 'Free case review';
    return head + '\n' + lines.join('\n');
  }
  each('form.quick', function (form) {
    var what = form.querySelector('.q-what'), tel = form.querySelector('.q-tel'), picked = form.querySelector('.q-picked'), num = form.querySelector('[name=Phone]');
    if (!what) return;
    function toTel(focus) {
      var on = what.querySelector('input:checked');
      if (!on) { what.querySelector('input').reportValidity(); return; }
      picked.querySelector('b').textContent = on.nextElementSibling.textContent;
      picked.hidden = false; what.hidden = true; tel.hidden = false;
      if (focus) num.focus({ preventScroll: true });
      track('form_start', { form_location: placeOf(form) });
    }
    tel.hidden = true;
    what.addEventListener('click', function (e) { if (e.target.type === 'radio' && e.detail > 0) toTel(true); });
    what.addEventListener('keydown', function (e) { if (e.key === 'Enter' || (e.key === ' ' && e.target.checked)) { e.preventDefault(); if (e.target.type === 'radio') e.target.checked = true; toTel(true); } });
    picked.querySelector('button').addEventListener('click', function () { what.hidden = false; tel.hidden = true; (what.querySelector('input:checked') || what.querySelector('input')).focus({ preventScroll: true }); });
    form.addEventListener('submit', function (e) { if (tel.hidden) { e.preventDefault(); e.stopImmediatePropagation(); toTel(true); } });
  });
  var SEND = { en: 'Text it to us', es: 'Enviar por mensaje de texto', fa: 'ارسال با پیامک', he: 'שליחה בהודעת טקסט' };
  var BADTEL = { en: 'Please enter a phone number with area code.', es: 'Escriba un número de teléfono con código de área.', fa: 'لطفاً شماره تلفن را با کد منطقه وارد کنید.', he: 'נא להזין מספר טלפון עם קידומת אזור.' };
  each('form.intake', function (form) {
    var tel = form.querySelector('[name=Phone]');
    function checkTel() {
      var n = tel.value.replace(/[۰-۹]/g, function (c) { return c.charCodeAt(0) - 1776; }).replace(/\D/g, '').length;
      tel.setCustomValidity(tel.value && n < 10 ? BADTEL[lang] || BADTEL.en : '');
    }
    if (tel && tel.type === 'hidden') tel = null;
    if (tel) tel.addEventListener('input', checkTel);
    var box = form.parentNode;
    var ok = box.querySelector('.form-ok');
    var err = box.querySelector('.form-err');
    var btn = form.querySelector('[type=submit]');
    var label = btn ? btn.innerHTML : '';
    function show(el) { if (el) { el.hidden = false; try { el.focus({ preventScroll: false }); } catch (x) { el.focus(); } } }
    function fail(reason) {
      if (btn) { btn.disabled = false; btn.innerHTML = label; }
      show(err);
      track('form_error', { reason: reason, form_location: placeOf(form) });
    }
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (err) err.hidden = true;
      if (tel) checkTel();
      if (!form.checkValidity()) { form.reportValidity(); return; }
      var trap = form.querySelector('[name=_gotcha]');
      if (trap && trap.value) return;
      var endpoint = CONFIG.formEndpoint || form.getAttribute('action') || '';
      function byText(reason) {
        if (form.classList.contains('details')) { form.hidden = true; show(ok); return; }
        fail(reason);
        if (!phone) { askToText(messageFrom(form)); return; }
        if (err) err.hidden = true;
        var href = 'sms:' + CONFIG.tel + '?&body=' + encodeURIComponent(messageFrom(form)), note = box.querySelector('.form-sms');
        if (note) { each('a.sms-again', function (a) { a.parentNode.removeChild(a); }, note); var a = document.createElement('a'); a.className = 'btn btn-primary sms-again'; a.href = href; a.textContent = SEND[lang] || SEND.en; note.appendChild(a); show(note); }
        window.location.href = href;
      }
      if (!endpoint || endpoint === '#') { byText('not_configured'); return; }
      if (!window.fetch || !window.FormData) { form.submit(); return; }
      if (btn) { btn.disabled = true; btn.textContent = T.sending; }
      var subj = form.querySelector('[name=subject]'), numb = form.querySelector('[name=Phone]');
      if (subj && numb) subj.value = (form.classList.contains('booking') ? 'Appointment request: ' : form.classList.contains('chat-form') ? 'Website chat: ' : form.classList.contains('details') ? 'More details from ' : 'New lead: ') + numb.value;
      window.fetch(endpoint, { method: 'POST', body: new URLSearchParams(new FormData(form)).toString(), headers: { 'Content-Type': 'application/x-www-form-urlencoded', Accept: 'application/json' } })
        .then(function (r) {
          if (!r.ok) throw new Error('HTTP ' + r.status);
          if (ok && form.classList.contains('booking')) {
            var picked = [].map.call(form.querySelectorAll('.pick input:checked + span'), function (x) { return (x.innerText || x.textContent).replace(/\s+/g, ' ').trim(); }), line = document.createElement('p');
            line.className = 'ok-when'; line.textContent = picked.join(' · ');
            ok.insertBefore(line, ok.querySelector('strong').nextSibling);
          }
          form.hidden = true;
          if (err) err.hidden = true;
          each('.form-sms', function (n) { n.hidden = true; }, box);
          var more = form.classList.contains('quick') ? box.querySelector('form.details') : null;
          if (more) {
            more.querySelector('[name=Phone]').value = tel.value;
            var c = form.querySelector('input[type=radio]:checked');
            if (c) { var h = document.createElement('input'); h.type = 'hidden'; h.name = 'Case type'; h.value = c.value; more.appendChild(h); }
            more.hidden = false;
            more.querySelector('.got').focus({ preventScroll: true });
          } else show(ok);
          track(form.classList.contains('booking') ? 'book_request' : form.classList.contains('details') ? 'lead_details' : 'generate_lead', { form_location: placeOf(form) });
        })
        .catch(function () { byText('network'); });
    });
  });
  var y = document.getElementById('yr');
  if (y) y.textContent = String(new Date().getFullYear());
})();
