/* Case study pages: image gallery and side-menu highlighting.
   Without JavaScript the images still open as plain links and the menu still jumps to each section. */
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- side menu: built from the page's own headings ----------
     Every <h2> becomes a link, and so does any <h3 data-toc>. Add or rename a section and the menu follows. */
  (function () {
    var layout = document.querySelector('.case-layout'), content = document.querySelector('.case-content');
    if (!layout || !content) return;
    var heads = [].slice.call(content.querySelectorAll('h2, h3[data-toc]'));
    var h2s = heads.filter(function (h) { return h.tagName === 'H2'; });
    heads.forEach(function (h) {                       // give every heading a link target
      if (h.id) return;
      var base = h.textContent.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'section', id = base, n = 2;
      while (document.getElementById(id)) id = base + '-' + n++;
      h.id = id;
    });
    if (h2s.length < 3) return;                        // short pages do not need a menu
    var nav = document.createElement('nav');
    nav.className = 'case-toc'; nav.setAttribute('aria-label', 'On this page');
    var html = '<p class="toc-title">On this page</p><ul>', open = false;
    heads.forEach(function (h, k) {
      var sub = h.tagName === 'H3', label = h.textContent.replace(/\s+/g, ' ').trim();
      var a = '<a href="#' + h.id + '">' + label.replace(/&/g, '&amp;').replace(/</g, '&lt;') + '</a>';
      if (sub) { html += (open ? '' : '<ul>') + '<li>' + a + '</li>'; open = true; }
      else { if (open) { html += '</ul></li>'; open = false; } else if (k) { html += '</li>'; } html += '<li>' + a; }
    });
    html += (open ? '</ul>' : '') + '</li></ul>';
    nav.innerHTML = html;
    layout.insertBefore(nav, layout.firstChild);
    layout.classList.add('has-toc');
  })();

  /* ---------- side menu: highlight the section being read ---------- */
  var tocLinks = [].slice.call(document.querySelectorAll('.case-toc a'));
  if (tocLinks.length) {
    var targets = tocLinks.map(function (a) { return document.getElementById(a.getAttribute('href').slice(1)); });
    var ticking = false;
    var update = function () {
      ticking = false;
      var current = -1;
      targets.forEach(function (t, i) { if (t && t.getBoundingClientRect().top <= 140) current = i; });
      tocLinks.forEach(function (a, i) { if (i === current) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
    };
    window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    update();
  }

  /* ---------- gallery ---------- */
  var root = document.querySelector('.case-content');
  if (!root || typeof HTMLDialogElement === 'undefined') return;
  var heroImg = document.querySelector('.case-hero-img');

  function textOf(el) { return el ? el.textContent.replace(/\s+/g, ' ').trim() : ''; }
  function lastBefore(container, selector, node) {
    var found = null;
    [].forEach.call(container.querySelectorAll(selector), function (h) {
      if (h.compareDocumentPosition(node) & Node.DOCUMENT_POSITION_FOLLOWING) found = h;
    });
    return found;
  }
  function describe(img) {
    if (img === heroImg) return { title: textOf(document.querySelector('.case-hero h1')), sub: 'Cover' };
    var parts = [], series = img.closest('.series'), sec = img.closest('section');
    if (series) {
      parts.push(textOf(series.querySelector('h3')));
      var h4 = lastBefore(series, 'h4', img); if (h4) parts.push(textOf(h4));
    } else if (sec) {
      parts.push(textOf(sec.querySelector('h2')));
      var h3 = lastBefore(sec, 'h3', img); if (h3) parts.push(textOf(h3));
      var h4s = lastBefore(sec, 'h4', img);                 // a smaller heading under the h3 counts too
      if (h4s && (!h3 || (h3.compareDocumentPosition(h4s) & Node.DOCUMENT_POSITION_FOLLOWING))) parts.push(textOf(h4s));
    }
    var fig = img.closest('figure'), cap = fig && fig.querySelector('figcaption');
    var sub = cap ? textOf(cap) : '';
    if (!sub && img.alt && img.alt.length <= 130) sub = img.alt;   // short descriptions double as a subtitle
    return { title: parts.filter(Boolean).join(' \u00b7 '), sub: sub };
  }

  var nodes = (heroImg ? [heroImg] : []).concat([].slice.call(root.querySelectorAll('img')))
    .filter(function (i) { return i.getAttribute('data-gallery') !== 'off'; });
  var items = nodes.map(function (img) {
    var link = img.closest('a.zoom'), panel = img.closest('.panel'), bg = '';
    if (panel) { bg = getComputedStyle(panel).backgroundColor; if (bg === 'rgba(0, 0, 0, 0)' || bg === 'transparent') bg = ''; }
    var d = describe(img);
    return { img: img, link: link, src: link ? link.href : (img.currentSrc || img.src), thumb: img.currentSrc || img.src,
             alt: img.alt, title: d.title, sub: d.sub, bg: bg };
  });
  if (items.length < 2) return;

  var dlg = document.createElement('dialog');
  dlg.className = 'gallery-dialog';
  dlg.setAttribute('aria-label', 'Project gallery');
  dlg.innerHTML =
    '<div class="gal">' +
      '<div class="gal-top"><div><p class="gal-title"></p><p class="gal-sub"></p></div>' +
        '<button type="button" class="gal-btn" data-act="close">Close</button></div>' +
      '<div class="gal-frame"><img alt=""></div>' +
      '<div class="gal-bar"><button type="button" class="gal-btn" data-act="prev">&larr; Previous</button>' +
        '<p class="gal-count" aria-live="polite"></p>' +
        '<button type="button" class="gal-btn" data-act="next">Next &rarr;</button></div>' +
      '<div class="gal-thumbs"></div>' +
    '</div>';
  document.body.appendChild(dlg);

  var frame = dlg.querySelector('.gal-frame'), big = frame.querySelector('img');
  var titleEl = dlg.querySelector('.gal-title'), subEl = dlg.querySelector('.gal-sub'), countEl = dlg.querySelector('.gal-count');
  var strip = dlg.querySelector('.gal-thumbs'), thumbs = [], idx = 0;

  items.forEach(function (it, i) {
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'gal-thumb';
    if (i && items[i - 1].title !== it.title) b.className += ' gal-gap';
    b.setAttribute('aria-label', (i + 1) + ': ' + it.title + (it.sub ? ', ' + it.sub : ''));
    var t = document.createElement('img'); t.alt = ''; t.loading = 'lazy'; t.decoding = 'async'; t.src = it.thumb;
    if (it.bg) b.style.background = it.bg;
    b.appendChild(t); b.addEventListener('click', function () { show(i); });
    strip.appendChild(b); thumbs.push(b);
  });

  function show(i) {
    idx = (i + items.length) % items.length;
    var it = items[idx];
    big.src = it.src; big.alt = it.alt;
    frame.style.background = it.bg || 'transparent';
    frame.style.setProperty('--gal-pad', it.bg ? '24px' : '0px');
    titleEl.textContent = it.title; subEl.textContent = it.sub;
    countEl.textContent = (idx + 1) + ' of ' + items.length;
    thumbs.forEach(function (b, k) { if (k === idx) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); });
    thumbs[idx].scrollIntoView({ inline: 'center', block: 'nearest', behavior: reduce ? 'auto' : 'smooth' });
    [idx + 1, idx - 1].forEach(function (k) { var n = items[(k + items.length) % items.length]; (new Image()).src = n.src; });
  }
  function open(i) { show(i); dlg.showModal(); dlg.querySelector('[data-act="close"]').focus(); }

  dlg.addEventListener('click', function (e) {
    var act = e.target.getAttribute && e.target.getAttribute('data-act');
    if (act === 'prev') show(idx - 1);
    else if (act === 'next') show(idx + 1);
    else if (act === 'close' || e.target === dlg || e.target.classList.contains('gal')) dlg.close();
  });
  dlg.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') { show(idx - 1); e.preventDefault(); }
    else if (e.key === 'ArrowRight') { show(idx + 1); e.preventDefault(); }
    else if (e.key === 'Home') { show(0); e.preventDefault(); }
    else if (e.key === 'End') { show(items.length - 1); e.preventDefault(); }
  });

  items.forEach(function (it, i) {
    if (it.link) { it.link.addEventListener('click', function (e) { e.preventDefault(); open(i); }); }
    else if (!it.img.closest('a')) {
      it.img.setAttribute('data-zoom', '');                       // CSS shows a zoom cursor
      it.img.addEventListener('click', function () { open(i); });
    }
  });
  var actions = document.querySelector('.case-actions');
  if (actions) {
    actions.hidden = false;
    actions.querySelector('[data-gallery-open]').addEventListener('click', function () { open(0); });
  }
})();
