/* ═══════════════════════════════════════════════
   WEDDING INVITATION — script.js
   Rizky & Amara · 2025
═══════════════════════════════════════════════ */

'use strict';

/* ── CONFIG ── */
const WEDDING_DATE = new Date('2025-06-14T08:00:00+07:00');

/* ── DOM REFS ── */
const cover      = document.getElementById('cover');
const openBtn    = document.getElementById('openBtn');
const main       = document.getElementById('main');
const bgMusic    = document.getElementById('bgMusic');
const musicBtn   = document.getElementById('musicBtn');
const musicOn    = document.getElementById('musicIconOn');
const musicOff   = document.getElementById('musicIconOff');

/* ══════════════════════════════════════════════
   1. COVER — OPEN BUTTON
══════════════════════════════════════════════ */
openBtn.addEventListener('click', openInvitation);

function openInvitation() {
  /* Fade out cover */
  cover.classList.add('is-hidden');

  /* Show main */
  main.removeAttribute('aria-hidden');
  main.style.opacity = '1';

  /* Play music after user gesture */
  bgMusic.muted = false;
  bgMusic.volume = 0;
  bgMusic.play().then(() => fadeInMusic()).catch(() => {});

  /* Trigger animations already in viewport */
  setTimeout(triggerVisibleAnimations, 600);
}

/* Gradual volume fade-in */
function fadeInMusic() {
  let vol = 0;
  const step = () => {
    vol = Math.min(vol + 0.02, 0.45);
    bgMusic.volume = vol;
    if (vol < 0.45) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

/* ══════════════════════════════════════════════
   2. MUSIC TOGGLE
══════════════════════════════════════════════ */
let isMusicPlaying = true;

musicBtn.addEventListener('click', () => {
  isMusicPlaying = !isMusicPlaying;
  if (isMusicPlaying) {
    bgMusic.play().catch(() => {});
    musicOn.style.display  = '';
    musicOff.style.display = 'none';
  } else {
    bgMusic.pause();
    musicOn.style.display  = 'none';
    musicOff.style.display = '';
  }
});

/* ══════════════════════════════════════════════
   3. COUNTDOWN TIMER
══════════════════════════════════════════════ */
const elDays    = document.getElementById('cd-days');
const elHours   = document.getElementById('cd-hours');
const elMinutes = document.getElementById('cd-minutes');
const elSeconds = document.getElementById('cd-seconds');

function pad(n) { return String(Math.max(0, n)).padStart(2, '0'); }

function updateCountdown() {
  const now  = new Date();
  const diff = WEDDING_DATE - now;

  if (diff <= 0) {
    elDays.textContent = elHours.textContent = elMinutes.textContent = elSeconds.textContent = '00';
    return;
  }

  const d  = Math.floor(diff / 86400000);
  const h  = Math.floor((diff % 86400000) / 3600000);
  const m  = Math.floor((diff % 3600000)  / 60000);
  const s  = Math.floor((diff % 60000)    / 1000);

  elDays.textContent    = pad(d);
  elHours.textContent   = pad(h);
  elMinutes.textContent = pad(m);
  elSeconds.textContent = pad(s);
}

updateCountdown();
setInterval(updateCountdown, 1000);

/* ══════════════════════════════════════════════
   4. INTERSECTION OBSERVER — SCROLL ANIMATIONS
══════════════════════════════════════════════ */
const animElements = document.querySelectorAll('.animate');

const observerOptions = {
  threshold: 0.15,
  rootMargin: '0px 0px -40px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;

    const el    = entry.target;
    const delay = parseInt(el.dataset.delay || 0, 10);

    setTimeout(() => {
      el.classList.add('is-visible');
    }, delay);

    observer.unobserve(el);
  });
}, observerOptions);

animElements.forEach(el => observer.observe(el));

