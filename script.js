/* ============================================================
   PORTFOLIO JS – Alex Morgan
============================================================ */

// ── UTILITIES ─────────────────────────────────────────────
const qs  = (s, p = document) => p.querySelector(s);
const qsa = (s, p = document) => [...p.querySelectorAll(s)];

// ── LOADER ────────────────────────────────────────────────
window.addEventListener('load', () => {
  setTimeout(() => {
    qs('#loader').classList.add('hidden');
    initAllAnimations();
  }, 2200);
});

function initAllAnimations() {
  initCursor();
  initNavbar();
  initTyped();
  initAOS();
  initCounters();
  initSkillBars();
  initTestimonials();
  initProjectFilter();
  initContactForm();
  initBackToTop();
  initHamburger();
  initNavActiveLinks();
}

// ── CUSTOM CURSOR ─────────────────────────────────────────
function initCursor() {
  const cursor   = qs('#cursor');
  const follower = qs('#cursor-follower');
  if (!cursor || !follower) return;

  let mx = 0, my = 0, fx = 0, fy = 0;
  let raf;

  document.addEventListener('mousemove', e => {
    mx = e.clientX;
    my = e.clientY;
    cursor.style.left = mx + 'px';
    cursor.style.top  = my + 'px';
  });

  function animateFollower() {
    fx += (mx - fx) * 0.12;
    fy += (my - fy) * 0.12;
    follower.style.left = fx + 'px';
    follower.style.top  = fy + 'px';
    raf = requestAnimationFrame(animateFollower);
  }
  animateFollower();

  // Hover effect on interactive elements
  const hoverEls = 'a, button, .tech-pill, .project-card, .service-card, .filter-btn, input, textarea, select';
  document.addEventListener('mouseover', e => {
    if (e.target.closest(hoverEls)) {
      cursor.style.transform   = 'translate(-50%, -50%) scale(2.5)';
      cursor.style.opacity     = '0.6';
      follower.style.transform = 'translate(-50%, -50%) scale(1.5)';
      follower.style.borderColor = 'rgba(236,72,153,0.6)';
    }
  });
  document.addEventListener('mouseout', e => {
    if (e.target.closest(hoverEls)) {
      cursor.style.transform   = 'translate(-50%, -50%) scale(1)';
      cursor.style.opacity     = '1';
      follower.style.transform = 'translate(-50%, -50%) scale(1)';
      follower.style.borderColor = 'rgba(99,102,241,0.5)';
    }
  });
}

// ── NAVBAR ────────────────────────────────────────────────
function initNavbar() {
  const navbar = qs('#navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  }, { passive: true });
}

// ── HAMBURGER MENU ────────────────────────────────────────
function initHamburger() {
  const btn   = qs('#hamburger');
  const links = qs('#navLinks');
  btn.addEventListener('click', () => {
    btn.classList.toggle('active');
    links.classList.toggle('open');
  });
  qsa('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      btn.classList.remove('active');
      links.classList.remove('open');
    });
  });
}

// ── ACTIVE NAV LINKS ──────────────────────────────────────
function initNavActiveLinks() {
  const sections = qsa('section[id]');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        qsa('.nav-link').forEach(l => l.classList.remove('active'));
        const active = qs(`.nav-link[href="#${entry.target.id}"]`);
        if (active) active.classList.add('active');
      }
    });
  }, { threshold: 0.3, rootMargin: '-80px 0px -40% 0px' });
  sections.forEach(s => observer.observe(s));
}

// ── TYPING ANIMATION ──────────────────────────────────────
function initTyped() {
  const el    = qs('#typed');
  if (!el) return;
  const words = [
    'web apps.',
    'experiences.',
    'APIs.',
    'UIs.',
    'solutions.',
    'the future.',
  ];
  let wi = 0, ci = 0, deleting = false;

  function type() {
    const word   = words[wi];
    const delay  = deleting ? 60 : 110;
    const endDelay = deleting ? 0 : 2000;

    if (!deleting && ci <= word.length) {
      el.textContent = word.slice(0, ci++);
      setTimeout(type, ci > word.length ? endDelay : delay);
    } else if (deleting && ci >= 0) {
      el.textContent = word.slice(0, ci--);
      if (ci < 0) {
        deleting = false;
        wi = (wi + 1) % words.length;
        ci = 0;
        setTimeout(type, 400);
      } else {
        setTimeout(type, delay);
      }
    }

    if (!deleting && ci > word.length) {
      deleting = true;
      setTimeout(type, endDelay);
    }
  }
  type();
}

// ── SIMPLE AOS (ANIMATE ON SCROLL) ───────────────────────
function initAOS() {
  const els = qsa('[data-aos]');
  const delays = { 0: 0, 100: 100, 200: 200, 300: 300, 400: 400, 500: 500 };

  els.forEach(el => {
    const delay = el.dataset.aosDelay || 0;
    el.style.transitionDelay = (parseInt(delay) / 1000) + 's';
  });

  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('aos-animate');
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

  els.forEach(el => obs.observe(el));
}

