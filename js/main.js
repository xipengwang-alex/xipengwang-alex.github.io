(function () {
  'use strict';

  function getStoredTheme() {
    try {
      var val = localStorage.getItem('theme');
      return val === 'dark' || val === 'light' ? val : null;
    } catch (e) {
      return null;
    }
  }

  function saveTheme(theme) {
    try {
      localStorage.setItem('theme', theme);
    } catch (e) {
      // Ignore storage errors in privacy-restricted browsing modes.
    }
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    document.documentElement.setAttribute('data-bs-theme', theme);

    var btn = document.getElementById('theme-toggle');
    if (btn) {
      var isDark = theme === 'dark';
      btn.setAttribute('aria-pressed', String(isDark));
      btn.setAttribute(
        'aria-label',
        isDark ? 'Switch to light mode' : 'Switch to dark mode'
      );
    }
  }

  function initThemeToggle() {
    var current = document.documentElement.getAttribute('data-theme') || 'light';
    applyTheme(current);

    var btn = document.getElementById('theme-toggle');
    if (btn) {
      btn.addEventListener('click', function () {
        var active = document.documentElement.getAttribute('data-theme') === 'dark'
          ? 'dark'
          : 'light';
        var next = active === 'dark' ? 'light' : 'dark';
        saveTheme(next);
        applyTheme(next);
      });
    }

    if (window.matchMedia) {
      var media = window.matchMedia('(prefers-color-scheme: dark)');
      var onChange = function (event) {
        if (!getStoredTheme()) {
          applyTheme(event.matches ? 'dark' : 'light');
        }
      };
      if (typeof media.addEventListener === 'function') {
        media.addEventListener('change', onChange);
      } else if (typeof media.addListener === 'function') {
        media.addListener(onChange);
      }
    }
  }

  function initProjectFilters() {
    var filterBar = document.querySelector('[data-project-filters]');
    if (!filterBar) {
      return;
    }

    var buttons = Array.prototype.slice.call(
      filterBar.querySelectorAll('[data-filter]')
    );
    var cards = Array.prototype.slice.call(
      document.querySelectorAll('[data-project-card]')
    );
    var countEl = filterBar.querySelector('[data-project-count]');
    var emptyEl = document.querySelector('[data-project-empty]');
    var resetBtn = document.querySelector('[data-filter-reset]');

    if (!buttons.length || !cards.length) {
      return;
    }

    // Reveal progressive-enhancement filter UI once JS is active.
    filterBar.removeAttribute('hidden');

    function updateUrlParam(tag) {
      if (!window.history || typeof window.history.replaceState !== 'function') {
        return;
      }
      try {
        var url = new URL(window.location.href);
        if (tag === 'all') {
          url.searchParams.delete('tag');
        } else {
          url.searchParams.set('tag', tag);
        }
        window.history.replaceState({}, '', url.toString());
      } catch (e) {
        // Ignore URL API issues on unsupported schemes.
      }
    }

    function applyFilter(selectedTag, syncUrl) {
      var normalized = (selectedTag || 'all').toLowerCase().trim();
      var visibleCount = 0;

      cards.forEach(function (card) {
        var rawLabels = card.getAttribute('data-labels') || '';
        var labels = rawLabels
          .split('|')
          .map(function (s) { return s.trim().toLowerCase(); })
          .filter(Boolean);
        var match = normalized === 'all' || labels.indexOf(normalized) !== -1;

        if (match) {
          card.removeAttribute('hidden');
          visibleCount += 1;
        } else {
          card.setAttribute('hidden', '');
        }
      });

      buttons.forEach(function (btn) {
        var btnTag = (btn.getAttribute('data-filter') || '').toLowerCase();
        var isActive = btnTag === normalized;
        btn.classList.toggle('active', isActive);
        btn.setAttribute('aria-pressed', String(isActive));
      });

      if (countEl) {
        var noun = cards.length === 1 ? 'project' : 'projects';
        countEl.textContent =
          'Showing ' + visibleCount + ' of ' + cards.length + ' ' + noun;
      }

      if (emptyEl) {
        if (visibleCount === 0) {
          emptyEl.removeAttribute('hidden');
        } else {
          emptyEl.setAttribute('hidden', '');
        }
      }

      if (syncUrl) {
        updateUrlParam(normalized);
      }
    }

    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var tag = btn.getAttribute('data-filter') || 'all';
        applyFilter(tag, true);
      });
    });

    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        applyFilter('all', true);
      });
    }

    // Apply initial ?tag= query parameter if provided.
    try {
      var params = new URLSearchParams(window.location.search);
      var initialTag = params.get('tag');
      if (initialTag) {
        applyFilter(initialTag, false);
      }
    } catch (e) {
      // Ignore query parsing errors.
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    initThemeToggle();
    initProjectFilters();
  });
})();