/* Trigger elements already in viewport (after cover opens) */
function triggerVisibleAnimations() {
  animElements.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.9) {
      const delay = parseInt(el.dataset.delay || 0, 10);
      setTimeout(() => el.classList.add('is-visible'), delay);
    }
  });
}

/* ══════════════════════════════════════════════
   5. SWIPER GALLERY
══════════════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', () => {
  if (typeof Swiper !== 'undefined') {
    new Swiper('.gallery-swiper', {
      loop: true,
      centeredSlides: true,
      slidesPerView: 1.12,
      spaceBetween: 16,
      speed: 800,
      effect: 'slide',
      autoplay: {
        delay: 4000,
        disableOnInteraction: false,
        pauseOnMouseEnter: true
      },
      pagination: {
        el: '.swiper-pagination',
        clickable: true
      },
      navigation: {
        prevEl: '.gallery-prev',
        nextEl: '.gallery-next'
      },
      breakpoints: {
        640: {
          slidesPerView: 1.35,
          spaceBetween: 24
        },
        900: {
          slidesPerView: 1.55,
          spaceBetween: 32
        }
      }
    });
  }
});

/* ══════════════════════════════════════════════
   6. SMOOTH SCROLL SNAP — KEYBOARD NAVIGATION
══════════════════════════════════════════════ */
const sections = document.querySelectorAll('.snap-section');
let currentSection = 0;
let isScrolling    = false;
const SCROLL_LOCK_DURATION = 900; // ms

function scrollToSection(index) {
  if (index < 0 || index >= sections.length) return;
  currentSection = index;
  sections[index].scrollIntoView({ behavior: 'smooth', block: 'start' });
}

/* Wheel-based snap */
let wheelDelta = 0;
let wheelTimer  = null;

window.addEventListener('wheel', (e) => {
  if (main.getAttribute('aria-hidden') === 'true') return;
  if (isScrolling) return;

  wheelDelta += e.deltaY;

  clearTimeout(wheelTimer);
  wheelTimer = setTimeout(() => {
    if (Math.abs(wheelDelta) < 30) { wheelDelta = 0; return; }

    isScrolling = true;
    if (wheelDelta > 0 && currentSection < sections.length - 1) {
      scrollToSection(currentSection + 1);
    } else if (wheelDelta < 0 && currentSection > 0) {
      scrollToSection(currentSection - 1);
    }
    wheelDelta = 0;

    setTimeout(() => { isScrolling = false; }, SCROLL_LOCK_DURATION);
  }, 60);
}, { passive: true });

/* Keyboard navigation */
document.addEventListener('keydown', (e) => {
  if (main.getAttribute('aria-hidden') === 'true') return;
  if (isScrolling) return;

  if (e.key === 'ArrowDown' || e.key === 'PageDown') {
    e.preventDefault();
    isScrolling = true;
    scrollToSection(currentSection + 1);
    setTimeout(() => { isScrolling = false; }, SCROLL_LOCK_DURATION);
  } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
    e.preventDefault();
    isScrolling = true;
    scrollToSection(currentSection - 1);
    setTimeout(() => { isScrolling = false; }, SCROLL_LOCK_DURATION);
  }
});

/* Touch swipe for snap */
let touchStartY  = 0;
let touchEndY    = 0;
const SWIPE_THRESHOLD = 60;

document.addEventListener('touchstart', (e) => {
  touchStartY = e.touches[0].clientY;
}, { passive: true });

document.addEventListener('touchend', (e) => {
  if (main.getAttribute('aria-hidden') === 'true') return;
  touchEndY = e.changedTouches[0].clientY;
  const delta = touchStartY - touchEndY;

  if (Math.abs(delta) < SWIPE_THRESHOLD || isScrolling) return;

  isScrolling = true;
  if (delta > 0 && currentSection < sections.length - 1) {
    scrollToSection(currentSection + 1);
  } else if (delta < 0 && currentSection > 0) {
    scrollToSection(currentSection - 1);
  }
  setTimeout(() => { isScrolling = false; }, SCROLL_LOCK_DURATION);
}, { passive: true });

