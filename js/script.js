/* Healing Station Ranchi */

'use strict';

/* Sticky Nav Shadow on Scroll*/
(function initNavScroll() {
  const navbar = document.querySelector('.navbar');
  if (!navbar) return;

  const onScroll = () => {
    navbar.classList.toggle('scrolled', window.scrollY > 10);
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();

/* Mobile Nav Toggle  */
(function initMobileNav() {
  const toggle   = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');
  if (!toggle || !navLinks) return;

  const openNav = () => {
    toggle.classList.add('open');
    navLinks.classList.add('open');
    toggle.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  };

  const closeNav = () => {
    toggle.classList.remove('open');
    navLinks.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  };

  toggle.addEventListener('click', () => {
    if (navLinks.classList.contains('open')) closeNav();
    else openNav();
  });

  // Close when a nav link is clicked
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', closeNav);
  });

  // Close on outside click
  document.addEventListener('click', (e) => {
    if (!toggle.contains(e.target) && !navLinks.contains(e.target)) {
      closeNav();
    }
  });

  // Close on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeNav();
  });
})();

/* Active Nav Link  */
(function setActiveNavLink() {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(link => {
    const linkPage = link.getAttribute('href');
    if (linkPage === currentPage) {
      link.classList.add('active');
    }
  });
})();

/*  FAQ Accordion */
(function initFAQ() {
  const faqItems = document.querySelectorAll('.faq-item');
  if (!faqItems.length) return;

  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    if (!question) return;

    question.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');

      // Close all
      faqItems.forEach(i => {
        i.classList.remove('open');
        const q = i.querySelector('.faq-question');
        if (q) q.setAttribute('aria-expanded', 'false');
      });

      // Open clicked (if it was closed)
      if (!isOpen) {
        item.classList.add('open');
        question.setAttribute('aria-expanded', 'true');
      }
    });
  });
})();

/* Scroll to Top Button */
(function initScrollTop() {
  const btn = document.getElementById('scrollTop');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 360);
  }, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
})();

/* Contact Form Submission  */
(function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;

    submitBtn.textContent = 'Sending…';
    submitBtn.disabled = true;

    // Simulate async submission
    setTimeout(() => {
      showFormSuccess();
      form.reset();
      submitBtn.textContent = originalText;
      submitBtn.disabled = false;
    }, 1400);
  });

  function showFormSuccess() {
    let msg = document.getElementById('formSuccess');
    if (!msg) {
      msg = document.createElement('div');
      msg.id = 'formSuccess';
      msg.style.cssText = [
        'background:#A8D5BA',
        'color:#4A4A4A',
        'padding:14px 20px',
        'border-radius:8px',
        'font-size:0.92rem',
        'font-weight:600',
        'margin-top:16px',
        'text-align:center',
        'opacity:0',
        'transition:opacity 0.4s ease'
      ].join(';');
      msg.textContent = '✓ Thank you! We will contact you shortly to confirm your appointment.';
      form.appendChild(msg);
    }

    requestAnimationFrame(() => {
      msg.style.opacity = '1';
      setTimeout(() => { msg.style.opacity = '0'; }, 4500);
    });
  }
})();

/* Appointment Form Submission  */
(function initAppointmentForm() {
  const form = document.getElementById('appointmentForm');
  if (!form) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    const submitBtn = form.querySelector('button[type="submit"]');
    const originalHTML = submitBtn.innerHTML;

    submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Booking...';
    submitBtn.disabled = true;

    // Simulate async submission
    setTimeout(() => {
      showAppointmentSuccess();
      form.reset();
      submitBtn.innerHTML = originalHTML;
      submitBtn.disabled = false;
    }, 1600);
  });

  function showAppointmentSuccess() {
    let msg = document.getElementById('apptSuccess');
    if (!msg) {
      msg = document.createElement('div');
      msg.id = 'apptSuccess';
      msg.style.cssText = [
        'background:linear-gradient(135deg, #A8D5BA 0%, #8BC9A8 100%)',
        'color:#fff',
        'padding:18px 24px',
        'border-radius:12px',
        'font-size:0.95rem',
        'font-weight:600',
        'margin-top:20px',
        'text-align:center',
        'opacity:0',
        'box-shadow:0 4px 16px rgba(109,191,142,0.3)',
        'transition:opacity 0.4s ease, transform 0.4s ease',
        'transform:translateY(10px)'
      ].join(';');
      msg.innerHTML = '<i class="fa-solid fa-circle-check"></i> Appointment request received! We\'ll confirm within 24 hours.';
      form.appendChild(msg);
    }

    requestAnimationFrame(() => {
      msg.style.opacity = '1';
      msg.style.transform = 'translateY(0)';
      setTimeout(() => { 
        msg.style.opacity = '0'; 
        msg.style.transform = 'translateY(-10px)';
      }, 5000);
    });
  }
})();

