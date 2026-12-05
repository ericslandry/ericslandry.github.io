(function () {
  'use strict';

  var root = document.documentElement;
  root.classList.add('js');

  /* ------------------------------------------------------------------------
     Theme Toggle
     ------------------------------------------------------------------------ */
  var themeToggle = document.getElementById('theme-toggle');

  function getCurrentTheme() {
    return root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  }

  function applyTheme(theme, persist) {
    root.setAttribute('data-theme', theme);
    if (themeToggle) {
      var nextLabel = theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme';
      themeToggle.setAttribute('aria-label', nextLabel);
      themeToggle.setAttribute('title', nextLabel);
    }
    if (persist) {
      try {
        localStorage.setItem('theme', theme);
      } catch (e) {}
    }
  }

  applyTheme(getCurrentTheme(), false);

  if (themeToggle) {
    themeToggle.addEventListener('click', function () {
      var next = getCurrentTheme() === 'dark' ? 'light' : 'dark';
      applyTheme(next, true);
    });
  }

  if (window.matchMedia) {
    var mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    var onSystemChange = function (event) {
      try {
        if (!localStorage.getItem('theme')) {
          applyTheme(event.matches ? 'dark' : 'light', false);
        }
      } catch (e) {}
    };
    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener('change', onSystemChange);
    }
  }

  /* ------------------------------------------------------------------------
     Mobile Navigation
     ------------------------------------------------------------------------ */
  var menuToggle = document.getElementById('menu-toggle');
  var mobileNav = document.getElementById('mobile-nav');

  function closeMobileMenu() {
    if (!menuToggle || !mobileNav) return;
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open navigation menu');
    mobileNav.hidden = true;
  }

  if (menuToggle && mobileNav) {
    menuToggle.addEventListener('click', function () {
      var isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', String(!isOpen));
      menuToggle.setAttribute('aria-label', isOpen ? 'Open navigation menu' : 'Close navigation menu');
      mobileNav.hidden = isOpen;
    });

    mobileNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', closeMobileMenu);
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') {
        closeMobileMenu();
      }
    });
  }

  /* ------------------------------------------------------------------------
     Category Filter Tabs (Experience & Blog)
     ------------------------------------------------------------------------ */
  var filterTabs = Array.prototype.slice.call(document.querySelectorAll('.filter-tab'));
  var filterItems = Array.prototype.slice.call(document.querySelectorAll('[data-category]'));

  function setActiveFilter(filterValue) {
    filterTabs.forEach(function (tab) {
      var isMatch = tab.getAttribute('data-filter') === filterValue;
      tab.classList.toggle('is-active', isMatch);
      tab.setAttribute('aria-selected', String(isMatch));
    });

    filterItems.forEach(function (item) {
      var categories = (item.getAttribute('data-category') || '').split(/\s+/);
      var show = filterValue === 'all' || categories.indexOf(filterValue) !== -1;
      item.hidden = !show;
      if (show) {
        item.classList.add('is-visible');
      }
    });
  }

  filterTabs.forEach(function (tab, index) {
    tab.addEventListener('click', function () {
      setActiveFilter(tab.getAttribute('data-filter'));
    });

    tab.addEventListener('keydown', function (event) {
      var targetIndex = null;
      if (event.key === 'ArrowRight') {
        targetIndex = (index + 1) % filterTabs.length;
      } else if (event.key === 'ArrowLeft') {
        targetIndex = (index - 1 + filterTabs.length) % filterTabs.length;
      }
      if (targetIndex !== null) {
        event.preventDefault();
        filterTabs[targetIndex].focus();
        setActiveFilter(filterTabs[targetIndex].getAttribute('data-filter'));
      }
    });
  });

  /* ------------------------------------------------------------------------
     Scroll Reveal
     ------------------------------------------------------------------------ */
  var revealElements = document.querySelectorAll('.reveal');
  var prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if ('IntersectionObserver' in window && !prefersReducedMotion) {
    var revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -20px 0px' }
    );

    revealElements.forEach(function (el) {
      revealObserver.observe(el);
    });
  } else {
    revealElements.forEach(function (el) {
      el.classList.add('is-visible');
    });
  }

  /* ------------------------------------------------------------------------
     Dynamic Copyright Year
     ------------------------------------------------------------------------ */
  var yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
