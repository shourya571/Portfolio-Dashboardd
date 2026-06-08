/* ═══════════════════════════════════════════════
   SHOURYA JAISWAL PORTFOLIO — script.js
   ═══════════════════════════════════════════════ */

'use strict';

/* ── Loader ── */
(function initLoader() {
  const loader  = document.getElementById('loader');
  const bar     = document.getElementById('loaderBar');
  const percent = document.getElementById('loaderPercent');
  let prog = 0;

  const interval = setInterval(() => {
    prog += Math.random() * 18;
    if (prog >= 100) {
      prog = 100;
      clearInterval(interval);
      bar.style.width = '100%';
      percent.textContent = '100%';
      setTimeout(() => {
        loader.classList.add('hidden');
        document.body.style.overflow = '';
        initAll();
      }, 500);
    } else {
      bar.style.width = prog + '%';
      percent.textContent = Math.floor(prog) + '%';
    }
  }, 80);

  document.body.style.overflow = 'hidden';
})();

/* ── Central Init ── */
function initAll() {
  initCursor();
  initNavbar();
  initScrollProgress();
  initTyping();
  initReveal();
  initSkillBars();
  initCounters();
  initProjectFilter();
  initTestimonials();
  initContactForm();
  initBackTop();
  initParallax();
}

/* ── Custom Cursor ── */
function initCursor() {
  const cursor   = document.getElementById('cursor');
  const follower = document.getElementById('cursorFollower');
  if (!cursor || !follower) return;

  let mx = 0, my = 0, fx = 0, fy = 0;

  document.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    cursor.style.left = mx + 'px';
    cursor.style.top  = my + 'px';
  });

  (function followCursor() {
    fx += (mx - fx) * 0.12;
    fy += (my - fy) * 0.12;
    follower.style.left = fx + 'px';
    follower.style.top  = fy + 'px';
    requestAnimationFrame(followCursor);
  })();
}

/* ── Navbar ── */
function initNavbar() {
  const navbar   = document.getElementById('navbar');
  const toggle   = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  const links    = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
    highlightActiveSection();
  }, { passive: true });

  toggle && toggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    const spans = toggle.querySelectorAll('span');
    const open  = navLinks.classList.contains('open');
    if (open) {
      spans[0].style.transform = 'rotate(45deg) translate(4.5px, 4.5px)';
      spans[1].style.opacity   = '0';
      spans[2].style.transform = 'rotate(-45deg) translate(4.5px, -4.5px)';
    } else {
      spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
    }
  });

  // Close on link click (mobile)
  links.forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      const spans = (toggle || {}).querySelectorAll && toggle.querySelectorAll('span');
      spans && spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
    });
  });

  function highlightActiveSection() {
    const sections = document.querySelectorAll('section[id]');
    let current = '';
    sections.forEach(sec => {
      if (window.scrollY >= sec.offsetTop - 120) current = sec.id;
    });
    links.forEach(l => {
      l.classList.toggle('active', l.dataset.section === current);
    });
  }
}

/* ── Scroll Progress ── */
function initScrollProgress() {
  const bar = document.getElementById('scrollProgress');
  window.addEventListener('scroll', () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = (window.scrollY / max * 100) + '%';
  }, { passive: true });
}

/* ── Typing Effect ── */
function initTyping() {
  const target = document.getElementById('typingTarget');
  if (!target) return;

  const phrases = [
    'immersive interfaces',
    'memorable brands',
    'seamless user experiences',
    'clean, elegant code',
    'visually driven stories',
    'digital solutions that work'
  ];

  let pi = 0, ci = 0, deleting = false;
  const SPEED_TYPE = 75, SPEED_DELETE = 40, PAUSE = 1800;

  function tick() {
    const phrase = phrases[pi];
    if (!deleting) {
      target.textContent = phrase.slice(0, ++ci);
      if (ci === phrase.length) {
        deleting = true;
        setTimeout(tick, PAUSE);
        return;
      }
      setTimeout(tick, SPEED_TYPE);
    } else {
      target.textContent = phrase.slice(0, --ci);
      if (ci === 0) {
        deleting = false;
        pi = (pi + 1) % phrases.length;
        setTimeout(tick, 400);
        return;
      }
      setTimeout(tick, SPEED_DELETE);
    }
  }
  tick();
}

/* ── Scroll Reveal ── */
function initReveal() {
  const els = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');

  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  els.forEach(el => obs.observe(el));
}

/* ── Skill Bars ── */
function initSkillBars() {
  const fills = document.querySelectorAll('.skill-fill');

  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.style.width = e.target.dataset.width + '%';
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.3 });

  fills.forEach(f => obs.observe(f));
}