/* Smooth Scroll for Hash Links*/
(function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = parseInt(
          getComputedStyle(document.documentElement)
            .getPropertyValue('--nav-height')
            .trim()
        ) || 72;

        window.scrollTo({
          top: target.getBoundingClientRect().top + window.scrollY - offset - 12,
          behavior: 'smooth'
        });
      }
    });
  });
})();

/*  Scroll Reveal (lightweight)*/
(function initScrollReveal() {
  const items = document.querySelectorAll(
    '.card, .service-detail-card, .team-card, .condition-card, ' +
    '.testimonial-card, .value-card, .program-card, .gallery-item, ' +
    '.scroll-reveal, .pillar-card, .philosophy-item'
  );

  if (!items.length || !('IntersectionObserver' in window)) return;

  items.forEach(el => {
    if (el.classList.contains('revealed')) return;

    // If element is already in the viewport when the page loads, reveal it
    // immediately — never hide something the user can already see
    const rect = el.getBoundingClientRect();
    const inView = rect.top < window.innerHeight && rect.bottom > 0;
    if (inView) {
      el.classList.add('revealed');
      return;
    }

    el.style.opacity = '0';
    el.style.transform = 'translateY(18px)';
  });

  const observer = new IntersectionObserver((entries) => {
    // Only process elements entering the viewport in this callback batch
    const entering = entries.filter(e => e.isIntersecting);
    entering.forEach((entry, i) => {
      // Stagger within the current batch only; cap at 200ms so nothing waits long
      const delay = Math.min(i * 0.06, 0.2);
      entry.target.style.transition =
        `opacity 0.45s ease ${delay}s, transform 0.45s ease ${delay}s`;
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      entry.target.classList.add('revealed');
      observer.unobserve(entry.target);
    });
  }, {
    threshold: 0.08,
    rootMargin: '0px 0px -20px 0px'
  });

  items.forEach(el => {
    if (!el.classList.contains('revealed')) observer.observe(el);
  });
})();

/* Current Year in Footer*/
(function setYear() {
  const yearEl = document.getElementById('currentYear');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();

/* ── Hero Slider ── */
(function initHeroSlider() {
  const slider  = document.getElementById('heroSlider');
  if (!slider) return;

  const slides  = slider.querySelectorAll('.hero-slide');
  const dots    = slider.querySelectorAll('.hero-dot');
  const prevBtn = slider.querySelector('.hero-arrow--prev');
  const nextBtn = slider.querySelector('.hero-arrow--next');
  if (!slides.length) return;

  let current    = 0;
  let autoTimer  = null;
  const INTERVAL = 5000;

  function goTo(index) {
    slides[current].classList.remove('active');
    dots[current].classList.remove('active');
    dots[current].setAttribute('aria-selected', 'false');

    current = (index + slides.length) % slides.length;

    slides[current].classList.add('active');
    dots[current].classList.add('active');
    dots[current].setAttribute('aria-selected', 'true');
  }

  function startAuto() {
    clearInterval(autoTimer);
    autoTimer = setInterval(() => goTo(current + 1), INTERVAL);
  }

  function resetAuto() {
    startAuto();
  }

  if (nextBtn) nextBtn.addEventListener('click', () => { goTo(current + 1); resetAuto(); });
  if (prevBtn) prevBtn.addEventListener('click', () => { goTo(current - 1); resetAuto(); });

  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => { goTo(i); resetAuto(); });
  });

  // Pause on hover
  slider.addEventListener('mouseenter', () => clearInterval(autoTimer));
  slider.addEventListener('mouseleave', startAuto);

  // Swipe support
  let touchStartX = 0;
  slider.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive: true });
  slider.addEventListener('touchend', e => {
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) { goTo(diff > 0 ? current + 1 : current - 1); resetAuto(); }
  }, { passive: true });

  startAuto();
})();
