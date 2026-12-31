/* ==========================================================================
   DI STORE — app.js
   Loader · cursor · header · hero · reveals · parallax · shop · cart
   · WhatsApp checkout · lookbook · reviews · FAQ · toasts
   ========================================================================== */
(function () {
  'use strict';

  var $  = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var money = function (n) { return STORE.currency + ' ' + Number(n).toLocaleString('en-IN'); };
  var esc = function (s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };

  /* ---------------------------------------------------------------- TOASTS */
  var toastBox = $('#toasts');
  function toast(msg, ms) {
    if (!toastBox) return;
    var t = document.createElement('div');
    t.className = 'toast';
    t.innerHTML = msg;
    toastBox.appendChild(t);
    setTimeout(function () {
      t.classList.add('out');
      setTimeout(function () { t.remove(); }, 400);
    }, ms || 2600);
  }

  /* ---------------------------------------------------------------- LOADER */
  (function loader() {
    var el = $('#loader'); if (!el) return;
    var bar = $('.ld__bar i', el), pct = $('.ld__pct', el), v = 0;
    var tick = setInterval(function () {
      v = Math.min(100, v + Math.random() * 18 + 6);
      if (bar) bar.style.width = v + '%';
      if (pct) pct.textContent = Math.round(v) + '%';
      if (v >= 100) {
        clearInterval(tick);
        setTimeout(function () {
          el.classList.add('done');
          document.body.classList.remove('is-locked');
          startHero();
        }, 320);
      }
    }, REDUCED ? 30 : 150);
  }());

  /* ---------------------------------------------------------------- CURSOR */
  (function cursor() {
    if (window.matchMedia('(pointer: coarse)').matches || REDUCED) return;
    var ring = $('#cursor'), dot = $('#cursorDot');
    if (!ring || !dot) return;
    var mx = 0, my = 0, rx = 0, ry = 0;
    document.addEventListener('mousemove', function (e) {
      mx = e.clientX; my = e.clientY;
      dot.style.transform = 'translate(' + mx + 'px,' + my + 'px)';
    });
    (function raf() {
      rx += (mx - rx) * 0.16; ry += (my - ry) * 0.16;
      ring.style.transform = 'translate(' + rx + 'px,' + ry + 'px)';
      requestAnimationFrame(raf);
    }());
    document.addEventListener('mouseover', function (e) {
      var t = e.target.closest('a,button,.look figure,.rail__card,input,select,textarea');
      ring.classList.toggle('grow', !!t);
    });
  }());

  /* ---------------------------------------------------------- HEADER / NAV */
  (function header() {
    var hdr = $('#hdr'), prog = $('#prog'), top = $('#toTop'), last = 0;
    function onScroll() {
      var y = window.pageYOffset;
      var h = document.documentElement.scrollHeight - window.innerHeight;
      if (prog) prog.style.width = (h > 0 ? (y / h) * 100 : 0) + '%';
      if (hdr) {
        hdr.classList.toggle('stuck', y > window.innerHeight * 0.82);
        hdr.classList.toggle('hide', y > last && y > 600 && !document.body.classList.contains('menu-open'));
      }
      if (top) top.classList.toggle('on', y > 900);
      last = y;
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    if (top) top.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: REDUCED ? 'auto' : 'smooth' }); });

    var burger = $('#burger'), mnav = $('#mnav');
    function closeMenu() {
      document.body.classList.remove('menu-open');
      if (mnav) mnav.classList.remove('open');
      document.body.classList.remove('is-locked');
    }
    if (burger && mnav) {
      burger.addEventListener('click', function () {
        var open = !mnav.classList.contains('open');
        mnav.classList.toggle('open', open);
        document.body.classList.toggle('menu-open', open);
        document.body.classList.toggle('is-locked', open);
        burger.setAttribute('aria-expanded', String(open));
        $$('a', mnav).forEach(function (a, i) { a.style.transitionDelay = (open ? 0.18 + i * 0.06 : 0) + 's'; });
      });
      $$('a', mnav).forEach(function (a) { a.addEventListener('click', closeMenu); });
    }

    // active section highlight
    var links = $$('.nav a[href^="#"]');
    var secs = links.map(function (a) { return $(a.getAttribute('href')); }).filter(Boolean);
    if (secs.length && 'IntersectionObserver' in window) {
      new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          if (!e.isIntersecting) return;
          links.forEach(function (a) { a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id); });
        });
      }, { rootMargin: '-45% 0px -50% 0px' }).observe ,
      secs.forEach(function (s) {
        new IntersectionObserver(function (es) {
          es.forEach(function (e) {
            if (!e.isIntersecting) return;
            links.forEach(function (a) { a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id); });
          });
        }, { rootMargin: '-45% 0px -50% 0px' }).observe(s);
      });
    }
  }());

  /* ------------------------------------------------------------------ HERO */
  var heroTimer = null, heroIdx = 0;
  function startHero() {
    var slides = $$('.slide'), dots = $$('#heroDots button'), thumbs = $$('#heroThumbs button');
    var cur = $('#heroCur'), tot = $('#heroTot');
    if (!slides.length) return;
    if (tot) tot.textContent = String(slides.length).padStart(2, '0');

    function go(i) {
      heroIdx = (i + slides.length) % slides.length;
      slides.forEach(function (s, n) { s.classList.toggle('on', n === heroIdx); });
      dots.forEach(function (d, n) {
        d.classList.remove('on');
        if (n === heroIdx) { void d.offsetWidth; d.classList.add('on'); }
        d.setAttribute('aria-selected', String(n === heroIdx));
      });
      thumbs.forEach(function (t, n) { t.classList.toggle('on', n === heroIdx); });
      if (cur) cur.textContent = String(heroIdx + 1).padStart(2, '0');
      restart();
    }
    function restart() {
      clearInterval(heroTimer);
      if (!REDUCED) heroTimer = setInterval(function () { go(heroIdx + 1); }, 7000);
    }
    dots.forEach(function (d, n) { d.addEventListener('click', function () { go(n); }); });
    thumbs.forEach(function (t, n) { t.addEventListener('click', function () { go(n); }); });
    document.addEventListener('keydown', function (e) {
      if (!$('#home')) return;
      if (e.key === 'ArrowRight') go(heroIdx + 1);
      if (e.key === 'ArrowLeft') go(heroIdx - 1);
    });
    // swipe
    var sx = null, hero = $('#home');
    if (hero) {
      hero.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; }, { passive: true });
      hero.addEventListener('touchend', function (e) {
        if (sx === null) return;
        var d = e.changedTouches[0].clientX - sx;
        if (Math.abs(d) > 55) go(heroIdx + (d < 0 ? 1 : -1));
        sx = null;
      });
    }
    go(0);
  }

  /* --------------------------------------------------------------- REVEALS */
  (function reveals() {
    if (!('IntersectionObserver' in window)) {
      $$('[data-rv],.stag,.split').forEach(function (e) { e.classList.add('in'); });
      return;
    }
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        var el = e.target, d = parseFloat(el.dataset.delay || 0);
        setTimeout(function () { el.classList.add('in'); }, d * 1000);
        if (el.classList.contains('stag')) {
          $$(':scope > *', el).forEach(function (c, i) { c.style.transitionDelay = (i * 0.09) + 's'; });
        }
        io.unobserve(el);
      });
    }, { rootMargin: '0px 0px -12% 0px', threshold: 0.12 });
    $$('[data-rv],.stag,.split').forEach(function (e) { io.observe(e); });

    // split headline letters
    $$('.split').forEach(function (el) {
      if (el.dataset.done) return; el.dataset.done = 1;
      var words = el.textContent.trim().split(/\s+/);
      el.innerHTML = words.map(function (w, wi) {
        var chars = w.split('').map(function (c, i) {
          return '<span class="ch" style="transition-delay:' + ((wi * 0.05) + (i * 0.028)) + 's">' + esc(c) + '</span>';
        }).join('');
        return '<span class="wd">' + chars + '</span>';
      }).join(' ');
    });
  }());

  /* -------------------------------------------------------------- PARALLAX */
  (function parallax() {
    if (REDUCED) return;
    var items = $$('.par');
    if (!items.length) return;
    var ticking = false;
    function run() {
      var vh = window.innerHeight;
      items.forEach(function (el) {
        var r = el.getBoundingClientRect();
        if (r.bottom < -200 || r.top > vh + 200) return;
        var sp = parseFloat(el.dataset.speed || 0.14);
        var off = ((r.top + r.height / 2) - vh / 2) * -sp;
        el.style.transform = 'translate3d(0,' + off.toFixed(2) + 'px,0)';
      });
      ticking = false;
    }
    window.addEventListener('scroll', function () {
      if (!ticking) { ticking = true; requestAnimationFrame(run); }
    }, { passive: true });
    window.addEventListener('resize', run);
    run();
  }());

  /* -------------------------------------------------------------- COUNTERS */
  (function counters() {
    var els = $$('[data-count]');
    if (!els.length || !('IntersectionObserver' in window)) {
      els.forEach(function (e) { e.textContent = e.dataset.count; });
      return;
    }
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        var el = e.target, end = parseFloat(el.dataset.count), suf = el.dataset.suffix || '';
        if (REDUCED) { el.textContent = end + suf; io.unobserve(el); return; }
        var t0 = null, dur = 1700;
        function step(t) {
          if (!t0) t0 = t;
          var p = Math.min(1, (t - t0) / dur);
          var e2 = 1 - Math.pow(1 - p, 3);
          el.textContent = Math.round(end * e2).toLocaleString('en-IN') + suf;
          if (p < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
        io.unobserve(el);
      });
    }, { threshold: 0.5 });
    els.forEach(function (e) { io.observe(e); });
  }());

  /* ------------------------------------------------------------- DRAG RAIL */
  (function rail() {
    var r = $('#rail'); if (!r) return;
    var down = false, sx = 0, sl = 0;
    r.addEventListener('mousedown', function (e) { down = true; sx = e.pageX; sl = r.scrollLeft; r.classList.add('drag'); });
    window.addEventListener('mouseup', function () { down = false; r.classList.remove('drag'); });
    r.addEventListener('mouseleave', function () { down = false; r.classList.remove('drag'); });
    r.addEventListener('mousemove', function (e) {
      if (!down) return; e.preventDefault();
      r.scrollLeft = sl - (e.pageX - sx) * 1.35;
    });
  }());