// ── COUNTER ANIMATION ─────────────────────────────────────
function initCounters() {
  const counters = qsa('.stat-number');
  let done = false;

  const obs = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting && !done) {
      done = true;
      counters.forEach(el => {
        const target = parseInt(el.dataset.target);
        const duration = 1800;
        const step = target / (duration / 16);
        let current = 0;
        const timer = setInterval(() => {
          current = Math.min(current + step, target);
          el.textContent = Math.round(current);
          if (current >= target) clearInterval(timer);
        }, 16);
      });
    }
  }, { threshold: 0.5 });

  const heroStats = qs('.hero-stats');
  if (heroStats) obs.observe(heroStats);
}

// ── SKILL BARS ────────────────────────────────────────────
function initSkillBars() {
  const fills = qsa('.skill-bar-fill');
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.style.width = e.target.dataset.width + '%';
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.3 });
  fills.forEach(f => obs.observe(f));
}

// ── TESTIMONIALS CAROUSEL ─────────────────────────────────
function initTestimonials() {
  const track  = qs('#testimonialsTrack');
  const cards  = qsa('.testimonial-card');
  const dotsEl = qs('#testDots');
  const prev   = qs('#prevTest');
  const next   = qs('#nextTest');
  if (!track || !cards.length) return;

  let current = 0;
  let autoTimer;

  // Build dots
  cards.forEach((_, i) => {
    const dot = document.createElement('div');
    dot.className = 'test-dot' + (i === 0 ? ' active' : '');
    dot.addEventListener('click', () => goTo(i));
    dotsEl.appendChild(dot);
  });

  function goTo(idx) {
    current = (idx + cards.length) % cards.length;
    track.style.transform = `translateX(-${current * 100}%)`;
    track.style.transition = 'transform 0.5s cubic-bezier(0.4, 0, 0.2, 1)';
    qsa('.test-dot').forEach((d, i) => d.classList.toggle('active', i === current));
    resetAuto();
  }

  function resetAuto() {
    clearInterval(autoTimer);
    autoTimer = setInterval(() => goTo(current + 1), 5000);
  }

  prev.addEventListener('click', () => goTo(current - 1));
  next.addEventListener('click', () => goTo(current + 1));

  // Touch/swipe support
  let startX = 0;
  track.addEventListener('touchstart', e => { startX = e.touches[0].clientX; }, { passive: true });
  track.addEventListener('touchend', e => {
    const diff = startX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) goTo(diff > 0 ? current + 1 : current - 1);
  }, { passive: true });

  resetAuto();
}

// ── PROJECT FILTER ────────────────────────────────────────
function initProjectFilter() {
  const btns  = qsa('.filter-btn');
  const cards = qsa('.project-card');

  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      btns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;

      cards.forEach(card => {
        const match = filter === 'all' || card.dataset.category === filter;
        card.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
        if (match) {
          card.style.opacity   = '1';
          card.style.transform = 'scale(1)';
          card.style.pointerEvents = 'all';
        } else {
          card.style.opacity   = '0.2';
          card.style.transform = 'scale(0.95)';
          card.style.pointerEvents = 'none';
        }
      });
    });
  });
}

// ── CONTACT FORM ──────────────────────────────────────────
function initContactForm() {
  const form    = qs('#contactForm');
  const btn     = qs('#submitBtn');
  const success = qs('#formSuccess');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();
    btn.disabled = true;
    btn.querySelector('span').textContent = 'Sending...';
    btn.style.opacity = '0.7';

    // Simulate async send
    setTimeout(() => {
      form.reset();
      btn.querySelector('span').textContent = 'Message Sent!';
      btn.style.background = 'linear-gradient(135deg, #22c55e, #16a34a)';
      success.classList.remove('hidden');

      setTimeout(() => {
        btn.disabled = false;
        btn.querySelector('span').textContent = 'Send Message';
        btn.style.opacity = '1';
        btn.style.background = '';
        success.classList.add('hidden');
      }, 4000);
    }, 1500);
  });
}

// ── BACK TO TOP ───────────────────────────────────────────
function initBackToTop() {
  const btn = qs('#backToTop');
  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 500);
  }, { passive: true });
}

// ── SMOOTH ANCHOR SCROLL ──────────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ── PARALLAX BLOBS ────────────────────────────────────────
window.addEventListener('mousemove', e => {
  const blobs = qsa('.hero-blob');
  const xRatio = (e.clientX / window.innerWidth  - 0.5) * 2;
  const yRatio = (e.clientY / window.innerHeight - 0.5) * 2;
  blobs.forEach((blob, i) => {
    const strength = (i + 1) * 12;
    blob.style.transform = `translate(${xRatio * strength}px, ${yRatio * strength}px)`;
  });
}, { passive: true });

// ── TILT EFFECT ON PROJECT CARDS ──────────────────────────
qsa('.project-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width  - 0.5) * 10;
    const y = ((e.clientY - rect.top)  / rect.height - 0.5) * -10;
    card.style.transform = `translateY(-8px) rotateX(${y}deg) rotateY(${x}deg)`;
    card.style.perspective = '800px';
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
    card.style.perspective = '';
  });
});

// ── FLOATING CARD PARALLAX ────────────────────────────────
const hero = qs('#hero');
if (hero) {
  window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    qsa('.floating-card').forEach((card, i) => {
      const dir = i % 2 === 0 ? 1 : -1;
      card.style.transform = `translateY(${scrolled * 0.08 * dir}px)`;
    });
  }, { passive: true });
}
