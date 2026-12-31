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
             '<img src="' + (s.bg || s.img) + '" alt="" ' + (i ? 'loading="lazy"' : 'fetchpriority="high"') + ' decoding="async">' +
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
    var bgEls   = $$('.chap__bg', ch);
    var shotEls = $$('#chShot img', ch);
    var railEls = $$('#chRail button', ch);
    var kicker = $('#chKicker'), title = $('#chTitle'), lede = $('#chLede'),
        cta = $('#chCta'), cap = $('#chCap'), cur = $('#chCur'), shot = $('#chShot');
    var n = SLIDES.length, idx = -1, swapping = null;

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
      idx = i;
      if (REDUCED) { paint(i); return; }
      stick.classList.add('leaving');
      clearTimeout(swapping);
      swapping = setTimeout(function () {
        paint(idx);                       // always paint the *latest* chapter
        requestAnimationFrame(function () { stick.classList.remove('leaving'); });
      }, 280);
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
          '<img src="' + p.img.replace(/\.jpg$/, '-480.jpg') + '" alt="" width="42" height="42" loading="lazy" decoding="async">' + esc(short) + '</button>';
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

/* ==========================================================================
   DI BAG HOUSE — trail.js (appended to motion.js)
   A single bag icon travels a solid line that weaves around the sections.
   The line draws itself as you scroll; the bag rides its leading edge.
   ========================================================================== */
