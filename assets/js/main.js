/* Fangning Bai — portfolio interactions
   Kept deliberately small: scroll reveal, header state, index preview, lightbox. */

(function () {
  'use strict';

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- header ---------- */
  var head = document.querySelector('.site-head');
  var onScroll = function () {
    if (!head) return;
    head.classList.toggle('is-scrolled', window.scrollY > 24);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- reveal on enter ---------- */
  var items = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window) || reduce) {
    items.forEach(function (el) { el.classList.add('in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        var el = e.target;
        var siblings = Array.prototype.slice.call(
          el.parentNode.querySelectorAll(':scope > .reveal')
        );
        var i = siblings.indexOf(el);
        var delay = i > 0 ? Math.min(i, 4) * 70 : 0;
        el.style.transitionDelay = delay + 'ms';
        el.classList.add('in');
        io.unobserve(el);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
    items.forEach(function (el) { io.observe(el); });
  }

  /* ---------- index hover preview ---------- */
  var preview = document.getElementById('preview');
  var previewImg = document.getElementById('preview-img');
  var rows = document.getElementById('rows');
  var fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  if (preview && rows && fine) {
    var px = 0, py = 0, tx = 0, ty = 0, raf = null, active = false;

    var loop = function () {
      px += (tx - px) * 0.16;
      py += (ty - py) * 0.16;
      preview.style.left = px + 'px';
      preview.style.top = py + 'px';
      if (active || Math.abs(tx - px) > 0.5 || Math.abs(ty - py) > 0.5) {
        raf = requestAnimationFrame(loop);
      } else {
        raf = null;
      }
    };

    rows.addEventListener('pointerenter', function () { active = true; });
    rows.addEventListener('pointerleave', function () {
      active = false;
      preview.classList.remove('on');
      if (!raf) raf = requestAnimationFrame(loop);
    });

    rows.addEventListener('pointermove', function (e) {
      tx = e.clientX + 150;
      ty = e.clientY;
      preview.style.left = tx + 'px';
      preview.style.top = ty + 'px';
      if (!raf) {
        px = tx; py = ty;
        raf = requestAnimationFrame(loop);
      }
    });

    rows.querySelectorAll('a[data-preview]').forEach(function (a) {
      a.addEventListener('pointerenter', function () {
        var src = a.getAttribute('data-preview');
        if (previewImg.getAttribute('src') !== src) previewImg.src = src;
        preview.classList.add('on');
      });
      a.addEventListener('pointerleave', function () {
        preview.classList.remove('on');
      });
    });
  }

  /* ---------- film blocks (click to load YouTube) ---------- */
  document.querySelectorAll('.film-frame[data-video]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var id = btn.getAttribute('data-video');
      if (!id) return;
      var frame = document.createElement('iframe');
      frame.src = 'https://www.youtube-nocookie.com/embed/' + id +
                  '?autoplay=1&rel=0&modestbranding=1&playsinline=1';
      frame.title = btn.getAttribute('aria-label') || 'Video';
      frame.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
      frame.setAttribute('allowfullscreen', '');
      btn.innerHTML = '';
      btn.appendChild(frame);
      btn.classList.add('is-playing');
      btn.style.cursor = 'default';
    }, { once: true });
  });

  /* ---------- lightbox ---------- */
  var lb = document.getElementById('lightbox');
  var lbImg = document.getElementById('lb-img');
  var lbClose = document.getElementById('lb-close');
  var lastFocus = null;

  var openLb = function (img) {
    if (!lb || !lbImg) return;
    lastFocus = document.activeElement;
    lbImg.src = img.currentSrc || img.src;
    lbImg.alt = img.alt || '';
    lb.classList.add('on');
    lb.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    if (lbClose) lbClose.focus();
  };

  var closeLb = function () {
    if (!lb) return;
    lb.classList.remove('on');
    lb.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  };

  document.querySelectorAll('.fig img, .gallery img, .pair img, .trio img, .cast img, .stage-row img, .inline-fig img, .pair-two img')
    .forEach(function (img) {
      img.style.cursor = 'zoom-in';
      img.addEventListener('click', function () { openLb(img); });
    });

  if (lbClose) lbClose.addEventListener('click', closeLb);
  if (lb) lb.addEventListener('click', function (e) { if (e.target === lb) closeLb(); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && lb && lb.classList.contains('on')) closeLb();
  });
})();
