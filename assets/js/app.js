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
  // A product with price === null is shown as "Price on WhatsApp" instead of a number.
  var hasPrice = function (p) { return typeof p.price === 'number' && p.price > 0; };
  var ASK = 'Price on WhatsApp';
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

  /* ------------------------------------------------------------------ SHOP */
  var grid = $('#grid'), filterBox = $('#filters'), activeCat = 'All';

  function cardHTML(p) {
    var sale = hasPrice(p) && p.was && p.was > p.price;
    var bcls = p.badge === 'New' ? 'new' : (p.badge === 'Offer' ? 'offer' : '');
    var badge = p.badge ? '<span class="card__badge ' + bcls + '">' + esc(p.badge) + '</span>'
              : (sale ? '<span class="card__badge sale">Save ' + money(p.was - p.price) + '</span>' : '');
    var low = typeof p.stock === 'number' && p.stock <= 3;
    var priceHTML = hasPrice(p)
      ? '<p class="card__price">' + money(p.price) + (sale ? ' <s>' + money(p.was) + '</s>' : '') + '</p>'
      : '<p class="card__price ask">' + ASK + '</p>';
    var stockHTML = typeof p.stock === 'number'
      ? '<p class="card__stock ' + (low ? '' : 'ok') + '">' + (low ? 'Only ' + p.stock + ' left' : 'In stock') + '</p>'
      : '';
    return '' +
    '<article class="card" data-id="' + p.id + '" data-cat="' + esc(p.cat) + '">' +
      '<div class="card__media">' + badge +
        '<img src="' + p.img + '" alt="' + esc(p.alt) + '" loading="lazy" decoding="async">' +
        '<div class="card__ov">' +
          '<button class="btn btn--light js-view" type="button"><span>Details</span></button>' +
          '<button class="btn btn--brass js-add" type="button"><span>Add to cart</span></button>' +
        '</div>' +
      '</div>' +
      '<div class="card__body">' +
        '<p class="card__cat">' + esc(p.cat) + '</p>' +
        '<h3 class="card__name">' + esc(p.name) + '</h3>' +
        '<p class="card__blurb">' + esc(p.blurb) + '</p>' +
        priceHTML + stockHTML +
      '</div>' +
    '</article>';
  }

  function renderShop() {
    if (!grid) return;
    grid.innerHTML = PRODUCTS.map(cardHTML).join('');
    $$('.card', grid).forEach(function (c, i) {
      c.setAttribute('data-rv', 'up');
      c.dataset.delay = (i % 4) * 0.08;
    });
  }

  function renderFilters() {
    if (!filterBox) return;
    var cats = ['All'].concat(PRODUCTS.map(function (p) { return p.cat; }).filter(function (v, i, a) { return a.indexOf(v) === i; }));
    filterBox.innerHTML = cats.map(function (c) {
      var n = c === 'All' ? PRODUCTS.length : PRODUCTS.filter(function (p) { return p.cat === c; }).length;
      return '<button class="chip' + (c === 'All' ? ' on' : '') + '" type="button" data-cat="' + esc(c) + '">' + esc(c) + '<b>' + n + '</b></button>';
    }).join('');
    filterBox.addEventListener('click', function (e) {
      var b = e.target.closest('.chip'); if (!b) return;
      activeCat = b.dataset.cat;
      $$('.chip', filterBox).forEach(function (c) { c.classList.toggle('on', c === b); });
      applyFilter();
    });
  }

  function applyFilter() {
    var shown = 0;
    $$('.card', grid).forEach(function (c) {
      var hit = activeCat === 'All' || c.dataset.cat === activeCat;
      if (hit) shown++;
      c.classList.add('fading');
      setTimeout(function () {
        c.classList.toggle('gone', !hit);
        if (hit) requestAnimationFrame(function () { c.classList.remove('fading'); });
      }, 220);
    });
    var empty = $('#shopEmpty');
    if (empty) setTimeout(function () { empty.hidden = shown > 0; }, 240);
  }

  /* ------------------------------------------------------------ QUICK VIEW */
  var modal = $('#modal');
  function openModal(p) {
    if (!modal) return;
    var sale = hasPrice(p) && p.was && p.was > p.price;
    var mPrice = hasPrice(p)
      ? '<p class="modal__price">' + money(p.price) + (sale ? ' <s>' + money(p.was) + '</s>' : '') + '</p>'
      : '<p class="modal__price ask">' + ASK + '</p>';
    var mBtn = hasPrice(p) ? 'Add to cart \u00b7 ' + money(p.price) : 'Add to cart';
    $('#modalBody').innerHTML = '' +
      '<div class="modal__media"><img src="' + p.img + '" alt="' + esc(p.alt) + '"></div>' +
      '<div class="modal__c">' +
        '<p class="kicker">' + esc(p.cat) + '</p>' +
        '<h3>' + esc(p.name) + '</h3>' +
        mPrice +
        '<p>' + esc(p.blurb) + '</p>' +
        '<dl class="spec">' +
          '<div><dt>Colour</dt><dd>' + esc(p.color) + '</dd></div>' +
          '<div><dt>Material</dt><dd>' + esc(p.material) + '</dd></div>' +
          '<div><dt>Dimensions</dt><dd>' + esc(p.size) + '</dd></div>' +
          '<div><dt>Strap</dt><dd>' + esc(p.strap) + '</dd></div>' +
        '</dl>' +
        '<ul class="feat">' + p.features.map(function (f) { return '<li>' + esc(f) + '</li>'; }).join('') + '</ul>' +
        '<button class="btn btn--brass btn--block js-add-modal" type="button" data-id="' + p.id + '"><span>' + mBtn + '</span></button>' +
        '<p class="cart__note">Ask us on WhatsApp for today\u2019s price and stock. ' + STORE.delivery + '.</p>' +
      '</div>';
    modal.classList.add('on');
    document.body.classList.add('is-locked');
  }
  function closeModal() {
    if (!modal) return;
    modal.classList.remove('on');
    if (!$('#cart').classList.contains('on')) document.body.classList.remove('is-locked');
  }
  if (modal) {
    modal.addEventListener('click', function (e) {
      if (e.target === modal || e.target.closest('.modal__x')) closeModal();
      var add = e.target.closest('.js-add-modal');
      if (add) { Cart.add(add.dataset.id); closeModal(); }
    });
  }

  /* ------------------------------------------------------------------ CART */
  var KEY = 'di_store_cart_v1';
  var Cart = {
    items: [],
    load: function () {
      try { this.items = JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { this.items = []; }
      this.items = this.items.filter(function (i) { return PRODUCTS.some(function (p) { return p.id === i.id; }); });
    },
    save: function () { try { localStorage.setItem(KEY, JSON.stringify(this.items)); } catch (e) {} },
    find: function (id) { return PRODUCTS.filter(function (p) { return p.id === id; })[0]; },
    count: function () { return this.items.reduce(function (s, i) { return s + i.q; }, 0); },
    total: function () {
      var self = this;
      return this.items.reduce(function (s, i) {
        var p = self.find(i.id);
        return s + (p && hasPrice(p) ? p.price * i.q : 0);
      }, 0);
    },
    // how many lines have no published price
    unpriced: function () {
      var self = this;
      return this.items.filter(function (i) { var p = self.find(i.id); return p && !hasPrice(p); }).length;
    },
    add: function (id, qty) {
      var p = this.find(id); if (!p) return;
      var line = this.items.filter(function (i) { return i.id === id; })[0];
      var q = qty || 1;
      if (line) {
        if (typeof p.stock === 'number' && line.q + q > p.stock) {
          toast('Only <b>' + p.stock + '</b> of ' + esc(p.name) + ' in stock'); return;
        }
        line.q += q;
      } else {
        this.items.push({ id: id, q: q });
      }
      this.save(); this.render(true);
      toast('<b>' + esc(p.name) + '</b> added to cart');
    },
    setQty: function (id, q) {
      var p = this.find(id);
      var line = this.items.filter(function (i) { return i.id === id; })[0];
      if (!line || !p) return;
      if (typeof p.stock === 'number' && q > p.stock) { toast('Only <b>' + p.stock + '</b> in stock'); return; }
      if (q < 1) return this.remove(id);
      line.q = q; this.save(); this.render();
    },
    remove: function (id) {
      var row = $('.ci[data-id="' + id + '"]');
      this.items = this.items.filter(function (i) { return i.id !== id; });
      this.save();
      if (row) { row.classList.add('out'); setTimeout(this.render.bind(this), 380); }
      else this.render();
    },
    render: function (pop) {
      var n = this.count(), badge = $('#cartN');
      if (badge) {
        badge.textContent = n;
        badge.classList.toggle('on', n > 0);
        if (pop) { badge.classList.remove('pop'); void badge.offsetWidth; badge.classList.add('pop'); }
      }
      var body = $('#cartBody'), foot = $('#cartFoot'), self = this;
      if (!body) return;
      if (!this.items.length) {
        body.innerHTML = '<div class="cart__empty">' +
          '<svg viewBox="0 0 24 24"><path d="M6 7h12l-1.2 12.2a2 2 0 0 1-2 1.8H9.2a2 2 0 0 1-2-1.8L6 7Z"/><path d="M9 7V5.5a3 3 0 0 1 6 0V7"/></svg>' +
          '<p>Your cart is empty.</p><p style="font-size:13px">Add a bag and we will write your WhatsApp order for you.</p></div>';
        if (foot) foot.hidden = true;
        return;
      }
      if (foot) foot.hidden = false;
      body.innerHTML = this.items.map(function (i) {
        var p = self.find(i.id);
        return '<div class="ci" data-id="' + p.id + '">' +
          '<img src="' + p.img + '" alt="' + esc(p.alt) + '">' +
          '<div><h4>' + esc(p.name) + '</h4><small>' + esc(p.color) + '</small>' +
            '<p class="ci__price' + (hasPrice(p) ? '' : ' ask') + '">' +
              (hasPrice(p) ? money(p.price * i.q) : ASK) + '</p>' +
            '<div class="qty">' +
              '<button type="button" class="js-dec" aria-label="Decrease">\u2212</button>' +
              '<span>' + i.q + '</span>' +
              '<button type="button" class="js-inc" aria-label="Increase">+</button>' +
            '</div>' +
          '</div>' +
          '<button class="ci__rm js-rm" type="button">Remove</button>' +
        '</div>';
      }).join('');
      var sub = $('#cartSub'), tot = $('#cartTotal'), cnt = $('#cartCount');
      var unp = this.unpriced(), sum = this.total();
      var allAsk = unp === this.items.length;
      if (sub) sub.textContent = allAsk ? 'To confirm' : money(sum);
      if (tot) {
        tot.textContent = allAsk ? 'Confirmed on WhatsApp' : money(sum) + (unp ? ' + ' + unp + ' to confirm' : '');
        tot.parentElement.classList.toggle('ask', allAsk);
      }
      if (cnt) cnt.textContent = n + (n === 1 ? ' item' : ' items');
    }
  };
  window.DICart = Cart;

  /* Cart drawer open/close */
  var cartEl = $('#cart'), scrim = $('#scrim');
  function openCart() {
    if (!cartEl) return;
    cartEl.classList.add('on'); scrim.classList.add('on');
    document.body.classList.add('is-locked');
    cartEl.setAttribute('aria-hidden', 'false');
  }
  function closeCart() {
    if (!cartEl) return;
    cartEl.classList.remove('on'); scrim.classList.remove('on');
    if (!modal || !modal.classList.contains('on')) document.body.classList.remove('is-locked');
    cartEl.setAttribute('aria-hidden', 'true');
  }
  $$('.js-cart-open').forEach(function (b) {
    b.addEventListener('click', function (e) { e.preventDefault(); openCart(); });
  });
  $$('.js-cart-close').forEach(function (b) { b.addEventListener('click', closeCart); });
  if (scrim) scrim.addEventListener('click', closeCart);
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    closeCart(); closeModal(); closeLbox();
  });

  if (cartEl) {
    cartEl.addEventListener('click', function (e) {
      var row = e.target.closest('.ci'); if (!row) return;
      var id = row.dataset.id;
      var line = Cart.items.filter(function (i) { return i.id === id; })[0];
      if (!line) return;
      if (e.target.closest('.js-inc')) Cart.setQty(id, line.q + 1);
      if (e.target.closest('.js-dec')) Cart.setQty(id, line.q - 1);
      if (e.target.closest('.js-rm'))  Cart.remove(id);
    });
  }

  /* Fly-to-cart animation */
  function flyToCart(img) {
    if (REDUCED || !img) return;
    var target = $('#cartBtn'); if (!target) return;
    var a = img.getBoundingClientRect(), b = target.getBoundingClientRect();
    var g = img.cloneNode();
    g.className = 'fly';
    g.style.cssText += 'left:' + a.left + 'px;top:' + a.top + 'px;width:' + a.width + 'px;height:' + a.height + 'px;opacity:.95';
    document.body.appendChild(g);
    requestAnimationFrame(function () {
      g.style.width = '40px'; g.style.height = '48px'; g.style.opacity = '0';
      g.style.transform = 'translate(' + (b.left + b.width / 2 - a.left - 20) + 'px,' + (b.top + b.height / 2 - a.top - 24) + 'px)';
    });
    setTimeout(function () { g.remove(); }, 900);
  }

  /* Grid delegation */
  if (grid) {
    grid.addEventListener('click', function (e) {
      var card = e.target.closest('.card'); if (!card) return;
      var p = Cart.find(card.dataset.id); if (!p) return;
      if (e.target.closest('.js-add')) { flyToCart($('img', card)); Cart.add(p.id); }
      else if (e.target.closest('.js-view')) openModal(p);
    });
  }

  /* ------------------------------------------------- WHATSAPP ORDER SENDER */
  function validate() {
    var ok = true;
    ['ordName', 'ordPhone', 'ordAddr'].forEach(function (id) {
      var f = $('#' + id), wrap = f.closest('.fld');
      var bad = !f.value.trim() || (id === 'ordPhone' && f.value.replace(/\D/g, '').length < 7);
      wrap.classList.toggle('bad', bad);
      if (bad) ok = false;
    });
    return ok;
  }

  function buildMessage() {
    var L = [];
    L.push('*NEW ORDER \u2014 ' + STORE.name + '*');
    L.push('');
    Cart.items.forEach(function (i, n) {
      var p = Cart.find(i.id);
      L.push((n + 1) + '. *' + p.name + '*');
      L.push('   ' + p.color + ' \u00b7 ' + p.cat);
      if (hasPrice(p)) {
        L.push('   Qty ' + i.q + ' \u00d7 ' + money(p.price) + ' = ' + money(p.price * i.q));
      } else {
        L.push('   Qty ' + i.q + ' \u2014 please confirm the price');
      }
    });
    L.push('');
    L.push('------------------------------');
    var unp = Cart.unpriced();
    if (unp === Cart.items.length) {
      L.push('*Please confirm the total.*');
    } else {
      L.push('*SUBTOTAL: ' + money(Cart.total()) + '*' + (unp ? '  (+ ' + unp + ' item(s) to confirm)' : ''));
    }
    L.push('(' + Cart.count() + ' item' + (Cart.count() === 1 ? '' : 's') + ')');
    L.push('------------------------------');
    L.push('');
    L.push('*Name:* ' + $('#ordName').value.trim());
    L.push('*Phone:* ' + $('#ordPhone').value.trim());
    L.push('*Delivery area:* ' + $('#ordArea').value);
    L.push('*Address:* ' + $('#ordAddr').value.trim());
    var note = $('#ordNote').value.trim();
    if (note) L.push('*Note:* ' + note);
    L.push('');
    L.push('Sent from the ' + STORE.name + ' website.');
    return L.join('\n');
  }

  var sendBtn = $('#sendWa');
  if (sendBtn) {
    sendBtn.addEventListener('click', function () {
      if (!Cart.items.length) { toast('Your cart is empty'); return; }
      if (!validate()) { toast('Please fill in your name, phone and address'); return; }
      var url = 'https://wa.me/' + STORE.whatsapp + '?text=' + encodeURIComponent(buildMessage());
      window.open(url, '_blank', 'noopener');
      toast('Opening WhatsApp \u2014 press <b>send</b> to confirm', 4200);
      $$('.cart-steps i').forEach(function (i) { i.classList.add('on'); });
    });
  }
  $$('#ordName,#ordPhone,#ordAddr').forEach(function (f) {
    f.addEventListener('input', function () { f.closest('.fld').classList.remove('bad'); });
  });

  /* -------------------------------------------------------------- LOOKBOOK */
  var lbox = $('#lbox'), lbIdx = 0;
  function openLbox(i) {
    lbIdx = (i + LOOKBOOK.length) % LOOKBOOK.length;
    $('#lboxImg').src = LOOKBOOK[lbIdx].img;
    $('#lboxCap').textContent = LOOKBOOK[lbIdx].cap;
    lbox.classList.add('on');
    document.body.classList.add('is-locked');
  }
  function closeLbox() {
    if (!lbox || !lbox.classList.contains('on')) return;
    lbox.classList.remove('on');
    if (!cartEl.classList.contains('on') && !modal.classList.contains('on')) document.body.classList.remove('is-locked');
  }
  var lookWrap = $('#look');
  if (lookWrap) {
    lookWrap.innerHTML = LOOKBOOK.map(function (l, i) {
      return '<figure data-i="' + i + '" data-rv="zoom" data-delay="' + ((i % 3) * 0.08) + '">' +
        '<img src="' + l.img + '" alt="' + esc(l.cap) + '" loading="lazy" decoding="async">' +
        '<figcaption>' + esc(l.cap) + '</figcaption></figure>';
    }).join('');
    lookWrap.addEventListener('click', function (e) {
      var f = e.target.closest('figure'); if (f) openLbox(+f.dataset.i);
    });
  }
  if (lbox) {
    lbox.addEventListener('click', function (e) {
      if (e.target.closest('.lbox__next')) return openLbox(lbIdx + 1);
      if (e.target.closest('.lbox__prev')) return openLbox(lbIdx - 1);
      if (e.target === lbox || e.target.closest('.lbox__x')) closeLbox();
    });
    document.addEventListener('keydown', function (e) {
      if (!lbox.classList.contains('on')) return;
      if (e.key === 'ArrowRight') openLbox(lbIdx + 1);
      if (e.key === 'ArrowLeft') openLbox(lbIdx - 1);
    });
  }

  /* --------------------------------------------------------------- REVIEWS */
  (function reviews() {
    var track = $('#revTrack'), nav = $('#revNav');
    if (!track) return;
    track.innerHTML = REVIEWS.map(function (r) {
      return '<blockquote class="rev">' +
        '<div class="stars">' + '\u2605'.repeat(r.stars) + '</div>' +
        '<p>\u201c' + esc(r.text) + '\u201d</p>' +
        '<footer class="rev__who">' + esc(r.name) + '<span>' + esc(r.from) + '</span></footer>' +
      '</blockquote>';
    }).join('');
    nav.innerHTML = REVIEWS.map(function (_, i) {
      return '<button type="button" class="' + (i ? '' : 'on') + '" aria-label="Review ' + (i + 1) + '"></button>';
    }).join('');
    var i = 0, auto;
    function go(n) {
      i = (n + REVIEWS.length) % REVIEWS.length;
      track.style.transform = 'translateX(' + (-i * 100) + '%)';
      $$('button', nav).forEach(function (b, k) { b.classList.toggle('on', k === i); });
      clearInterval(auto);
      if (!REDUCED) auto = setInterval(function () { go(i + 1); }, 6500);
    }
    nav.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (b) go($$('button', nav).indexOf(b));
    });
    go(0);
  }());

  /* ------------------------------------------------------------------- FAQ */
  (function faq() {
    var box = $('#faqList'); if (!box) return;
    box.innerHTML = FAQS.map(function (f, i) {
      return '<div class="ac" data-rv="up" data-delay="' + (i * 0.04) + '">' +
        '<button class="ac__q" type="button" aria-expanded="false"><span>' + esc(f.q) + '</span><i>+</i></button>' +
        '<div class="ac__a"><p>' + f.a + '</p></div>' +
      '</div>';
    }).join('');
    box.addEventListener('click', function (e) {
      var q = e.target.closest('.ac__q'); if (!q) return;
      var ac = q.parentElement, a = $('.ac__a', ac), open = ac.classList.contains('open');
      $$('.ac.open', box).forEach(function (o) {
        o.classList.remove('open');
        $('.ac__a', o).style.maxHeight = '';
        $('.ac__q', o).setAttribute('aria-expanded', 'false');
      });
      if (!open) {
        ac.classList.add('open');
        a.style.maxHeight = a.scrollHeight + 'px';
        q.setAttribute('aria-expanded', 'true');
      }
    });
  }());

  /* ---------------------------------------------------------- ANNOUNCEMENT */
  (function annc() {
    var el = $('#annc');
    if (!el || !STORE.offer || !STORE.offer.show) return;
    var hidden = false;
    try { hidden = localStorage.getItem('di_annc_hidden') === '1'; } catch (e) {}
    if (hidden) return;
    el.innerHTML = '<span>' + STORE.offer.text + '</span>' +
      '<a class="annc-sub" href="#shop">' + esc(STORE.offer.cta) + '</a>' +
      '<button class="annc__x" type="button" aria-label="Dismiss offer">\u00d7</button>';
    el.hidden = false;
    document.body.classList.add('has-annc');
    $('.annc__x', el).addEventListener('click', function () {
      el.remove();
      document.body.classList.remove('has-annc');
      try { localStorage.setItem('di_annc_hidden', '1'); } catch (e) {}
    });
  }());

  /* ------------------------------------------------------------------ BOOT */
  renderFilters();
  renderShop();
  Cart.load();
  Cart.render();

  // Re-observe newly rendered reveal targets
  if ('IntersectionObserver' in window) {
    var io2 = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        var el = e.target;
        setTimeout(function () { el.classList.add('in'); }, parseFloat(el.dataset.delay || 0) * 1000);
        io2.unobserve(el);
      });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.1 });
    $$('[data-rv]:not(.in)').forEach(function (e) { io2.observe(e); });
  } else {
    $$('[data-rv]').forEach(function (e) { e.classList.add('in'); });
  }

  // Fill WhatsApp/contact links from STORE
  $$('[data-wa-link]').forEach(function (a) {
    a.href = 'https://wa.me/' + STORE.whatsapp + '?text=' +
      encodeURIComponent('Hello ' + STORE.name + '! I saw your website and I would like to ask about a bag.');
  });
  $$('[data-store="phone"]').forEach(function (e) { e.textContent = STORE.phone; });
  $$('[data-store="whatsapp"]').forEach(function (e) { e.textContent = STORE.whatsappDisplay; });
  $$('[data-store="address"]').forEach(function (e) { e.textContent = STORE.address; });
  $$('[data-year]').forEach(function (e) { e.textContent = new Date().getFullYear(); });
}());
