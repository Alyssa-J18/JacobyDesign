/* Header dropdowns: hover on desktop, tap/click or Enter on touch and keyboard. Esc or clicking elsewhere closes. */
    (function () {
      document.documentElement.classList.add('js');
      var menus = Array.prototype.slice.call(document.querySelectorAll('.has-menu'));
      var canHover = window.matchMedia('(hover: hover)').matches;

      function setOpen(m, open) {
        m.classList.toggle('open', open);
        m.querySelector('.menu-btn').setAttribute('aria-expanded', open ? 'true' : 'false');
      }
      function closeAll(except) { menus.forEach(function (m) { if (m !== except) setOpen(m, false); }); }

      menus.forEach(function (m) {
        var btn = m.querySelector('.menu-btn');
        btn.addEventListener('click', function () {
          var willOpen = !m.classList.contains('open');
          closeAll(m);
          setOpen(m, willOpen);
        });
        m.addEventListener('focusout', function (e) {
          if (!m.contains(e.relatedTarget)) setOpen(m, false);
        });
        if (canHover) m.addEventListener('mouseleave', function () { setOpen(m, false); });
      });

      document.addEventListener('click', function (e) {
        if (!e.target.closest('.has-menu')) closeAll();
      });
      document.addEventListener('keydown', function (e) {
        if (e.key !== 'Escape') return;
        var openMenu = document.querySelector('.has-menu.open');
        if (openMenu) { setOpen(openMenu, false); openMenu.querySelector('.menu-btn').focus(); }
      });

      /* Once a squiggle has finished drawing in, drop its mask so it can just drift. */
      document.querySelectorAll('.squiggle').forEach(function (img) {
        img.addEventListener('animationend', function (e) {
          if (e.animationName === 'squiggle-reveal') img.classList.add('is-drawn');
        });
      });
    })();

/* Squiggles lower on a page (data-reveal-on-view) wait until they scroll into view before drawing in. */
(function () {
  var late = document.querySelectorAll('.squiggle[data-reveal-on-view]');
  if (!late.length || !('IntersectionObserver' in window)) return;
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) { en.target.classList.remove('is-waiting'); io.unobserve(en.target); }
    });
  }, { threshold: 0.15 });
  late.forEach(function (img) { img.classList.add('is-waiting'); io.observe(img); });
})();
