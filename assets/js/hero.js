/* ==========================================================================
   DI BAG HOUSE — hero.js
   Builds the hero slides, dots and thumbnails from SLIDES (data.js).
   Each slide = a blurred backdrop + a sharp framed photo beside the text.
   Runs before app.js, which drives the slider.
   ========================================================================== */
(function () {
  'use strict';
  if (typeof SLIDES === 'undefined') return;

  var esc = function (s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };

  // Break the headline into lines of at most 2 words for the mask-up reveal.
  function lines(title) {
    var w = title.split(/\s+/), out = [], i;
    for (i = 0; i < w.length; i += 2) out.push(w.slice(i, i + 2).join(' '));
    return out;
  }

  var slidesEl = document.getElementById('heroSlides');
  var dotsEl   = document.getElementById('heroDots');
  var thumbsEl = document.getElementById('heroThumbs');
  if (!slidesEl) return;

  slidesEl.innerHTML = SLIDES.map(function (s, i) {
    var eager = i === 0;
    return '' +
    '<article class="slide" role="tabpanel" aria-hidden="' + (i ? 'true' : 'false') + '">' +
      '<div class="slide__img" aria-hidden="true">' +
        '<img src="' + s.img + '" alt="" ' + (eager ? 'fetchpriority="high"' : 'loading="lazy"') + ' decoding="async">' +
      '</div>' +
      '<div class="hero__body">' +
        '<div class="wrap">' +
          '<div class="hero__grid">' +
            '<div class="hero__txt">' +
              '<p class="kicker">' + esc(s.kicker) + '</p>' +
              '<h1>' + lines(s.title).map(function (l) {
                  return '<span class="ln"><span>' + esc(l) + '</span></span>';
                }).join('') + '</h1>' +
              '<p class="slide__lede">' + esc(s.text) + '</p>' +
              '<div class="slide__cta">' +
                '<a class="btn btn--light" href="' + s.cta.href + '"><span>' + esc(s.cta.label) + '</span></a>' +
                '<button class="btn btn--ghost js-cart-open" type="button"><span>View cart</span></button>' +
              '</div>' +
            '</div>' +
            '<figure class="hero__shot">' +
              '<img src="' + s.img + '" alt="' + esc(s.title) + '" ' +
                (eager ? 'fetchpriority="high"' : 'loading="lazy"') + ' decoding="async">' +
              '<figcaption>' + esc(s.kicker) + '</figcaption>' +
            '</figure>' +
          '</div>' +
        '</div>' +
      '</div>' +
    '</article>';
  }).join('');

  // Remove the static placeholder body that sat in the HTML.
  var ph = document.getElementById('heroTxt');
  if (ph && ph.parentElement && ph.parentElement.parentElement) {
    ph.parentElement.parentElement.remove();
  }

  if (dotsEl) {
    dotsEl.innerHTML = SLIDES.map(function (s, i) {
      return '<button type="button" role="tab" aria-selected="' + (i ? 'false' : 'true') +
             '" aria-label="' + esc(s.title) + '"><i></i></button>';
    }).join('');
  }
  if (thumbsEl) {
    thumbsEl.innerHTML = SLIDES.map(function (s, i) {
      return '<button type="button" aria-label="Go to slide ' + (i + 1) + '">' +
             '<img src="' + s.img + '" alt="" loading="lazy"></button>';
    }).join('');
  }
}());
