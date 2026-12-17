// Update the official club URLs here when they change.
const LINK = {
  join: 'https://forms.gle/Aj2BMW956E4D1ffZ9',
  visit: 'https://forms.gle/RCKMXHGw44EB5mc8A',
  contact:
    'https://docs.google.com/document/d/1QOB46JDh4qiODFbCZzXCXMC_3gyrsVDEkLAt-_jeMSk/edit?tab=t.0',
  youtube:
    'https://www.youtube.com/channel/UC2A3mjHvSrJ8iCKsbEYJwIg/featured',
  facebook:
    'https://www.facebook.com/Nakshatra-Astronomy-Club-IITH-110156584797522/',
  instagram: 'https://www.instagram.com/nakshatra.astroclub_iith/',
  location: 'https://www.iith.ac.in/about/aboutiith/#reach',
};

// Add a navigation item here when you add another HTML page.
const nav = [
  ['Home', 'index.html'],
  ['Objects of Interest', 'objects-of-interest.html'],
  ['Events', 'events.html'],
  ['Activities Around', 'activities-around.html'],
  ['ADO', 'ado.html'],
  ['Members Area', 'members-area.html'],
  ['Gallery', 'gallery.html'],
];

const path = location.pathname.split('/').pop() || 'index.html';
// Give each HTML page its browser tab title here.
const pageTitle = {
  'index.html': 'Home',
  'objects-of-interest.html': 'Objects of Interest',
  'events.html': 'Events',
  'activities-around.html': 'Activities Around',
  'ado.html': 'Advanced Darksky Observatory',
  'members-area.html': 'Members Area',
  'gallery.html': 'Gallery',
};

document.title = `${pageTitle[path] || 'Home'} — Nakshatra Astronomy Club IITH`;

const socialLinks = () => `
  <a href="${LINK.facebook}" target="_blank" rel="noopener noreferrer" aria-label="Nakshatra on Facebook" title="Facebook">
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M13.5 21v-8.2h2.8l.4-3.2h-3.2V7.6c0-.9.3-1.5 1.6-1.5h1.7V3.2c-.3 0-1.4-.1-2.6-.1-2.7 0-4.6 1.6-4.6 4.6v1.9H7v3.2h2.6V21h3.9Z"/></svg>
  </a>
  <a href="${LINK.youtube}" target="_blank" rel="noopener noreferrer" aria-label="Nakshatra on YouTube" title="YouTube">
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="1.5" y="4.5" width="21" height="15" rx="4.5"/><path d="m10 8.5 5.5 3.5-5.5 3.5v-7Z" fill="#0b1020"/></svg>
  </a>
  <a class="social-instagram" href="${LINK.instagram}" target="_blank" rel="noopener noreferrer" aria-label="Nakshatra on Instagram" title="Instagram">
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>
  </a>
`;

// Insert the same header and footer around each page's own HTML content.
function shell() {
  document.body.classList.toggle('members-page', path === 'members-area.html');
  document.body.dataset.page = path.replace(/\.html$/, '');
  const main = document.querySelector('#main');
  main.insertAdjacentHTML('beforebegin', `
    <header class="site-header" id="header">
      <a class="brand" href="index.html" aria-label="Nakshatra home">
        <span class="brand-mark"><img src="assets/home-0.png" alt=""></span>
        <span class="brand-type">
          <strong>NAKSHATRA</strong>
          <small>Astronomy Club · IITH</small>
        </span>
      </a>
      <nav class="desktop-nav" aria-label="Main navigation">
        ${nav
          .map(([t, u]) => `<a href="${u}" ${path === u ? 'aria-current="page"' : ''}>${t}</a>`)
          .join('')}
      </nav>
      <button class="menu-toggle" type="button" aria-label="Open menu" aria-controls="mobile-nav" aria-expanded="false">
        <span></span>
        <span></span>
      </button>
      <nav class="mobile-nav" id="mobile-nav" aria-label="Mobile navigation">
        ${nav
          .map(
            ([t, u], i) =>
              `<a href="${u}" ${path === u ? 'aria-current="page"' : ''}><span>0${i + 1}</span>${t}</a>`
          )
          .join('')}
      </nav>
    </header>
  `);
  main.insertAdjacentHTML('afterend', `
    <footer class="site-footer" id="footer">
      <div class="footer-main">
        <div class="footer-identity">
          <a class="footer-brand" href="index.html">NAKSHATRA</a>
          <p>Astronomy Club · IIT Hyderabad</p>
        </div>
        <nav class="footer-column" aria-label="Footer links">
          <h2>Explore</h2>
          <a href="${LINK.join}" target="_blank" rel="noopener noreferrer">Join the club</a>
          <a href="${LINK.visit}" target="_blank" rel="noopener noreferrer">Telescope visits</a>
          <a href="${LINK.location}" target="_blank" rel="noopener noreferrer">Location</a>
        </nav>
        <div class="footer-column footer-contact">
          <h2>Contact</h2>
          <a href="mailto:nakshtra.astroclub@phy.iith.ac.in">nakshtra.astroclub@phy.iith.ac.in</a>
          <a href="${LINK.contact}" target="_blank" rel="noopener noreferrer">Contact document</a>
          <div class="footer-social" aria-label="Social media">${socialLinks()}</div>
        </div>
      </div>
      <div class="footer-bottom">
        <small>© 2026 Nakshatra Astronomy Club IITH</small>
      </div>
    </footer>
    <dialog id="lightbox" class="lightbox">
      <button class="lightbox-close" type="button" aria-label="Close image">×</button>
      <button class="lightbox-prev" type="button" aria-label="Previous image">‹</button>
      <figure>
        <img src="" alt="">
        <figcaption></figcaption>
      </figure>
      <button class="lightbox-next" type="button" aria-label="Next image">›</button>
    </dialog>
  `);

  setup();
}

