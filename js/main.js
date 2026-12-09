/**
 * Piyanshu Dolare Portfolio — Main JavaScript
 * Stage 8: Mobile hamburger menu, active nav highlighting, scroll-reveal
 *          with prefers-reduced-motion fallback, smooth scroll, copy email & form UI.
 */

(function () {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /**
   * Mobile navigation drawer toggle with Escape and resize handling.
   */
  function initMobileNav() {
    const toggleBtn = document.getElementById('nav-toggle');
    const navList = document.getElementById('primary-nav');
    if (!toggleBtn || !navList) return;

    function closeMenu() {
      toggleBtn.setAttribute('aria-expanded', 'false');
      navList.classList.remove('is-open');
    }

    function openMenu() {
      toggleBtn.setAttribute('aria-expanded', 'true');
      navList.classList.add('is-open');
    }

    toggleBtn.addEventListener('click', () => {
      const isExpanded = toggleBtn.getAttribute('aria-expanded') === 'true';
      if (isExpanded) {
        closeMenu();
      } else {
        openMenu();
      }
    });

    // Close menu when clicking a navigation link on mobile
    navList.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMenu);
    });

    // Close menu on Escape key
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && navList.classList.contains('is-open')) {
        closeMenu();
        toggleBtn.focus();
      }
    });

    // Ensure menu resets cleanly when resizing to desktop breakpoint
    window.addEventListener('resize', () => {
      if (window.innerWidth >= 768 && navList.classList.contains('is-open')) {
        closeMenu();
      }
    });
  }

  /**
   * Enhance in-page hash links with smooth scrolling respecting reduced motion.
   */
  function initSmoothScroll() {
    const anchorLinks = document.querySelectorAll('a[href^="#"]');

    anchorLinks.forEach((link) => {
      link.addEventListener('click', (event) => {
        const targetId = link.getAttribute('href');
        if (!targetId || targetId === '#') return;

        const targetEl = document.querySelector(targetId);
        if (!targetEl) return;

        event.preventDefault();
        targetEl.scrollIntoView({
          behavior: prefersReducedMotion ? 'auto' : 'smooth',
          block: 'start',
        });

        if (history.pushState) {
          history.pushState(null, '', targetId);
        }
      });
    });
  }

  /**
   * Highlight the navbar link corresponding to the section currently in view.
   */
  function initActiveNavHighlight() {
    const navLinks = Array.from(document.querySelectorAll('.navbar__link[href^="#"]'));
    if (!navLinks.length || !('IntersectionObserver' in window)) return;

    const sectionMap = new Map();
    navLinks.forEach((link) => {
      const id = link.getAttribute('href');
      const section = id ? document.querySelector(id) : null;
      if (section) {
        sectionMap.set(section, link);
      }
    });

    function setActiveLink(activeLink) {
      navLinks.forEach((link) => {
        link.classList.toggle('is-active', link === activeLink);
      });
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const matchedLink = sectionMap.get(entry.target);
            if (matchedLink) {
              setActiveLink(matchedLink);
            }
          }
        });
      },
      {
        rootMargin: '-30% 0px -55% 0px',
        threshold: 0.05,
      }
    );

    sectionMap.forEach((_, section) => observer.observe(section));
  }

  /**
   * Reveal cards and timeline blocks as they enter the viewport.
   * Falls back to immediate visibility when prefers-reduced-motion is enabled.
   */
  function initScrollReveal() {
    const revealEls = document.querySelectorAll('.reveal');
    if (!revealEls.length) return;

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      revealEls.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    revealEls.forEach((el) => observer.observe(el));
  }

  /**
   * Copy-to-clipboard action for email address with accessible button feedback.
   */
  function initCopyEmail() {
    const copyBtn = document.getElementById('copy-email-btn');
    if (!copyBtn) return;

    const originalText = copyBtn.textContent;
    let resetTimer = null;

    copyBtn.addEventListener('click', async () => {
      const value = copyBtn.getAttribute('data-copy');
      if (!value) return;

      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(value);
        } else {
          const tempInput = document.createElement('input');
          tempInput.value = value;
          document.body.appendChild(tempInput);
          tempInput.select();
          document.execCommand('copy');
          document.body.removeChild(tempInput);
        }

        copyBtn.textContent = 'Copied!';
        clearTimeout(resetTimer);
        resetTimer = setTimeout(() => {
          copyBtn.textContent = originalText;
        }, 2000);
      } catch (_err) {
        copyBtn.textContent = 'Copy Failed';
        clearTimeout(resetTimer);
        resetTimer = setTimeout(() => {
          copyBtn.textContent = originalText;
        }, 2000);
      }
    });
  }

  /**
   * Validate contact form fields and open a pre-filled mailto draft.
   */
  function initContactForm() {
    const form = document.getElementById('contact-form');
    const statusEl = document.getElementById('form-status');
    if (!form || !statusEl) return;

    form.addEventListener('submit', (event) => {
      event.preventDefault();

      const name = form.elements.name.value.trim();
      const email = form.elements.email.value.trim();
      const message = form.elements.message.value.trim();

      statusEl.className = 'form-status';

      if (!name || !email || !message) {
        statusEl.textContent = 'Please fill in your name, email, and message.';
        statusEl.classList.add('form-status--error');
        return;
      }

      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(email)) {
        statusEl.textContent = 'Please enter a valid email address.';
        statusEl.classList.add('form-status--error');
        return;
      }

      const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
      const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
      const mailtoUrl = `mailto:piyanshudolare2@gmail.com?subject=${subject}&body=${body}`;

      statusEl.textContent = 'Opening your email app with a pre-filled draft...';
      statusEl.classList.add('form-status--success');
      window.location.href = mailtoUrl;
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    initMobileNav();
    initSmoothScroll();
    initActiveNavHighlight();
    initScrollReveal();
    initCopyEmail();
    initContactForm();
  });
})();
