/* Devansh Pandey — portfolio scripts
   Loaded from <head> so the saved theme is applied before first paint. */

(function () {
  'use strict';

  var root = document.documentElement;

  /* ---------- theme (runs immediately, before the body renders) ---------- */
  root.classList.add('js');

  var saved = null;
  try { saved = localStorage.getItem('dp-theme'); } catch (e) {}
  if (saved !== 'light' && saved !== 'dark') {
    var prefersLight = window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches;
    saved = prefersLight ? 'light' : 'dark';
  }
  root.setAttribute('data-theme', saved);

  /* ---------- everything that needs the DOM ---------- */
  function init() {
    var toggle = document.getElementById('themeToggle');
    var navToggle = document.getElementById('navToggle');
    var navLinks = document.getElementById('navLinks');
    var avatarImg = document.getElementById('avatarImg');
    var avatarInitials = document.getElementById('avatarInitials');
    var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* ---------- photo fallback: show initials instead of a broken image ---------- */
    if (avatarImg) {
      function showInitials() {
        avatarImg.style.display = 'none';
        if (avatarInitials) avatarInitials.classList.add('show');
      }
      avatarImg.addEventListener('error', showInitials);
      if (avatarImg.complete && avatarImg.naturalWidth === 0) showInitials();
    }

    /* ---------- theme toggle ---------- */
    function syncToggle() {
      if (!toggle) return;
      var isLight = root.getAttribute('data-theme') === 'light';
      toggle.setAttribute('aria-pressed', isLight ? 'false' : 'true');
      toggle.setAttribute('aria-label', isLight ? 'Switch to dark theme' : 'Switch to light theme');
      var meta = document.querySelector('meta[name="theme-color"]');
      if (meta) meta.setAttribute('content', isLight ? '#f6f6fb' : '#08080d');
    }
    syncToggle();

    if (toggle) {
      toggle.addEventListener('click', function () {
        var next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
        root.setAttribute('data-theme', next);
        try { localStorage.setItem('dp-theme', next); } catch (e) {}
        syncToggle();
      });
    }

    /* ---------- mobile nav ---------- */
    if (navToggle && navLinks) {
      navToggle.addEventListener('click', function () {
        var open = navLinks.classList.toggle('open');
        navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
        navToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      });

      navLinks.addEventListener('click', function (e) {
        if (e.target.tagName === 'A') {
          navLinks.classList.remove('open');
          navToggle.setAttribute('aria-expanded', 'false');
          navToggle.setAttribute('aria-label', 'Open menu');
        }
      });

      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && navLinks.classList.contains('open')) {
          navLinks.classList.remove('open');
          navToggle.setAttribute('aria-expanded', 'false');
          navToggle.focus();
        }
      });
    }

    /* ---------- scroll reveal + skill bars ---------- */
    var revealItems = document.querySelectorAll('[data-reveal]');
    if ('IntersectionObserver' in window && !reduceMotion) {
      var revealObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            revealObserver.unobserve(entry.target);
          }
        });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
      revealItems.forEach(function (el) { revealObserver.observe(el); });
    } else {
      revealItems.forEach(function (el) { el.classList.add('in'); });
    }

    /* ---------- active nav link while scrolling ---------- */
    var sections = Array.prototype.slice.call(document.querySelectorAll('main section[id]'));
    var links = Array.prototype.slice.call(document.querySelectorAll('#navLinks a'));
    if ('IntersectionObserver' in window && sections.length) {
      var spy = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var id = entry.target.getAttribute('id');
          links.forEach(function (link) {
            var match = link.getAttribute('href') === '#' + id;
            if (match) link.setAttribute('aria-current', 'true');
            else link.removeAttribute('aria-current');
          });
        });
      }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });
      sections.forEach(function (s) { spy.observe(s); });
    }

    /* ---------- footer year ---------- */
    var yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();