// The editable page content lives in each HTML file.
shell();

function setup() {
  const btn = document.querySelector('.menu-toggle'), menu = document.querySelector('.mobile-nav');

  btn.addEventListener('click', () => {
    const open = btn.getAttribute('aria-expanded') === 'true';
    btn.setAttribute('aria-expanded', String(!open));
    btn.setAttribute('aria-label', open ? 'Open menu' : 'Close menu');
    menu.classList.toggle('open', !open);
    document.body.classList.toggle('menu-open', !open);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.classList.contains('open')) {
      btn.click();
      btn.focus();
    }
  });

  const header = document.querySelector('#header');
  const onScroll = () => header.classList.toggle('scrolled', scrollY > 30);

  addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  setupReveal();
  setupGallery();
  setupHeroCarousel();
  setupAdoGallery();
  setupStars();
}

function setupAdoGallery() {
  const gallery = document.querySelector('.ado-gallery');
  if (!gallery) return;

  const stage = gallery.querySelector('.ado-gallery-stage');
  const track = gallery.querySelector('.ado-gallery-track');
  const realSlides = [...track.querySelectorAll('.ado-gallery-slide')];
  const slideCount = realSlides.length;
  if (!slideCount) return;

  // Add the two loop copies and navigation dots from the editable HTML slides.
  const lastCopy = realSlides.at(-1).cloneNode(true);
  const firstCopy = realSlides[0].cloneNode(true);
  lastCopy.setAttribute('aria-hidden', 'true');
  firstCopy.setAttribute('aria-hidden', 'true');
  track.prepend(lastCopy);
  track.append(firstCopy);
  const slides = [lastCopy, ...realSlides, firstCopy];
  const dotsContainer = gallery.querySelector('.ado-gallery-dots');
  const dots = realSlides.map((slide, index) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.dataset.adoSlide = index;
    dot.setAttribute('aria-label', `Show photo ${index + 1}: ${slide.querySelector('img').alt}`);
    dot.setAttribute('aria-pressed', String(index === 0));
    dotsContainer.append(dot);
    return dot;
  });
  let current = 0;
  let position = 1;
  let animating = false;
  let timer;
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

  function updateDots() {
    dots.forEach((dot, i) => dot.setAttribute('aria-pressed', String(i === current)));
    slides.forEach((slide, i) => slide.setAttribute('aria-hidden', String(i !== position)));
  }

  function showSlide(index) {
    if (animating) return;
    const next = (index + slideCount) % slideCount;
    if (next === current) return;
    position = next === 0 && current === slideCount - 1 ? slideCount + 1
      : next === slideCount - 1 && current === 0 ? 0 : next + 1;
    current = next;
    animating = !reducedMotion.matches;
    track.style.transition = reducedMotion.matches ? 'none' : '';
    track.style.transform = `translateX(-${position * 100}%)`;
    updateDots();
    if (reducedMotion.matches) settleSlide();
  }

  function settleSlide() {
    if (position === 0 || position === slideCount + 1) {
      position = position === 0 ? slideCount : 1;
      track.style.transition = 'none';
      track.style.transform = `translateX(-${position * 100}%)`;
      track.offsetWidth;
      track.style.transition = '';
    }
    animating = false;
    updateDots();
  }

  track.addEventListener('transitionend', (event) => {
    if (event.target === track && event.propertyName === 'transform') settleSlide();
  });
  dots.forEach((dot, i) => dot.addEventListener('click', () => { showSlide(i); restartTimer(); }));
  let pointerStart;
  stage.addEventListener('pointerdown', (event) => {
    pointerStart = { id: event.pointerId, x: event.clientX, y: event.clientY };
    stage.setPointerCapture(event.pointerId);
  });
  stage.addEventListener('pointerup', (event) => {
    if (!pointerStart || pointerStart.id !== event.pointerId) return;
    const deltaX = event.clientX - pointerStart.x;
    const deltaY = event.clientY - pointerStart.y;
    pointerStart = null;
    if (Math.abs(deltaX) > 45 && Math.abs(deltaX) > Math.abs(deltaY)) {
      showSlide(current + (deltaX < 0 ? 1 : -1));
      restartTimer();
    }
  });
  stage.addEventListener('pointercancel', () => { pointerStart = null; });
  gallery.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      showSlide(current + (event.key === 'ArrowRight' ? 1 : -1));
      restartTimer();
    }
  });

  function stopTimer() { clearInterval(timer); }
  function startTimer() {
    stopTimer();
    if (!reducedMotion.matches && !document.hidden) timer = setInterval(() => showSlide(current + 1), 5000);
  }
  function restartTimer() { stopTimer(); startTimer(); }
  gallery.addEventListener('mouseenter', stopTimer);
  gallery.addEventListener('mouseleave', () => {
    if (!gallery.contains(document.activeElement)) startTimer();
  });
  gallery.addEventListener('focusin', stopTimer);
  gallery.addEventListener('focusout', (event) => {
    if (!gallery.contains(event.relatedTarget)) startTimer();
  });
  document.addEventListener('visibilitychange', restartTimer);
  reducedMotion.addEventListener('change', restartTimer);
  updateDots();
  startTimer();
}

