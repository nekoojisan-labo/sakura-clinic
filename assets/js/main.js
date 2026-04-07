/**
 * さくらクリニック — main.js
 * Scroll animations, mobile menu, smooth scroll, header effect
 */

(function () {
  'use strict';

  /* ── Scroll-triggered animations ────────────────────────────── */
  const animatedEls = document.querySelectorAll(
    '.animate-fade-up, .animate-fade-left'
  );

  if (animatedEls.length > 0 && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    animatedEls.forEach((el) => observer.observe(el));
  } else {
    // Fallback: show all immediately
    animatedEls.forEach((el) => el.classList.add('is-visible'));
  }

  /* ── Header scroll effect ───────────────────────────────────── */
  const header = document.getElementById('header');
  if (header) {
    const onScroll = () => {
      header.classList.toggle('scrolled', window.scrollY > 20);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ── Mobile menu ─────────────────────────────────────────────── */
  const menuBtn  = document.querySelector('.header__menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');

  if (menuBtn && mobileMenu) {
    const toggleMenu = (open) => {
      menuBtn.classList.toggle('is-open', open);
      mobileMenu.classList.toggle('is-open', open);
      menuBtn.setAttribute('aria-expanded', String(open));
      mobileMenu.setAttribute('aria-hidden', String(!open));
      document.body.style.overflow = open ? 'hidden' : '';
    };

    menuBtn.addEventListener('click', () => {
      const isOpen = menuBtn.classList.contains('is-open');
      toggleMenu(!isOpen);
    });

    // Close on link click
    mobileMenu.querySelectorAll('.mobile-menu__link').forEach((link) => {
      link.addEventListener('click', () => toggleMenu(false));
    });

    // Close on outside click
    document.addEventListener('click', (e) => {
      if (
        menuBtn.classList.contains('is-open') &&
        !menuBtn.contains(e.target) &&
        !mobileMenu.contains(e.target)
      ) {
        toggleMenu(false);
      }
    });

    // Close on Escape
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && menuBtn.classList.contains('is-open')) {
        toggleMenu(false);
        menuBtn.focus();
      }
    });
  }

  /* ── Smooth scroll with header offset ──────────────────────── */
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const id = anchor.getAttribute('href');
      if (id === '#') return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      const headerH = header ? header.offsetHeight : 0;
      const top = target.getBoundingClientRect().top + window.scrollY - headerH - 16;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });

  /* ── Contact form — basic client-side validation ────────────── */
  const form = document.querySelector('.contact-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const name    = form.querySelector('#name');
      const email   = form.querySelector('#email');
      const message = form.querySelector('#message');
      const consent = form.querySelector('.form-check-input');
      let valid = true;

      [name, email, message].forEach((field) => {
        if (!field) return;
        const empty = !field.value.trim();
        field.style.borderColor = empty ? 'var(--color-error)' : '';
        if (empty) valid = false;
      });

      if (email && email.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
        email.style.borderColor = 'var(--color-error)';
        valid = false;
      }

      if (consent && !consent.checked) {
        consent.style.outlineColor = 'var(--color-error)';
        valid = false;
      } else if (consent) {
        consent.style.outlineColor = '';
      }

      if (valid) {
        const btn = form.querySelector('button[type="submit"]');
        if (btn) {
          btn.textContent = '送信しました。ありがとうございます。';
          btn.disabled = true;
          btn.style.background = 'var(--color-teal)';
        }
      }
    });

    // Reset error state on input
    form.querySelectorAll('.form-input').forEach((input) => {
      input.addEventListener('input', () => {
        input.style.borderColor = '';
      });
    });
  }

})();
