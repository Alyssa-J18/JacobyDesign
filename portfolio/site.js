/* Builds the parts of every page that come from site-data.js:
   dropdown menus, home-page tiles, footer buttons, and the "Next:" button.
   You should not need to edit this file. Edit site-data.js instead. */
(function () {
  'use strict';
  var S = window.SITE;
  var root = document.body.getAttribute('data-root') || '';       // '' on the home page, '../' inside /projects
  var here = decodeURIComponent(location.pathname.split('/').pop() || '').replace(/\.html?$/i, '');

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text) e.textContent = text;
    return e;
  }
  function problem(msg) {
    if (window.console) console.error('[site-data.js] ' + msg);
    var t = document.getElementById('tiles');
    if (t) { var li = el('li', '', 'The project list could not load. Open site-data.js and check for a missing comma or quote mark (press F12 for details).'); t.appendChild(li); }
  }
  function fixHref(h) { return /^(https?:|mailto:|tel:|#)/i.test(h) ? h : root + h; }
  function pageUrl(p) { return root + 'projects/' + p.page + '.html'; }

  if (!S || !S.projects) { problem('site-data.js did not load, or it has a typo near the top of the file.'); return; }

  var projects = S.projects.filter(function (p) {
    if (!p || !p.page || !p.title) { problem('A project is missing its "page" or "title". Check site-data.js.'); return false; }
    return p.show !== false;
  });

  /* ----- dropdown menus ----- */
  var nav = document.querySelector('nav[aria-label="Main"]');
  if (nav && S.menus) {
    S.menus.forEach(function (m) {
      var items = projects.filter(function (p) { return (p.menus || []).indexOf(m.id) !== -1; });
      if (!items.length) return;
      var wrap = el('div', 'has-menu');
      var btn = el('button', 'menu-btn', m.label);
      btn.type = 'button';
      btn.setAttribute('aria-expanded', 'false');
      btn.setAttribute('aria-controls', 'menu-' + m.id);
      var menu = el('div', 'menu'); menu.id = 'menu-' + m.id;
      var ul = el('ul');
      items.forEach(function (p) {
        var li = el('li'), a = el('a', '', p.menuName || p.title);
        a.href = pageUrl(p);
        if (p.page === here) a.setAttribute('aria-current', 'page');
        li.appendChild(a); ul.appendChild(li);
      });
      menu.appendChild(ul); wrap.appendChild(btn); wrap.appendChild(menu); nav.appendChild(wrap);
    });
  }

  /* ----- "Contact Me" button: scrolls to the footer ----- */
  if (nav && S.contactLabel !== '' && document.getElementById('contact')) {
    var c = el('a', 'pill pill-yellow', S.contactLabel || 'Contact Me');
    c.href = '#contact';
    nav.appendChild(c);
  }

  /* ----- home-page tiles ----- */
  var tiles = document.getElementById('tiles');
  if (tiles) {
    projects.forEach(function (p) {
      var li = el('li'), a = el('a', 'tile');
      a.href = pageUrl(p);
      a.setAttribute('aria-label', p.title + (p.type ? ', ' + p.type : ''));
      var img = el('img'); img.src = root + p.image; img.width = 1200; img.height = 1200; img.alt = p.imageAlt || '';
      var cap = el('span', 'tile-caption');
      cap.appendChild(el('span', '', p.title));
      cap.appendChild(el('span', '', p.type || ''));
      a.appendChild(img); a.appendChild(cap); li.appendChild(a); tiles.appendChild(li);
    });
  }

  /* ----- footer buttons ----- */
  var fl = document.querySelector('.footer-links');
  if (fl && S.links) {
    S.links.forEach(function (l) {
      var li = el('li'), a = el('a', 'pill pill-yellow', l.label);
      a.href = fixHref(l.href);
      var newTab = (l.newTab !== undefined) ? l.newTab : (/^https?:/i.test(l.href) || /\.pdf$/i.test(l.href));
      if (newTab) { a.target = '_blank'; a.rel = 'noopener'; }
      li.appendChild(a); fl.appendChild(li);
    });
  }

  /* ----- buttons elsewhere that borrow a link from the list above (the home-page hero buttons) ----- */
  [].forEach.call(document.querySelectorAll('[data-link]'), function (a) {
    var m = (S.links || []).filter(function (l) { return l.label === a.getAttribute('data-link'); })[0];
    if (m) a.href = fixHref(m.href);
  });

  /* ----- "Next:" button at the bottom of a project page ----- */
  var next = document.querySelector('[data-next]');
  if (next && projects.length) {
    var i = -1;
    projects.forEach(function (p, k) { if (p.page === here) i = k; });
    var n = projects[(i + 1) % projects.length];
    if (n.page !== here) {
      next.href = pageUrl(n);
      next.textContent = 'Next: ' + (n.menuName || n.title);
      next.hidden = false;
    }
  }
})();