function setupHeroCarousel() {
  const carousel = document.querySelector('.hero-carousel');
  if (!carousel) return;

  const stage = carousel.querySelector('.hero-carousel-stage');
  const track = carousel.querySelector('.hero-carousel-track');
  const realSlides = [...track.querySelectorAll('.hero-carousel-slide')];
  const slideCount = realSlides.length;
  if (!slideCount) return;

  // The slide list in index.html is the only place to add or remove photos.
  const lastCopy = realSlides.at(-1).cloneNode(true);
  const firstCopy = realSlides[0].cloneNode(true);
  lastCopy.setAttribute('aria-hidden', 'true');
  firstCopy.setAttribute('aria-hidden', 'true');
  firstCopy.querySelector('img').removeAttribute('fetchpriority');
  track.prepend(lastCopy);
  track.append(firstCopy);
  const slides = [lastCopy, ...realSlides, firstCopy];
  const caption = carousel.querySelector('.hero-carousel-caption');
  const dotsContainer = carousel.querySelector('.hero-carousel-dots');
  const dots = realSlides.map((slide, index) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.dataset.slide = index;
    dot.setAttribute('aria-label', `Show photo ${index + 1}: ${slide.dataset.caption}`);
    dot.setAttribute('aria-pressed', String(index === 0));
    dotsContainer.append(dot);
    return dot;
  });
  let current = 0;
  let position = 1;
  let animating = false;
  let timer;
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

  function updateDetails() {
    caption.textContent = realSlides[current].dataset.caption;
    dots.forEach((dot, i) => dot.setAttribute('aria-pressed', String(i === current)));
    slides.forEach((slide, i) => slide.setAttribute('aria-hidden', String(i !== position)));
  }

  function showSlide(index) {
    if (animating) return;
    const next = (index + slideCount) % slideCount;
    if (next === current) return;
    position = next === 0 && current === slideCount - 1 ? slideCount + 1
      : next === slideCount - 1 && current === 0 ? 0 : next + 1;
    current = next;
    animating = !reducedMotion.matches;
    track.style.transition = reducedMotion.matches ? 'none' : '';
    track.style.transform = `translateX(-${position * 100}%)`;
    updateDetails();
    if (reducedMotion.matches) settleSlide();
  }

  function settleSlide() {
    if (position === 0 || position === slideCount + 1) {
      position = position === 0 ? slideCount : 1;
      track.style.transition = 'none';
      track.style.transform = `translateX(-${position * 100}%)`;
      track.offsetWidth;
      track.style.transition = '';
    }
    animating = false;
    updateDetails();
  }

  track.addEventListener('transitionend', (event) => {
    if (event.target === track && event.propertyName === 'transform') settleSlide();
  });
  dots.forEach((dot, i) => dot.addEventListener('click', () => showSlide(i)));
  let pointerStart;
  stage.addEventListener('pointerdown', (event) => {
    pointerStart = { id: event.pointerId, x: event.clientX, y: event.clientY };
    stage.setPointerCapture(event.pointerId);
  });
  stage.addEventListener('pointerup', (event) => {
    if (!pointerStart || pointerStart.id !== event.pointerId) return;
    const deltaX = event.clientX - pointerStart.x;
    const deltaY = event.clientY - pointerStart.y;
    pointerStart = null;
    if (Math.abs(deltaX) > 45 && Math.abs(deltaX) > Math.abs(deltaY)) {
      showSlide(current + (deltaX < 0 ? 1 : -1));
      restartTimer();
    }
  });
  stage.addEventListener('pointercancel', () => { pointerStart = null; });
  carousel.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      showSlide(current + (event.key === 'ArrowRight' ? 1 : -1));
      restartTimer();
    }
  });

  function stopTimer() { clearInterval(timer); }
  function startTimer() {
    stopTimer();
    if (!reducedMotion.matches && !document.hidden) timer = setInterval(() => showSlide(current + 1), 5000);
  }
  function restartTimer() { stopTimer(); startTimer(); }
  carousel.addEventListener('mouseenter', stopTimer);
  carousel.addEventListener('mouseleave', () => {
    if (!carousel.contains(document.activeElement)) startTimer();
  });
  carousel.addEventListener('focusin', stopTimer);
  carousel.addEventListener('focusout', (event) => {
    if (!carousel.contains(event.relatedTarget)) startTimer();
  });
  dots.forEach((dot) => dot.addEventListener('click', restartTimer));
  document.addEventListener('visibilitychange', restartTimer);
  reducedMotion.addEventListener('change', restartTimer);
  updateDetails();
  startTimer();
}

