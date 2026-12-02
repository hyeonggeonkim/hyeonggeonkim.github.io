/* Ed (Hyeonggeon) Kim — portfolio behaviour
   1. marks the document as script-enabled (the stylesheet uses this for the phone menu)
   2. keeps --header-h / --tabs-h in sync with the real heights of the sticky header and Research tab bar
   3. the phone menu (open / close)
   4. the Research page filter tabs
   No dependencies. */
(function () {
  'use strict';

  var root = document.documentElement;
  root.classList.add('js');

  function ready(fn) {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', fn);
    } else {
      fn();
    }
  }

  // If anything below fails, drop the "js" marker again: the stylesheet then shows the plain,
  // always-visible navigation and every Research section, so the site stays fully usable.
  ready(function () {
    try {
      init();
    } catch (error) {
      root.classList.remove('js');
      if (window.console && console.error) console.error(error);
    }
  });

  function init() {
    var header = document.querySelector('.site-header');
    if (!header) return;

    /* ---- 2. sticky heights ---- */
    var tabsBar = document.querySelector('.tabs');
    function syncHeights() {
      root.style.setProperty('--header-h', header.offsetHeight + 'px');
      // 0 while the bar is hidden (phone layout); the stylesheet does not use the value there
      if (tabsBar) root.style.setProperty('--tabs-h', Math.round(tabsBar.getBoundingClientRect().height) + 'px');
    }
    syncHeights();
    window.addEventListener('resize', syncHeights);
    window.addEventListener('load', syncHeights);
    if (typeof ResizeObserver === 'function') {
      var observer = new ResizeObserver(syncHeights);
      observer.observe(header);
      if (tabsBar) observer.observe(tabsBar);
    }
    if (document.fonts && document.fonts.ready && document.fonts.ready.then) {
      document.fonts.ready.then(syncHeights);
    }

    /* ---- 3. phone menu ---- */
    var toggle = header.querySelector('.menu-toggle');
    var menu = header.querySelector('.site-menu');
    if (toggle && menu) {
      toggle.hidden = false;   // the button ships hidden so that it never shows as a dead control without this script
      var behind = document.querySelectorAll('.site-main, .site-footer');
      var setOpen = function (open) {
        var wasOpen = header.classList.contains('is-open');
        var focusWasInside = wasOpen && !open && menu.contains(document.activeElement);
        header.classList.toggle('is-open', open);
        toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
        // while the sheet covers the page, keep keyboard focus and screen readers out of what is behind it
        for (var i = 0; i < behind.length; i++) behind[i].inert = open;
        if (focusWasInside) toggle.focus({ preventScroll: true });
      };
      toggle.addEventListener('click', function () {
        setOpen(!header.classList.contains('is-open'));
      });
      // a tap on the dimmed backdrop or on any link closes the sheet; taps on the sheet itself do not
      menu.addEventListener('click', function (event) {
        var link = event.target.closest ? event.target.closest('a') : null;
        if (event.target === menu || link) setOpen(false);
      });
      document.addEventListener('keydown', function (event) {
        if ((event.key === 'Escape' || event.key === 'Esc') && header.classList.contains('is-open')) {
          setOpen(false);
        }
      });
      // browsers without "inert": close the sheet as soon as keyboard focus moves on into the page
      header.addEventListener('focusout', function (event) {
        if (event.relatedTarget && !header.contains(event.relatedTarget)) setOpen(false);
      });
      // never leave the sheet open when the layout switches to the wide version...
      if (window.matchMedia) {
        var wide = window.matchMedia('(min-width: 760px)');
        var onChange = function (event) { if (event.matches) setOpen(false); };
        if (wide.addEventListener) wide.addEventListener('change', onChange);
        else if (wide.addListener) wide.addListener(onChange);
      }
      // ...or when the page comes back from the browser's back/forward cache
      window.addEventListener('pageshow', function (event) { if (event.persisted) setOpen(false); });
    }

    /* ---- 4. Research filter ---- */
    var panel = document.querySelector('.research');
    var tabs = Array.prototype.slice.call(document.querySelectorAll('.tab[data-filter]'));
    if (panel && tabs.length) {
      // the numbers next to the tab labels are counted from the cards on the page, so they stay right when entries are added
      tabs.forEach(function (tab) {
        var name = tab.getAttribute('data-filter');
        var badge = tab.querySelector('.tab__count');
        var scope = name === 'all' ? panel : panel.querySelector('[data-section="' + name + '"]');
        if (badge && scope) badge.textContent = String(scope.querySelectorAll('article').length);
      });

      var setFilter = function (name) {
        panel.setAttribute('data-show', name);
        tabs.forEach(function (tab) {
          var on = tab.getAttribute('data-filter') === name;
          tab.classList.toggle('is-active', on);
          if (on) tab.setAttribute('aria-current', 'true');
          else tab.removeAttribute('aria-current');
        });
      };
      if (location.hash === "#side-projects") setFilter("side-projects");
      tabs.forEach(function (tab) {
        tab.addEventListener('click', function (event) {
          event.preventDefault();
          setFilter(tab.getAttribute('data-filter'));
          window.scrollTo(0, 0);
        });
      });
    }
  }
})();