/* ── Counter Animation ── */
function initCounters() {
  const nums = document.querySelectorAll('.stat-num[data-count]');

  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el    = e.target;
      const target = +el.dataset.count;
      const dur    = 1600;
      const start  = performance.now();

      function step(now) {
        const elapsed = now - start;
        const progress = Math.min(elapsed / dur, 1);
        const ease = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.floor(ease * target);
        if (progress < 1) requestAnimationFrame(step);
        else el.textContent = target;
      }
      requestAnimationFrame(step);
      obs.unobserve(el);
    });
  }, { threshold: 0.5 });

  nums.forEach(n => obs.observe(n));
}

/* ── Project Filter ── */
function initProjectFilter() {
  const btns  = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.project-card');

  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      btns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;
      cards.forEach(card => {
        const cat = card.dataset.category;
        const show = filter === 'all' || cat === filter;
        card.style.transition = 'opacity 0.4s, transform 0.4s';
        if (show) {
          card.style.opacity = '0';
          card.classList.remove('hidden');
          requestAnimationFrame(() => {
            card.style.opacity = '';
          });
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });
}

/* ── Testimonials Slider ── */
function initTestimonials() {
  const track  = document.getElementById('testimonialTrack');
  const dots   = document.querySelectorAll('.testi-dot');
  const prev   = document.getElementById('testiPrev');
  const next   = document.getElementById('testiNext');
  const cards  = document.querySelectorAll('.testimonial-card');
  if (!track) return;

  let idx = 0;
  const total = cards.length;

  function goTo(i) {
    idx = (i + total) % total;
    track.style.transform = `translateX(-${idx * 100}%)`;
    dots.forEach((d, di) => d.classList.toggle('active', di === idx));
  }

  prev && prev.addEventListener('click', () => goTo(idx - 1));
  next && next.addEventListener('click', () => goTo(idx + 1));
  dots.forEach((d, di) => d.addEventListener('click', () => goTo(di)));

  // Auto-advance
  let autoTimer = setInterval(() => goTo(idx + 1), 5000);
  [prev, next].forEach(btn => {
    btn && btn.addEventListener('click', () => {
      clearInterval(autoTimer);
      autoTimer = setInterval(() => goTo(idx + 1), 5000);
    });
  });

  // Touch/Swipe
  let startX = 0;
  track.addEventListener('touchstart', e => { startX = e.touches[0].clientX; }, { passive: true });
  track.addEventListener('touchend', e => {
    const dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 50) goTo(dx > 0 ? idx - 1 : idx + 1);
  });
}

/* ── Contact Form ── */
function initContactForm() {
  const form    = document.getElementById('contactForm');
  const success = document.getElementById('formSuccess');
  if (!form) return;

  function validateEmail(v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v); }

  function check(id, errorId, condition) {
    const field = document.getElementById(id);
    const error = document.getElementById(errorId);
    const group = field.closest('.form-group');
    const valid = condition(field.value.trim());
    group.classList.toggle('has-error', !valid);
    field.classList.toggle('error', !valid);
    return valid;
  }

  form.addEventListener('submit', e => {
    e.preventDefault();
    const v1 = check('cfName',    'nameError',    v => v.length >= 2);
    const v2 = check('cfEmail',   'emailError',   validateEmail);
    const v3 = check('cfSubject', 'subjectError', v => v.length >= 2);
    const v4 = check('cfMessage', 'messageError', v => v.length >= 10);

    if (v1 && v2 && v3 && v4) {
      const btn  = form.querySelector('.form-submit');
      const span = btn.querySelector('.submit-text');
      span.textContent = 'Sending…';
      btn.disabled = true;

      setTimeout(() => {
        form.reset();
        btn.disabled = false;
        span.textContent = 'Send Message';
        success.classList.add('visible');
        setTimeout(() => success.classList.remove('visible'), 5000);
      }, 1400);
    }
  });

  // Live clear errors
  form.querySelectorAll('input, textarea').forEach(el => {
    el.addEventListener('input', () => {
      el.classList.remove('error');
      el.closest('.form-group').classList.remove('has-error');
    });
  });
}

/* ── Back To Top ── */
function initBackTop() {
  const btn = document.getElementById('backTop');
  if (!btn) return;
  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 600);
  }, { passive: true });
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

/* ── Subtle Parallax on Hero Orbs ── */
function initParallax() {
  const orbs = document.querySelectorAll('.hero-orb');
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    orbs.forEach((orb, i) => {
      const factor = i === 0 ? 0.3 : 0.15;
      orb.style.transform = `translateY(${y * factor}px)`;
    });
  }, { passive: true });
}