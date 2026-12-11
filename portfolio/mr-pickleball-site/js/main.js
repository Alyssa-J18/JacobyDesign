/* ==========================================================
   Mr. Pickleball: behaviour
   1 Settings & data · 2 Helpers · 3 Header/footer reveal · 4 Face spin
   5 Layers (menu/modals) · 6 Products · 7 Cart · 8 Checkout · 9 Gallery
   ========================================================== */
(() => {
  'use strict';

  /* ---------- 1. SETTINGS & DATA ---------- */

  // Face images for the hero ball. Add or remove files here.
  // Any file that doesn't exist yet is skipped automatically.
  const FACES = [
    'assets/faces/face-1.png',
    'assets/faces/face-2.png',
    'assets/faces/face-3.png',
    'assets/faces/face-4.png'
  ];
  // (spin speed is --spin-time on .face-spin in css/styles.css)

  const REQUIRE_FIELDS = true;   // set to false to let checkout go through with empty fields
  const GALLERY_INTERVAL_MS = 3500;

  // Feature icons + lettering, exported from your Illustrator files (assets/icons).
  // w = width of the lettering image, so every label keeps the same scale.
  const FEATURES = {
    'durable':      { icon: 'durable',      w: 341, text: 'Durable' },
    'dynamic':      { icon: 'dynamic',      w: 366, text: 'Dynamic' },
    'crack-proof':  { icon: 'crack-proof',  w: 505, text: 'Crack Proof' },
    'wide-body':    { icon: 'wide-body',    w: 433, text: 'Wide Body' },
    'carbon-fiber': { icon: 'carbon-fiber', w: 530, text: 'Carbon Fiber' },
    'mid-weight':   { icon: 'weight',       w: 494, text: 'Mid-Weight' },
    'light-body':   { icon: 'weight',       w: 427, text: 'Light Body' }
  };

  // Everything that shows up in the product pop-ups lives here.
  // To change a price, name, description or photo, edit it in this block.
  // (The photos are cropped from your mockups; drop a new file in assets/products/ and change the path.)
  const PRODUCTS = {
    pickleballs: {
      title: 'Pickleballs',
      price: 9.99,
      variants: [
        {
          id: 'old-school', label: 'Old Schools', cartName: 'Old School Pickleballs', theme: 'green',
          blurb: 'Pickleballs designed to last,\nno matter how hard you hit them.',
          features: ['durable', 'dynamic', 'crack-proof'],
          images: ['assets/products/pickleballs-old-front.jpg']   // add a second photo here later and the arrows appear
        },
        {
          id: 'new-school', label: 'New Schools', cartName: 'New School Pickleballs', theme: 'blue',
          blurb: 'Pickleballs designed to last,\nno matter how hard you hit them.',
          features: ['durable', 'dynamic', 'crack-proof'],
          images: ['assets/products/pickleballs-new-front.jpg']
        }
      ]
    },
    paddles: {
      title: 'Paddles',
      price: 54.99,
      variants: [
        {
          id: 'big-dill', label: 'The BIG DILL', cartName: 'The Big Dill', theme: 'green',
          blurb: 'Our Mid-Weight paddles provide\nthe perfect balance of power and\nprecision. Perfect for a good spike.',
          features: ['wide-body', 'carbon-fiber', 'mid-weight'],
          images: ['assets/products/paddle-bigdill-front.jpg', 'assets/products/paddle-bigdill-back.jpg']
        },
        {
          id: 'dink-master', label: 'The Dink Master', cartName: 'The Dink Master', theme: 'blue',
          blurb: 'Our Light Body paddles combine\nspeed and control, making them\nperfect for any dink battle.',
          features: ['wide-body', 'carbon-fiber', 'light-body'],
          images: ['assets/products/paddle-dinkmaster-front.jpg', 'assets/products/paddle-dinkmaster-back.jpg']
        }
      ]
    }
  };

  /* ---------- 2. HELPERS ---------- */
  const $  = (sel, el = document) => el.querySelector(sel);
  const $$ = (sel, el = document) => Array.from(el.querySelectorAll(sel));
  const money = n => '$' + n.toFixed(2);
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const header   = $('#siteHeader');
  const footer   = $('#siteFooter');
  const scrim    = $('#scrim');
  const menu     = $('#menu');
  const burger   = $('#burger');
  const modal    = $('#productModal');
  const cartScr  = $('#cartScreen');
  const thanks   = $('#thanksModal');

  // Links that are still "#" (social icons etc.) shouldn't jump to the top of the page
  $$('a[href="#"]').forEach(a => a.addEventListener('click', e => {
    e.preventDefault();
    if (a.hasAttribute('data-top')) window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
  }));

  /* ---------- 3. HEADER + FOOTER REVEAL ---------- */
  function onScroll() {
    const y = window.scrollY;
    header.classList.toggle('is-expanded', y > 40);
    const nearBottom = window.innerHeight + y >= document.documentElement.scrollHeight - 320;
    footer.classList.toggle('is-expanded', nearBottom);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  onScroll();

  /* ---------- 4. SPINNING FACE ---------- */
  function preload(srcs) {
    return Promise.all(srcs.map(src => new Promise(resolve => {
      const img = new Image();
      img.onload  = () => resolve(src);
      img.onerror = () => resolve(null);
      img.src = src;
    }))).then(list => list.filter(Boolean));
  }

  // The ball spins non-stop (CSS). Each time it completes a full turn, it swaps to the next face.
  preload(FACES).then(faces => {
    const spinEl = $('#faceSpin');
    const img = $('#faceImg');
    if (!faces.length) return;
    img.src = faces[0];
    if (faces.length < 2) return;

    let i = 0;
    const nextFace = () => { i = (i + 1) % faces.length; img.src = faces[i]; };

    if (reduceMotion) { setInterval(nextFace, 4000); return; } // no spinning, still change faces
    spinEl.addEventListener('animationiteration', nextFace);
  });

  /* ---------- 5. LAYERS (menu, product pop-up, cart, thank-you) ---------- */
  let layer = null;

  function setLayer(name) {
    layer = name;
    menu.classList.toggle('is-open', name === 'menu');
    menu.setAttribute('aria-hidden', name === 'menu' ? 'false' : 'true');
    burger.setAttribute('aria-expanded', name === 'menu' ? 'true' : 'false');
    modal.classList.toggle('is-open', name === 'product');
    cartScr.classList.toggle('is-open', name === 'cart');
    cartScr.setAttribute('aria-hidden', name === 'cart' ? 'false' : 'true');
    thanks.classList.toggle('is-open', name === 'thanks');
    scrim.classList.toggle('is-on', name === 'menu' || name === 'product');
    document.body.classList.toggle('no-scroll', name !== null);
    if (name !== 'product' && name !== 'cart') hideToast();
  }

  function scrollToSection(hash) {
    const target = $(hash);
    if (target) target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
  }

  burger.addEventListener('click', () => setLayer('menu'));
  $('#menuClose').addEventListener('click', () => setLayer(null));
  scrim.addEventListener('click', () => setLayer(null));

  // Menu links: close the menu, then scroll (or open the cart)
  $$('.menu-links a').forEach(a => a.addEventListener('click', e => {
    e.preventDefault();
    const href = a.getAttribute('href');
    if (a.hasAttribute('data-cart-link')) { openCart(); return; }
    setLayer(null);
    requestAnimationFrame(() => scrollToSection(href));
  }));

  // Clicking the dark area around a pop-up closes it
  modal.addEventListener('click', e => { if (e.target === modal) setLayer(null); });
  $$('[data-close]', modal).forEach(b => b.addEventListener('click', () => setLayer(null)));

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && layer) {
      if (layer === 'thanks') finishAndReturn(); else setLayer(null);
    }
    if (layer === 'product') {
      if (e.key === 'ArrowRight') stepPhoto(1);
      if (e.key === 'ArrowLeft')  stepPhoto(-1);
    }
  });

  /* ---------- 6. PRODUCT POP-UP ---------- */
  const pm = {
    card: $('#pmCard'), photo: $('#pmPhoto'), label: $('#pmLabel'), img: $('#pmImg'), title: $('#pmTitle'),
    features: $('#pmFeatures'), blurb: $('#pmBlurb'), price: $('#pmPrice'), tabs: $('#pmTabs')
  };
  let current = { key: null, variant: 0, photo: 0 };

  $$('[data-open]').forEach(card => card.addEventListener('click', () => {
    current = { key: card.dataset.open, variant: 0, photo: 0 };
    renderProduct();
    setLayer('product');
  }));

  function renderProduct() {
    const p = PRODUCTS[current.key];
    const v = p.variants[current.variant];

    pm.title.textContent = p.title;
    pm.photo.dataset.theme = v.theme;
    pm.label.textContent = v.label;
    pm.blurb.textContent = v.blurb;
    pm.price.textContent = money(p.price);
    showPhoto();
    $('.pm-arrows', pm.card).hidden = v.images.length < 2;

    pm.card.dataset.product = current.key;
    pm.features.innerHTML = v.features.map(key => {
      const f = FEATURES[key];
      return `<li><img class="ft-icon" src="assets/icons/${f.icon}.png" alt="">` +
             `<img class="ft-label" style="--w:${f.w}" src="assets/icons/label-${key}.png" alt="${f.text}"></li>`;
    }).join('');

    pm.tabs.innerHTML = '';
    p.variants.forEach((variant, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'pm-tab';
      b.textContent = variant.label;
      b.setAttribute('aria-pressed', i === current.variant ? 'true' : 'false');
      b.addEventListener('click', () => { current.variant = i; current.photo = 0; renderProduct(); });
      pm.tabs.appendChild(b);
    });
  }

  function showPhoto() {
    const v = PRODUCTS[current.key].variants[current.variant];
    pm.img.src = v.images[current.photo];
    pm.img.alt = `${v.cartName}, photo ${current.photo + 1} of ${v.images.length}`;
  }

  function stepPhoto(dir) {
    const v = PRODUCTS[current.key].variants[current.variant];
    current.photo = (current.photo + dir + v.images.length) % v.images.length;
    if (reduceMotion) { showPhoto(); return; }
    pm.img.classList.add('is-swapping');
    setTimeout(() => { showPhoto(); pm.img.classList.remove('is-swapping'); }, 150);
  }
  $('#pmPrev').addEventListener('click', () => stepPhoto(-1));
  $('#pmNext').addEventListener('click', () => stepPhoto(1));

  $('#pmAdd').addEventListener('click', () => {
    const p = PRODUCTS[current.key];
    const v = p.variants[current.variant];
    addToCart({ id: `${current.key}-${v.id}`, name: v.cartName, price: p.price });
  });

  /* ---------- 7. CART ---------- */
  const cart = new Map(); // id -> { id, name, price, qty }
  const cartItemsEl = $('#cartItems');
  const cartMsg = $('#cartMsg');
  const toast = $('#toast');
  let toastTimer;

  function addToCart(item) {
    const existing = cart.get(item.id);
    if (existing) existing.qty += 1; else cart.set(item.id, { ...item, qty: 1 });
    renderCart();
    showToast(`${item.name} added to your cart`);
  }

  function renderCart() {
    if (!cart.size) {
      cartItemsEl.innerHTML = '<li class="empty">Your cart is empty. Add a paddle or pickleballs to get started.</li>';
    } else {
      cartItemsEl.innerHTML = '';
      cart.forEach(item => {
        const li = document.createElement('li');
        li.innerHTML = `
          <button type="button" class="remove" aria-label="Remove ${item.name} from cart">&times;</button>
          <span>${item.name}${item.qty > 1 ? `<span class="qty">&times;${item.qty}</span>` : ''}</span>
          <span class="line-price">${money(item.price * item.qty)}</span>`;
        $('.remove', li).addEventListener('click', () => { cart.delete(item.id); renderCart(); });
        cartItemsEl.appendChild(li);
      });
    }

    const total = Array.from(cart.values()).reduce((sum, i) => sum + i.price * i.qty, 0);
    $('#totSub').textContent = money(total);
    $('#totAll').textContent = money(total);

    const count = Array.from(cart.values()).reduce((n, i) => n + i.qty, 0);
    $('#menuCartLink').textContent = count ? `Cart (${count})` : 'Cart';
    if (cart.size) cartMsg.textContent = '';
  }

  function showToast(text) {
    $('#toastText').textContent = text;
    toast.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(hideToast, 3600);
  }
  function hideToast() { toast.classList.remove('is-on'); }
  $('#toastCart').addEventListener('click', openCart);

  function openCart() {
    hideToast();
    showStep('billing');
    cartMsg.textContent = '';
    renderCart();
    setLayer('cart');
    cartScr.scrollTop = 0;
  }
  $('#cartBack').addEventListener('click', () => setLayer(null));

  /* ---------- 8. CHECKOUT ---------- */
  const billingForm  = $('#billingForm');
  const deliveryForm = $('#deliveryForm');

  function showStep(step) {
    billingForm.hidden  = step !== 'billing';
    deliveryForm.hidden = step !== 'delivery';
  }

  function validate(form) {
    let ok = true;
    $$('input', form).forEach(input => {
      const bad = REQUIRE_FIELDS && !input.value.trim();
      input.classList.toggle('invalid', bad);
      if (bad) ok = false;
    });
    return ok;
  }
  function cartHasItems() {
    if (cart.size) return true;
    cartMsg.textContent = 'Your cart is empty. Add an item before checking out.';
    return false;
  }
  // clear the red outline as soon as someone types
  $$('.pill-input').forEach(input => input.addEventListener('input', () => input.classList.remove('invalid')));

  // light formatting so the fields feel real
  const digits = (s, max) => s.replace(/\D/g, '').slice(0, max);
  billingForm.cardNumber.addEventListener('input', e => {
    e.target.value = digits(e.target.value, 16).replace(/(.{4})/g, '$1 ').trim();
  });
  billingForm.exp.addEventListener('input', e => {
    const d = digits(e.target.value, 4);
    e.target.value = d.length > 2 ? `${d.slice(0, 2)}/${d.slice(2)}` : d;
  });
  billingForm.cvv.addEventListener('input', e => { e.target.value = digits(e.target.value, 4); });
  billingForm.billZip.addEventListener('input', e => { e.target.value = digits(e.target.value, 5); });
  deliveryForm.delZip.addEventListener('input', e => { e.target.value = digits(e.target.value, 5); });

  /* Sample details: the first time someone clicks or tabs into any box on a checkout step,
     every empty box on that step fills with sample info so the demo is quick to walk through.
     It only fills empty boxes and only once per step, so it never overwrites what someone typed. */
  const SAMPLE = {
    cardName: 'John Doe', cardNumber: '1234 5678 9012 3456', exp: '12/30', cvv: '123',
    billAddress: '123 Main Street', billCity: 'Anytown', billZip: '12345',
    delAddress: '123 Main Street', delName: 'John Doe', delCity: 'Anytown', delZip: '12345'
  };
  let movingFocus = false;
  function fillSample(form) {
    $$('.pill-input', form).forEach(input => {
      if (input.value.trim() || !SAMPLE[input.name]) return;
      input.value = SAMPLE[input.name];
      input.dispatchEvent(new Event('input', { bubbles: true }));   // runs the card/date formatting and clears red outlines
    });
    form.dataset.sampled = 'yes';
  }
  [billingForm, deliveryForm].forEach(form => {
    // 'click' covers a box that already has focus (the first delivery box after Next); 'focusin' covers tabbing in
    ['focusin', 'click'].forEach(type => form.addEventListener(type, e => {
      if (movingFocus || form.dataset.sampled || !e.target.matches('.pill-input')) return;
      fillSample(form);
    }));
  });

  billingForm.addEventListener('submit', e => {
    e.preventDefault();
    if (!cartHasItems()) return;
    if (!validate(billingForm)) { cartMsg.textContent = 'Please fill in every field to continue.'; return; }
    cartMsg.textContent = '';
    showStep('delivery');
    movingFocus = true;                 // keep the sample fill for a real click or tab
    deliveryForm.delAddress.focus();
    movingFocus = false;
  });

  $('#sameBtn').addEventListener('click', () => {
    deliveryForm.delAddress.value = billingForm.billAddress.value;
    deliveryForm.delCity.value    = billingForm.billCity.value;
    deliveryForm.delZip.value     = billingForm.billZip.value;
    deliveryForm.delName.value    = billingForm.cardName.value;
    $$('input', deliveryForm).forEach(i => i.classList.remove('invalid'));
  });

  deliveryForm.addEventListener('submit', e => {
    e.preventDefault();
    if (!cartHasItems()) return;
    if (!validate(deliveryForm)) { cartMsg.textContent = 'Please fill in every field to finish.'; return; }
    cartMsg.textContent = '';
    setLayer('thanks');
  });

  function finishAndReturn() {
    cart.clear();
    billingForm.reset();
    deliveryForm.reset();
    delete billingForm.dataset.sampled;
    delete deliveryForm.dataset.sampled;
    $$('.pill-input').forEach(i => i.classList.remove('invalid'));
    renderCart();
    showStep('billing');
    setLayer(null);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }
  $('#thanksBack').addEventListener('click', finishAndReturn);

  renderCart();

  /* ---------- 9. SOCIAL GALLERY ---------- */
  const track  = $('#galleryTrack');
  const slides = $$('.gallery-slide', track);
  const dotsEl = $('#galleryDots');
  let gIndex = 0, gTimer;

  slides.forEach((_, i) => {
    const d = document.createElement('button');
    d.type = 'button';
    d.setAttribute('aria-label', `Show photo ${i + 1}`);
    d.addEventListener('click', () => { goTo(i); startGallery(); });
    dotsEl.appendChild(d);
  });
  const dots = $$('button', dotsEl);

  function markDot() { dots.forEach((d, i) => d.setAttribute('aria-current', i === gIndex ? 'true' : 'false')); }
  function goTo(i) {
    gIndex = (i + slides.length) % slides.length;
    track.scrollTo({ left: gIndex * track.clientWidth, behavior: reduceMotion ? 'auto' : 'smooth' });
    markDot();
  }
  // keep the dots in sync when someone swipes by hand
  track.addEventListener('scroll', () => {
    const i = Math.round(track.scrollLeft / track.clientWidth);
    if (i !== gIndex) { gIndex = i; markDot(); }
  }, { passive: true });

  function stopGallery()  { clearInterval(gTimer); }
  function startGallery() {
    stopGallery();
    if (reduceMotion) return;
    gTimer = setInterval(() => goTo(gIndex + 1), GALLERY_INTERVAL_MS);
  }
  const galleryEl = track.parentElement;
  ['mouseenter', 'focusin', 'touchstart'].forEach(ev => galleryEl.addEventListener(ev, stopGallery, { passive: true }));
  ['mouseleave', 'focusout', 'touchend'].forEach(ev => galleryEl.addEventListener(ev, startGallery, { passive: true }));
  markDot();
  startGallery();

  /* ---------- 10. HOVER ZOOM ----------
     Hover over the paddle / box itself in a pop-up photo and it zooms in, following the mouse.
     Over the empty background (or the arrows) it stays normal, so changing photos never zooms by accident.
     Change scale(2.3) in css/styles.css to zoom more or less. */
  if (window.matchMedia('(hover: hover)').matches) {
    const photoBox = $('#pmPhoto');
    const overProduct = (px, py) => {
      const file = (pm.img.getAttribute('src') || '').split('/').pop();
      const mask = window.ZOOM_MASKS && window.ZOOM_MASKS[file];
      if (!mask) return true;                                   // no outline known: behave like before
      const row = mask[Math.min(mask.length - 1, Math.max(0, Math.floor(py * mask.length)))];
      return row[Math.min(row.length - 1, Math.max(0, Math.floor(px * row.length)))] === '1';
    };
    let offTimer;
    photoBox.addEventListener('mousemove', e => {
      const r = photoBox.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
      const onArrows = e.target.closest && e.target.closest('.pm-arrows');
      if (!onArrows && overProduct(px, py)) {
        clearTimeout(offTimer);
        photoBox.style.setProperty('--zx', (px * 100).toFixed(1) + '%');
        photoBox.style.setProperty('--zy', (py * 100).toFixed(1) + '%');
        photoBox.classList.add('is-zoomed');
      } else if (photoBox.classList.contains('is-zoomed')) {
        clearTimeout(offTimer);
        offTimer = setTimeout(() => photoBox.classList.remove('is-zoomed'), 90);  // tiny delay so thin parts (the grip) don't flicker
      }
    });
    photoBox.addEventListener('mouseleave', () => { clearTimeout(offTimer); photoBox.classList.remove('is-zoomed'); });
  }
})();
