/* ==========================================================================
   DI BAG HOUSE — motion.js
   Replaces the old hero slider with a scroll-pinned "chapter" sequence,
   and adds 3D tilt, the dock, and magnetic buttons.
   Runs before app.js.
   ========================================================================== */
(function () {
  'use strict';

  var $  = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var esc = function (s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };
  var clamp = function (v, a, b) { return v < a ? a : v > b ? b : v; };

  /* ------------------------------------------------- 1. CHAPTER HERO ------ */
  // Each chapter gets its own palette. Cycled across SLIDES.
  var TONES = [
    { cls: 'tone-dark',  bg: '#0B1310', fg: '#F8F5EF', ac: '#F0592C' },
    { cls: 'tone-green', bg: '#015628', fg: '#F8F5EF', ac: '#FFC46B' },
    { cls: 'tone-dark',  bg: '#111B16', fg: '#F8F5EF', ac: '#F0592C' },
    { cls: 'tone-cream', bg: '#F8F5EF', fg: '#1E2A23', ac: '#029344' },
    { cls: 'tone-green', bg: '#01702F', fg: '#F8F5EF', ac: '#FFC46B' }
  ];

  function lines(title) {
    var w = title.split(/\s+/), out = [], i;
    for (i = 0; i < w.length; i += 2) out.push(w.slice(i, i + 2).join(' '));
    return out;
  }

  function buildHero() {
    var ch = $('#home');
    if (!ch || typeof SLIDES === 'undefined') return null;
    ch.style.setProperty('--n', SLIDES.length);

    var bgs = SLIDES.map(function (s, i) {
      return '<div class="ch__bg' + (i ? '' : ' on') + '">' +
             '<img src="' + s.img + '" alt="" ' + (i ? 'loading="lazy"' : 'fetchpriority="high"') + ' decoding="async">' +
             '</div>';
    }).join('');

    var shots = SLIDES.map(function (s, i) {
      return '<img src="' + s.img + '" alt="' + esc(s.title) + '" class="' + (i ? '' : 'on') + '" ' +
             (i ? 'loading="lazy"' : 'fetchpriority="high"') + ' decoding="async">';
    }).join('');

    var rail = SLIDES.map(function (s, i) {
      return '<button type="button" aria-label="' + esc(s.title) + '"><i></i></button>';
    }).join('');

    ch.innerHTML = '' +
      '<div class="stick">' +
        '<div class="ch__bgs">' + bgs + '</div>' +
        '<div class="wrap ch__inner">' +
          '<div class="ch__txt">' +
            '<p class="ch__kicker"><span class="sw" id="chKicker"></span></p>' +
            '<h1 class="mega" id="chTitle"></h1>' +
            '<p class="ch__lede"><span class="sw" id="chLede"></span></p>' +
            '<div class="ch__cta sw" id="chCta"></div>' +
          '</div>' +
          '<figure class="ch__shot" id="chShot">' + shots +
            '<figcaption class="sw" id="chCap"></figcaption>' +
          '</figure>' +
        '</div>' +
        '<div class="ch__ui">' +
          '<div>' +
            '<div class="ch__num"><b id="chCur">01</b> / <span id="chTot">0' + SLIDES.length + '</span></div>' +
            '<div class="ch__rail" id="chRail">' + rail + '</div>' +
          '</div>' +
          '<div class="ch__hint"><i></i> Scroll</div>' +
        '</div>' +
      '</div>';
    return ch;
  }

  function startHero() {
    var ch = buildHero();
    if (!ch) return;

    var stick   = $('.stick', ch);
    var bgEls   = $$('.ch__bg', ch);
    var shotEls = $$('#chShot img', ch);
    var railEls = $$('#chRail button', ch);
    var kicker = $('#chKicker'), title = $('#chTitle'), lede = $('#chLede'),
        cta = $('#chCta'), cap = $('#chCap'), cur = $('#chCur'), shot = $('#chShot');
    var n = SLIDES.length, idx = -1, swapping = false;

    function paint(i) {
      var s = SLIDES[i], t = TONES[i % TONES.length];
      kicker.textContent = s.kicker;
      lede.textContent = s.text;
      cap.textContent = s.kicker;
      cta.innerHTML = '<a class="btn btn--light mag" href="' + s.cta.href + '"><span>' + esc(s.cta.label) + '</span></a>' +
                      '<button class="btn btn--ghost mag js-cart-open" type="button"><span>View cart</span></button>';
      title.innerHTML = lines(s.title).map(function (l, k) {
        return '<span class="ln"><span style="transition-delay:' + (k * 0.07) + 's">' + esc(l) + '</span></span>';
      }).join('');
      bgEls.forEach(function (b, k) { b.classList.toggle('on', k === i); });
      shotEls.forEach(function (b, k) { b.classList.toggle('on', k === i); });
      railEls.forEach(function (b, k) { b.classList.toggle('on', k === i); });
      if (cur) cur.textContent = String(i + 1).padStart(2, '0');

      stick.className = 'stick ' + t.cls;
      stick.style.setProperty('--tone-bg', t.bg);
      stick.style.setProperty('--tone-fg', t.fg);
      stick.style.setProperty('--tone-ac', t.ac);
      // magnetic buttons are rebuilt with the CTA
      bindMagnets(cta);
    }

    function go(i) {
      i = clamp(i, 0, n - 1);
      if (i === idx) return;
      if (REDUCED) { idx = i; paint(i); return; }
      if (swapping) return;
      swapping = true;
      stick.classList.add('leaving');
      setTimeout(function () {
        idx = i;
        paint(i);
        requestAnimationFrame(function () {
          stick.classList.remove('leaving');
          swapping = false;
        });
      }, 330);
    }

    var ticking = false;
    function onScroll() {
      var r = ch.getBoundingClientRect();
      var span = ch.offsetHeight - window.innerHeight;
      var p = clamp(-r.top / (span || 1), 0, 1);     // 0..1 across the whole section
      var exact = p * n;
      var i = clamp(Math.floor(exact), 0, n - 1);
      var within = clamp(exact - i, 0, 1);            // 0..1 inside this chapter

      go(i);

      // per-chapter progress drives the rail fill, backdrop zoom and photo drift
      railEls.forEach(function (b, k) {
        var f = k < i ? 1 : k > i ? 0 : within;
        b.firstChild.style.setProperty('--f', f.toFixed(3));
      });
      var active = bgEls[i] && bgEls[i].firstChild;
      if (active) active.style.setProperty('--z', (1.16 + within * 0.1).toFixed(3));
      if (shot) {
        shot.style.setProperty('--shotY', (-within * 26).toFixed(1) + 'px');
        shot.style.setProperty('--shotS', (1 + within * 0.03).toFixed(3));
      }
      ticking = false;
    }

    window.addEventListener('scroll', function () {
      if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
    }, { passive: true });
    window.addEventListener('resize', onScroll);

    // rail click jumps to that chapter
    railEls.forEach(function (b, k) {
      b.addEventListener('click', function () {
        var span = ch.offsetHeight - window.innerHeight;
        window.scrollTo({
          top: ch.offsetTop + (span * (k + 0.5)) / n,
          behavior: REDUCED ? 'auto' : 'smooth'
        });
      });
    });

    paint(0); idx = 0;
    onScroll();
  }

  /* ------------------------------------------------------- 2. 3D TILT ----- */
  function bindTilt() {
    if (REDUCED || window.matchMedia('(pointer: coarse)').matches) return;
    document.addEventListener('mousemove', function (e) {
      var el = e.target.closest ? e.target.closest('.card') : null;
      if (!el) return;
      var r = el.getBoundingClientRect();
      var px = (e.clientX - r.left) / r.width;
      var py = (e.clientY - r.top) / r.height;
      el.style.setProperty('--ry', ((px - 0.5) * 11).toFixed(2) + 'deg');
      el.style.setProperty('--rx', ((0.5 - py) * 11).toFixed(2) + 'deg');
      el.style.setProperty('--mx', (px * 100).toFixed(1) + '%');
      el.style.setProperty('--my', (py * 100).toFixed(1) + '%');
    }, { passive: true });
    document.addEventListener('mouseout', function (e) {
      var el = e.target.closest ? e.target.closest('.card') : null;
      if (!el || (e.relatedTarget && el.contains(e.relatedTarget))) return;
      el.style.setProperty('--rx', '0deg');
      el.style.setProperty('--ry', '0deg');
    }, { passive: true });
  }

  /* ------------------------------------------------ 3. MAGNETIC BUTTONS --- */
  function bindMagnets(scope) {
    if (REDUCED || window.matchMedia('(pointer: coarse)').matches) return;
    $$('.mag', scope || document).forEach(function (el) {
      if (el.dataset.mag) return;
      el.dataset.mag = '1';
      el.addEventListener('mousemove', function (e) {
        var r = el.getBoundingClientRect();
        el.classList.add('pulling');
        el.style.setProperty('--gx', ((e.clientX - r.left - r.width / 2) * 0.22).toFixed(1) + 'px');
        el.style.setProperty('--gy', ((e.clientY - r.top - r.height / 2) * 0.3).toFixed(1) + 'px');
      });
      el.addEventListener('mouseleave', function () {
        el.classList.remove('pulling');
        el.style.setProperty('--gx', '0px');
        el.style.setProperty('--gy', '0px');
      });
    });
  }

  /* ------------------------------------------------------------ 4. DOCK --- */
  function buildDock() {
    var dock = $('#dock');
    if (!dock || typeof PRODUCTS === 'undefined') return;
    var cats = PRODUCTS.map(function (p) { return p.cat; })
      .filter(function (v, i, a) { return a.indexOf(v) === i; }).slice(0, 6);

    dock.innerHTML =
      '<div class="dock-jars">' + cats.map(function (c) {
        var p = PRODUCTS.filter(function (x) { return x.cat === c; })[0];
        var short = c.split(' ')[0].replace('&', '');
        return '<button type="button" data-cat="' + esc(c) + '" aria-current="false" title="' + esc(c) + '">' +
          '<img src="' + p.img + '" alt="" loading="lazy">' + esc(short) + '</button>';
      }).join('') + '</div>' +
      '<a class="dock-wa" data-wa-link href="#" target="_blank" rel="noopener">' +
        '<svg viewBox="0 0 32 32"><path d="M16 3a13 13 0 0 0-11.1 19.8L3 29l6.4-1.8A13 13 0 1 0 16 3Zm7.1 18.3c-.3.9-1.7 1.7-2.4 1.8-.6.1-1.4.1-2.3-.1a19 19 0 0 1-7.6-6.6c-.6-.8-1.5-2.3-1.5-3.8s.8-2.3 1.1-2.6c.3-.3.7-.4.9-.4h.7c.2 0 .5-.1.8.6l1.1 2.6c.1.2.2.5 0 .8l-.4.6-.6.6c-.2.2-.4.4-.2.8a11.7 11.7 0 0 0 5.4 4.7c.4.2.6.2.8-.1l1.1-1.3c.3-.3.5-.2.8-.1l2.5 1.2c.4.2.6.3.7.4.1.3.1.8-.2 1.6Z"/></svg>' +
        '<span><b>Order on WhatsApp</b><small>We reply with the price</small></span>' +
      '</a>';

    // clicking a jar filters the shop and scrolls there
    dock.addEventListener('click', function (e) {
      var b = e.target.closest('.dock-jars button'); if (!b) return;
      var cat = b.dataset.cat;
      $$('.dock-jars button', dock).forEach(function (x) {
        x.setAttribute('aria-current', String(x === b));
      });
      var chip = $$('#filters .chip').filter(function (c) { return c.dataset.cat === cat; })[0];
      if (chip) chip.click();
      var shop = $('#shop');
      if (shop) window.scrollTo({ top: shop.offsetTop - 80, behavior: REDUCED ? 'auto' : 'smooth' });
    });

    // show the dock once the hero is behind us, hide it over the footer
    var ft = $('.ft'), hero = $('#home');
    function toggle() {
      var y = window.pageYOffset;
      var end = hero ? hero.offsetTop + hero.offsetHeight - window.innerHeight * 0.5
                     : window.innerHeight * 0.9;
      var atEnd = ft && ft.getBoundingClientRect().top < window.innerHeight - 40;
      dock.classList.toggle('up', y > end && !atEnd);
    }
    window.addEventListener('scroll', toggle, { passive: true });
    toggle();
  }

  /* ------------------------------------------------------------ 5. BOOT --- */
  function boot() {
    startHero();
    bindTilt();
    bindMagnets(document);
    buildDock();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();

  window.DIMotion = { magnets: bindMagnets };
}());