/* Track current section via IntersectionObserver */
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting && entry.intersectionRatio > 0.5) {
      const idx = Array.from(sections).indexOf(entry.target);
      if (idx !== -1) currentSection = idx;
    }
  });
}, { threshold: 0.5 });

sections.forEach(s => sectionObserver.observe(s));

/* ══════════════════════════════════════════════
   7. PLACEHOLDER IMAGE FALLBACKS
   (if assets folder has no real images)
══════════════════════════════════════════════ */
document.querySelectorAll('img').forEach(img => {
  img.addEventListener('error', function () {
    /* Generate a beautiful placeholder via an SVG data URI */
    const w = this.naturalWidth  || this.width  || 800;
    const h = this.naturalHeight || this.height || 600;
    const colors = ['#c9a96e', '#e8d5a3', '#f2ece2', '#9a7b4f'];
    const c1 = colors[Math.floor(Math.random() * 2)];
    const c2 = colors[2];

    const svg = `
      <svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
        <defs>
          <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="${c2}"/>
            <stop offset="100%" stop-color="#e0d5c5"/>
          </linearGradient>
        </defs>
        <rect width="${w}" height="${h}" fill="url(#g)"/>
        <path d="M${w/2-40} ${h/2} Q${w/2} ${h/2-30} ${w/2+40} ${h/2} Q${w/2} ${h/2+30} ${w/2-40} ${h/2}Z"
              fill="none" stroke="${c1}" stroke-width="1"/>
        <circle cx="${w/2}" cy="${h/2}" r="30" fill="none" stroke="${c1}" stroke-width="0.8" opacity="0.5"/>
        <text x="${w/2}" y="${h/2+8}" text-anchor="middle"
              font-family="Georgia,serif" font-size="14" fill="${c1}" opacity="0.7">
          Rizky &amp; Amara
        </text>
      </svg>`.trim();

    this.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
    this.onerror = null;
  });
});

/* ══════════════════════════════════════════════
   8. BOTTOM NAVIGATION
══════════════════════════════════════════════ */
const bottomNav = document.getElementById('bottomNav');
const navItems = document.querySelectorAll('.bottom-nav__item');

/* Update active nav item when section changes */
function updateActiveNav(index) {
  navItems.forEach(item => item.classList.remove('is-active'));
  if (navItems[index]) {
    navItems[index].classList.add('is-active');
  }
}

/* Navigation item click handler */
navItems.forEach((item, index) => {
  item.addEventListener('click', () => {
    const sectionIndex = parseInt(item.dataset.section, 10);
    scrollToSection(sectionIndex);
  });
});

/* Update nav when section changes */
const navObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting && entry.intersectionRatio > 0.5) {
      const idx = Array.from(sections).indexOf(entry.target);
      if (idx !== -1) {
        updateActiveNav(idx);
        currentSection = idx;
      }
    }
  });
}, { threshold: 0.5 });

sections.forEach(s => navObserver.observe(s));

/* Set initial active nav */
updateActiveNav(0);

/* ══════════════════════════════════════════════
   9. WISH FORM
══════════════════════════════════════════════ */
function submitWish() {
  const name = document.getElementById('wishName').value;
  const message = document.getElementById('wishMessage').value;
  const attend = document.getElementById('wishAttend').value;

  if (!name || !message || !attend) {
    alert('Mohon lengkapi semua kolom');
    return;
  }

  /* Store wish data (in production, send to server) */
  const wishData = {
    name,
    message,
    attend,
    timestamp: new Date().toISOString()
  };

  console.log('Wish submitted:', wishData);

  /* Show success message */
  alert('Terima kasih! Ucapan Anda telah kami terima.');

  /* Clear form */
  document.getElementById('wishName').value = '';
  document.getElementById('wishMessage').value = '';
  document.getElementById('wishAttend').value = '';
}