function setupReveal() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const targets = document.querySelectorAll(
    '.mission,.feature-links,.join-band,.object-item,.event-feature,.editorial-list article,.ado-feature,.ado-details,.members-opening,.groups article,.team-grid,.gallery-item'
  );

  targets.forEach((el) => el.classList.add('reveal'));

  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('visible');
          io.unobserve(e.target);
        }
      }),
    { threshold: 0.08 }
  );

  targets.forEach((el) => io.observe(el));
}

function setupGallery() {
  const items = [...document.querySelectorAll('[data-gallery]')], dialog = document.querySelector('#lightbox');

  if (!items.length) return;

  let current = 0;
  const show = (i) => {
    current = (i + items.length) % items.length;
    const tile = items[current];
    const image = tile.querySelector('img');
    dialog.querySelector('img').src = image.getAttribute('src');
    dialog.querySelector('img').alt = image.alt;
    dialog.querySelector('figcaption').textContent = tile.getAttribute('aria-label').replace(/^View /, '');
  };

  items.forEach((item, i) =>
    item.addEventListener('click', () => {
      show(i);
      dialog.showModal();
    })
  );

  dialog.querySelector('.lightbox-close').addEventListener('click', () => dialog.close());
  dialog.querySelector('.lightbox-prev').addEventListener('click', () => show(current - 1));
  dialog.querySelector('.lightbox-next').addEventListener('click', () => show(current + 1));

  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) dialog.close();
  });

  dialog.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') show(current - 1);
    if (e.key === 'ArrowRight') show(current + 1);
  });
}

function setupStars() {
  const canvas = document.querySelector('#starfield');

  if (!canvas || matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let w,
    h,
    stars = [],
    frame = 0,
    active = true,
    visible = false,
    running = false;

  function resize() {
    w = canvas.width = canvas.clientWidth * devicePixelRatio;
    h = canvas.height = canvas.clientHeight * devicePixelRatio;

    const count = Math.min(180, Math.max(70, Math.round(canvas.clientWidth / 8)));

    stars = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: (i % 17 === 0 ? 1.55 : 0.55) * devicePixelRatio,
      z: 0.2 + Math.random() * 0.8,
      a: 0.22 + Math.random() * 0.65,
    }));

    draw();
  }

  function draw() {
    ctx.clearRect(0, 0, w, h);

    stars.forEach((s) => {
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(235,240,255,${s.a * (0.88 + 0.12 * Math.sin(frame * 0.015 + s.x))})`;
      ctx.fill();
    });
  }

  function tick() {
    if (!active || !visible) {
      running = false;
      return;
    }

    frame++;
    draw();
    requestAnimationFrame(tick);
  }

  function start() {
    if (active && visible && !running) {
      running = true;
      requestAnimationFrame(tick);
    }
  }

  const io = new IntersectionObserver(
    (e) => {
      visible = e[0].isIntersecting;
      canvas.closest('.hero').classList.toggle('hero-out-of-view', !visible || document.hidden);
      start();
    },
    { threshold: 0 }
  );

  io.observe(canvas);
  addEventListener('resize', resize, { passive: true });
  document.addEventListener('visibilitychange', () => {
    active = !document.hidden;
    canvas.closest('.hero').classList.toggle('hero-out-of-view', !visible || document.hidden);
    start();
  });

  resize();
}