(function () {
  'use strict';
  var $  = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var clamp = function (v, a, b) { return v < a ? a : v > b ? b : v; };

  var HOST = $('#trail');
  if (!HOST) return;

  // Sections the line should weave around, in page order.
  var ANCHOR_IDS = ['about', 'collections', 'shop', 'craft', 'lookbook', 'visit', 'faq'];

  var svg, pathEl, ghostEl, rider, dots = [], len = 0, pts = [], bagScale = 1;

  /* Catmull-Rom through the waypoints -> smooth cubic bezier path. */
  function curveThrough(p) {
    if (p.length < 2) return '';
    var d = 'M' + p[0].x.toFixed(1) + ' ' + p[0].y.toFixed(1);
    for (var i = 0; i < p.length - 1; i++) {
      var p0 = p[i - 1] || p[i], p1 = p[i], p2 = p[i + 1], p3 = p[i + 2] || p2;
      var c1x = p1.x + (p2.x - p0.x) / 6, c1y = p1.y + (p2.y - p0.y) / 6;
      var c2x = p2.x - (p3.x - p1.x) / 6, c2y = p2.y - (p3.y - p1.y) / 6;
      d += 'C' + c1x.toFixed(1) + ' ' + c1y.toFixed(1) + ',' +
                 c2x.toFixed(1) + ' ' + c2y.toFixed(1) + ',' +
                 p2.x.toFixed(1) + ' ' + p2.y.toFixed(1);
    }
    return d;
  }

  function build() {
    var secs = ANCHOR_IDS.map(function (id) { return document.getElementById(id); }).filter(Boolean);
    if (secs.length < 2) return;

    var main = $('#main');
    var mainTop = main.getBoundingClientRect().top + window.pageYOffset;
    var first = secs[0].getBoundingClientRect().top + window.pageYOffset;
    var lastEl = secs[secs.length - 1];
    var last = lastEl.getBoundingClientRect().bottom + window.pageYOffset;

    var top = first - 70;                 // start a little above the first section
    var H = Math.max(200, last - top - 40);
    var W = main.offsetWidth;

    HOST.style.top = (top - mainTop) + 'px';
    HOST.style.height = H + 'px';

    // waypoints: one per section centre, alternating sides so the line weaves
    var narrow = W < 900;
    bagScale = W < 620 ? 0.74 : narrow ? 0.86 : 1;
    pts = secs.map(function (el, i) {
      var r = el.getBoundingClientRect();
      var cy = r.top + window.pageYOffset + el.offsetHeight / 2 - top;
      var side = i % 2 === 0 ? 1 : -1;
      var amp = W < 620 ? 0.24 : narrow ? 0.30 : 0.40;
      var x = W / 2 + side * W * amp;
      return { x: clamp(x, 26, W - 26), y: cy };
    });
    // lead-in and lead-out so the line does not start or stop abruptly
    pts.unshift({ x: W / 2, y: 0 });
    pts.push({ x: W / 2, y: H });

    var d = curveThrough(pts);
    svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
    svg.setAttribute('width', W);
    svg.setAttribute('height', H);
    ghostEl.setAttribute('d', d);
    pathEl.setAttribute('d', d);
    len = pathEl.getTotalLength();
    pathEl.style.strokeDasharray = len;
    pathEl.style.strokeDashoffset = len;

    // a marker on the line beside each section
    dots.forEach(function (n) { n.remove(); });
    dots = pts.slice(1, -1).map(function (p) {
      var c = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      c.setAttribute('cx', p.x); c.setAttribute('cy', p.y); c.setAttribute('r', 6);
      c.setAttribute('class', 'trail__dot');
      svg.insertBefore(c, rider);
      return c;
    });
    update();
  }

  function update() {
    if (!len) return;
    var r = HOST.getBoundingClientRect();
    // draw to a point a little below the middle of the screen
    var p = clamp((window.innerHeight * 0.62 - r.top) / (r.height || 1), 0, 1);
    var drawn = len * p;
    pathEl.style.strokeDashoffset = (len - drawn);

    var pt = pathEl.getPointAtLength(drawn);
    var ahead = pathEl.getPointAtLength(Math.min(len, drawn + 14));
    var ang = Math.atan2(ahead.y - pt.y, ahead.x - pt.x) * 180 / Math.PI;
    // keep the bag upright; let it lean with the curve
    var lean = clamp(ang - 90, -26, 26);
    rider.setAttribute('transform',
      'translate(' + pt.x.toFixed(1) + ',' + pt.y.toFixed(1) + ') rotate(' + lean.toFixed(1) +
      ') scale(' + bagScale + ')');
    rider.style.opacity = p > 0.002 && p < 0.999 ? 1 : 0;

    dots.forEach(function (c, i) {
      var dp = pts[i + 1];
      c.classList.toggle('lit', pt.y >= dp.y - 4);
    });
  }

  /* ---- markup ---- */
  HOST.innerHTML =
    '<svg xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">' +
      '<defs>' +
        '<linearGradient id="trailGrad" x1="0" y1="0" x2="0" y2="1">' +
          '<stop offset="0%" stop-color="#029344"/>' +
          '<stop offset="55%" stop-color="#14B55C"/>' +
          '<stop offset="100%" stop-color="#F0592C"/>' +
        '</linearGradient>' +
      '</defs>' +
      '<path class="trail__ghost"></path>' +
      '<path class="trail__line"></path>' +
      '<g class="trail__bag">' +
        '<circle r="21" class="trail__bag-bg"></circle>' +
        '<g transform="translate(-11,-11) scale(0.92)">' +
          '<path class="trail__bag-i" d="M7 9V7.4a5 5 0 0 1 10 0V9"/>' +
          '<path class="trail__bag-i" d="M4.6 9h14.8l-1.1 10.8a2.1 2.1 0 0 1-2.1 1.9H7.8a2.1 2.1 0 0 1-2.1-1.9Z"/>' +
        '</g>' +
      '</g>' +
    '</svg>';
  svg = $('svg', HOST);
  ghostEl = $('.trail__ghost', HOST);
  pathEl = $('.trail__line', HOST);
  rider = $('.trail__bag', HOST);

  if (REDUCED) { HOST.style.display = 'none'; return; }

  var ticking = false;
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; requestAnimationFrame(function () { update(); ticking = false; }); }
  }, { passive: true });

  var rt;
  window.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(build, 180); });
  window.addEventListener('load', function () { setTimeout(build, 120); });
  if (document.readyState === 'complete') setTimeout(build, 120);
  else setTimeout(build, 600);   // first pass before images finish
}());
