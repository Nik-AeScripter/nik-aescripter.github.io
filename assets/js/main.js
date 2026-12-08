(function () {
  'use strict';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ---------- timecode (25 fps from page load) ---------- */
  var tcEl = $('#timecode'), hero = $('#hero');
  if (tcEl && !reduce) {
    var FPS = 25, t0 = performance.now(), elapsed = 0, last = t0, visible = true, raf = 0;
    var pad = function (n) { return (n < 10 ? '0' : '') + n; };
    var tick = function (now) {
      elapsed += now - last; last = now;
      var f = Math.floor(elapsed / 1000 * FPS);
      tcEl.textContent = pad(Math.floor(f / (FPS * 3600)) % 100) + ':' + pad(Math.floor(f / (FPS * 60)) % 60) + ':' + pad(Math.floor(f / FPS) % 60) + ':' + pad(f % FPS);
      raf = visible ? requestAnimationFrame(tick) : 0;
    };
    raf = requestAnimationFrame(tick);
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (e) {
        visible = e[0].isIntersecting;
        if (visible && !raf) { last = performance.now(); raf = requestAnimationFrame(tick); }
      }).observe(hero);
    }
  } else if (tcEl) { tcEl.textContent = '00:00:00:00'; }

  /* ---------- reveal on first view ---------- */
  $$('.about-r').forEach(function (el, i) { el.style.setProperty('--i', i); });
  if ('IntersectionObserver' in window) {
    var ro = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); ro.unobserve(e.target); } });
    }, { threshold: 0.12 });
    $$('.reveal').forEach(function (el) { ro.observe(el); });
    var ao = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); ao.unobserve(e.target); } });
    }, { threshold: 0.3 });
    var about = $('.about'); if (about) ao.observe(about);
  } else {
    $$('.reveal,.about').forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- nav highlight ---------- */
  var links = $$('.nav-links a');
  var secs = links.map(function (a) { return $(a.getAttribute('href')); }).filter(Boolean);
  function onScroll() {
    var y = window.scrollY + 120, cur = null;
    secs.forEach(function (s) { if (s.offsetTop <= y) cur = s.id; });
    if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) cur = 'contact';
    links.forEach(function (a) { a.classList.toggle('active', a.getAttribute('href') === '#' + cur); });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  onScroll();

  /* ---------- video tiles ---------- */
  var playing = null; // { node: placeholder div, orig: original element }
  function embedUrl(type, id) {
    if (type === 'youtube') return 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&rel=0&modestbranding=1&playsinline=1';
    if (type === 'drive') return 'https://drive.google.com/file/d/' + id + '/preview';
    if (type === 'vimeo') return 'https://player.vimeo.com/video/' + id + '?autoplay=1';
    return '';
  }
  function restore() {
    if (playing) { playing.node.replaceWith(playing.orig); playing = null; }
  }
  document.addEventListener('click', function (e) {
    var tile = e.target.closest && e.target.closest('button.tile[data-type]');
    if (!tile) return;
    var type = tile.getAttribute('data-type'), id = tile.getAttribute('data-id'), src = embedUrl(type, id);
    if (!src) return;
    restore();
    var title = (tile.getAttribute('aria-label') || '').replace(/^Play:\s*/, '');
    var box = document.createElement('div');
    box.className = 'tile is-playing';
    box.setAttribute('data-aspect', tile.getAttribute('data-aspect') || '16x9');
    var f = document.createElement('iframe');
    f.src = src; f.title = title; f.setAttribute('allow', 'autoplay; encrypted-media; picture-in-picture; fullscreen');
    f.setAttribute('allowfullscreen', ''); f.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
    box.appendChild(f);
    tile.replaceWith(box);
    playing = { node: box, orig: tile };
  });

  /* ---------- copy email ---------- */
  $$('.copy').forEach(function (b) {
    b.addEventListener('click', function () {
      var txt = b.getAttribute('data-copy'), done = function () {
        b.textContent = 'Copied';
        setTimeout(function () { b.textContent = 'Copy'; }, 1500);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(done, done);
      else { var ta = document.createElement('textarea'); ta.value = txt; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); } catch (x) {} ta.remove(); done(); }
    });
  });

  /* ---------- lottie (lazy) ---------- */
  var strip = $('#lottie-strip');
  if (strip && 'IntersectionObserver' in window) {
    var lo = new IntersectionObserver(function (es) {
      if (!es.some(function (e) { return e.isIntersecting; })) return;
      lo.disconnect();
      initLottie();
    }, { rootMargin: '400px 0px' });
    lo.observe(strip.closest('.block') || strip.parentNode);
  }
  function initLottie() {
    var cards = $$('.lottie-card', strip);
    // check files first so a missing set loads nothing and logs no errors
    Promise.all(cards.map(function (c) {
      return fetch(c.getAttribute('data-lottie')).then(function (r) {
        if (!r.ok) throw 0;
        return r.json();
      }).then(function (data) { return { card: c, data: data }; }, function () { c.remove(); return null; });
    })).then(function (res) {
      res = res.filter(Boolean);
      if (!res.length) return;
      var s = document.createElement('script');
      s.src = 'https://cdnjs.cloudflare.com/ajax/libs/lottie-web/5.12.2/lottie.min.js';
      s.onload = function () {
        res.forEach(function (r) {
          var a = window.lottie.loadAnimation({ container: r.card, renderer: 'svg', loop: true, autoplay: !reduce, animationData: r.data });
          if ('IntersectionObserver' in window) {
            new IntersectionObserver(function (e) {
              if (reduce) return;
              e[0].isIntersecting ? a.play() : a.pause();
            }).observe(r.card);
          }
        });
        strip.hidden = false;
      };
      document.head.appendChild(s);
    });
  }
})();
