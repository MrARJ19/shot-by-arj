// ===========================
// SHOT BY ARJ — Main JS
// ===========================

// --- CUSTOM CURSOR ---
const cursor     = document.getElementById('cursor');
const cursorRing = document.getElementById('cursorRing');

if (cursor && cursorRing) {
  let mx = 0, my = 0, rx = 0, ry = 0;

  document.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    cursor.style.left = mx + 'px';
    cursor.style.top  = my + 'px';
  });

  // Smooth ring follow
  function animateRing() {
    rx += (mx - rx) * 0.12;
    ry += (my - ry) * 0.12;
    cursorRing.style.left = rx + 'px';
    cursorRing.style.top  = ry + 'px';
    requestAnimationFrame(animateRing);
  }
  animateRing();

  // Scale on hover
  document.querySelectorAll('a, button, .cat-card, .gallery-item').forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursorRing.style.transform = 'translate(-50%,-50%) scale(2)';
      cursorRing.style.borderColor = 'rgba(200,169,110,0.6)';
    });
    el.addEventListener('mouseleave', () => {
      cursorRing.style.transform = 'translate(-50%,-50%) scale(1)';
      cursorRing.style.borderColor = 'rgba(255,255,255,0.5)';
    });
  });
}

// --- NAV SCROLL ---
const nav = document.getElementById('nav');
if (nav) {
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 40);
  });
}

// --- MOBILE NAV ---
const navToggle = document.getElementById('navToggle');
const navLinks  = document.getElementById('navLinks');

navToggle?.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

navLinks?.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

// --- HERO SLIDESHOW ---
const slides   = document.querySelectorAll('.hero-slide');
const dots     = document.querySelectorAll('.hero-dot');
const counter  = document.getElementById('heroCounter');
let current    = 0;
let slideTimer = null;

function goToSlide(index) {
  slides[current]?.classList.remove('active');
  dots[current]?.classList.remove('active');
  current = index;
  slides[current]?.classList.add('active');
  dots[current]?.classList.add('active');
  if (counter) counter.textContent = `0${current + 1} / 0${slides.length}`;
}

function nextSlide() {
  goToSlide((current + 1) % slides.length);
}

if (slides.length > 0) {
  slideTimer = setInterval(nextSlide, 5000);

  dots.forEach(dot => {
    dot.addEventListener('click', () => {
      clearInterval(slideTimer);
      goToSlide(parseInt(dot.dataset.slide));
      slideTimer = setInterval(nextSlide, 5000);
    });
  });
}

// --- PORTFOLIO FILTER ---
const filterBtns   = document.querySelectorAll('.filter-btn');
const galleryItems = document.querySelectorAll('.gallery-item');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    galleryItems.forEach(item => {
      item.classList.toggle('hidden', filter !== 'all' && item.dataset.category !== filter);
    });
  });
});

// --- SCROLL FADE IN ---
const fadeEls = document.querySelectorAll(
  '.cat-card, .service-card, .value-item, .about-strip-text, .gallery-item, .contact-info, .contact-form, .about-hero-text'
);

fadeEls.forEach(el => el.classList.add('fade-in'));

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), (i % 4) * 100);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.08 });

fadeEls.forEach(el => observer.observe(el));

// --- CONTACT FORM ---
const contactForm = document.getElementById('contactForm');
const formNote    = document.getElementById('formNote');
const submitBtn   = document.getElementById('submitBtn');

contactForm?.addEventListener('submit', e => {
  e.preventDefault();
  submitBtn.textContent = 'Sending...';
  submitBtn.disabled = true;

  setTimeout(() => {
    formNote.textContent = '✓ Message sent! I\'ll be in touch soon.';
    formNote.style.color = '#c8a96e';
    submitBtn.textContent = 'Send Message';
    submitBtn.disabled = false;
    contactForm.reset();
  }, 1200);
});
