/* Shared interactions + Instant In-Memory Page Switcher for 0ms navigation. */
(function () {
  'use strict';

  const loadedScripts = new Set(
    Array.from(document.querySelectorAll('script[src]')).map((s) => new URL(s.src, window.location.origin).pathname)
  );

  function ensureScript(srcPath, initName) {
    if (typeof window[initName] === 'function') {
      window[initName]();
      return;
    }
    if (loadedScripts.has(srcPath)) return;
    loadedScripts.add(srcPath);
    const script = document.createElement('script');
    script.src = `${srcPath}?v=2`;
    script.onload = () => {
      if (typeof window[initName] === 'function') window[initName]();
    };
    document.body.appendChild(script);
  }

  const track = (name, details) => {
    if (Array.isArray(window.dataLayer)) window.dataLayer.push({ event: name, ...details });
    window.dispatchEvent(new CustomEvent('krisha:track', { detail: { event: name, ...details } }));
  };

  const boundNodes = new WeakSet();

  function initPageWidgets() {
    // 1. Portfolio Filtering
    const filters = document.querySelectorAll('.filter-btn[data-filter]');
    const items = document.querySelectorAll('.portfolio-item[data-type]');
    filters.forEach((button) => {
      if (boundNodes.has(button)) return;
      boundNodes.add(button);
      button.addEventListener('click', () => {
        filters.forEach((filter) => {
          filter.classList.toggle('active', filter === button);
          filter.setAttribute('aria-pressed', String(filter === button));
        });
        let count = 0;
        items.forEach((item) => {
          item.hidden = button.dataset.filter !== 'all' && item.dataset.type !== button.dataset.filter;
          if (!item.hidden) count++;
        });
        const empty = document.getElementById('portfolio-empty');
        if (empty) empty.classList.toggle('visible', count === 0);
      });
    });

    // 2. Analytics Click Tracking
    document.querySelectorAll('[data-track]').forEach((element) => {
      if (boundNodes.has(element)) return;
      boundNodes.add(element);
      element.addEventListener('click', () => {
        element.dataset.track.split(/\s+/).filter(Boolean).forEach((name) => track(name, {
          page: window.location.pathname, label: element.textContent.trim().replace(/\s+/g, ' ')
        }));
      });
    });

    // 3. WhatsApp Enquiry Preparation Form
    const form = document.getElementById('krisha-contact-form');
    const service = document.getElementById('form-service');
    if (form && service && !boundNodes.has(form)) {
      boundNodes.add(form);
      const params = new URLSearchParams(window.location.search);
      const planValues = {
        monthly: 'DRM — 1 month (₹599 total per location)',
        'six-months': 'DRM — 6 months (₹3,299 total per location)',
        annual: 'DRM — 1 year (₹6,999 total per location)'
      };
      if (params.get('service') === 'drm') {
        service.value = params.get('intent') === 'demo'
          ? 'DRM Demo / Free Google Maps Check'
          : planValues[params.get('plan')] || planValues.monthly;
      } else if (params.get('service') === 'care') {
        service.value = 'Annual Website Care (₹1,499/year)';
      }

      form.addEventListener('submit', (event) => {
        event.preventDefault();
        const status = document.getElementById('form-status');
        if (!form.checkValidity()) {
          form.reportValidity();
          if (status) {
            status.textContent = 'Please fill in your name, phone number, and business type to continue.';
            status.classList.add('error');
          }
          return;
        }
        if (status) {
          status.textContent = '';
          status.classList.remove('error');
        }
        const value = (id) => { const field = document.getElementById(id); return field ? field.value.trim() : ''; };
        const message = [
          `Hi Krisha Tech, I’m interested in ${service.value}.`, '',
          `Service: ${service.value}`,
          `Name: ${value('form-name')}`,
          `Business: ${value('form-business') || 'Not provided'}`,
          `Phone / WhatsApp: ${value('form-phone')}`,
          `Business type: ${value('form-biztype')}`,
          `Message: ${value('form-msg') || 'Please share the scope, availability and next steps.'}`
        ].join('\n');
        track('contact_form_submit', { page: window.location.pathname, service: service.value });
        window.location.assign(`https://wa.me/917083330914?text=${encodeURIComponent(message)}`);
      });
    }

    // 4. Page-Specific Modules (Category Studio on Home, Audit Builder on /drm/)
    if (document.getElementById('category-panel')) {
      ensureScript('/js/category-studio.js', 'initKrishaCategoryStudio');
    }
    if (document.getElementById('audit-biz-name')) {
      ensureScript('/js/drm-audit.js', 'initKrishaDrmAudit');
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    const menuButton = document.getElementById('menu-toggle');
    const navMenu = document.getElementById('nav-menu');
    const setMenu = (open, restoreFocus = false) => {
      if (!menuButton || !navMenu) return;
      navMenu.classList.toggle('open', open);
      document.body.classList.toggle('nav-open', open);
      menuButton.setAttribute('aria-expanded', String(open));
      menuButton.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
      if (restoreFocus) menuButton.focus();
    };

    if (menuButton && navMenu) {
      menuButton.addEventListener('click', () => setMenu(menuButton.getAttribute('aria-expanded') !== 'true'));
      navMenu.addEventListener('click', (event) => { if (event.target.closest('a')) setMenu(false); });
      document.addEventListener('keydown', (event) => {
        if (menuButton.getAttribute('aria-expanded') !== 'true') return;
        if (event.key === 'Escape') setMenu(false, true);
        if (event.key === 'Tab') {
          const links = Array.from(navMenu.querySelectorAll('a'));
          const first = links[0];
          const last = links[links.length - 1];
          if (event.shiftKey && document.activeElement === first) { event.preventDefault(); menuButton.focus(); }
          else if (!event.shiftKey && document.activeElement === menuButton) { event.preventDefault(); first.focus(); }
          else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); menuButton.focus(); }
          else if (event.shiftKey && document.activeElement === menuButton) { event.preventDefault(); last.focus(); }
        }
      });
      const desktop = window.matchMedia('(min-width: 901px)');
      const resetMenu = () => { if (desktop.matches) setMenu(false); };
      if (desktop.addEventListener) desktop.addEventListener('change', resetMenu);
      else desktop.addListener(resetMenu);
    }

    initPageWidgets();

    // Instant Same-Origin Page Router & Pre-Warmer
    const pageCache = new Map();
    const normalizePath = (pathname) => {
      if (pathname === '/index.html') return '/';
      if (pathname === '/drm' || pathname === '/drm/index.html') return '/drm/';
      if (pathname.endsWith('.html') && pathname.startsWith('/services/')) return pathname.slice(0, -5);
      return pathname;
    };

    pageCache.set(normalizePath(window.location.pathname), document.documentElement.outerHTML);

    const warmRoute = (rawHref) => {
      let url;
      try { url = new URL(rawHref, window.location.origin); } catch (_) { return null; }
      if (url.origin !== window.location.origin) return null;
      const key = normalizePath(url.pathname);
      if (pageCache.has(key)) return pageCache.get(key);
      const promise = fetch(url.pathname, { credentials: 'same-origin' })
        .then((res) => (res.ok ? res.text() : Promise.reject(new Error(String(res.status)))))
        .then((html) => {
          pageCache.set(key, html);
          return html;
        })
        .catch((err) => {
          pageCache.delete(key);
          throw err;
        });
      pageCache.set(key, promise);
      return promise;
    };

    const syncActiveNav = (targetPath) => {
      const normTarget = normalizePath(targetPath);
      document.querySelectorAll('.nav-menu .nav-link').forEach((link) => {
        const linkPath = normalizePath(new URL(link.href, window.location.origin).pathname);
        const active = linkPath === normTarget;
        link.classList.toggle('active', active);
        if (active) link.setAttribute('aria-current', 'page');
        else link.removeAttribute('aria-current');
      });
    };

    let navToken = 0;
    const navigateInstant = async (url, pushHistory = true) => {
      const token = ++navToken;
      setMenu(false);
      try {
        const html = await warmRoute(url.pathname);
        if (!html || token !== navToken) return;
        const doc = new DOMParser().parseFromString(html, 'text/html');
        const nextMain = doc.getElementById('main-content');
        const currMain = document.getElementById('main-content');
        if (!nextMain || !currMain) {
          window.location.assign(url.href);
          return;
        }
        document.title = doc.title || document.title;
        currMain.replaceWith(nextMain);
        if (pushHistory) history.pushState(null, '', url.pathname + url.search + url.hash);
        syncActiveNav(url.pathname);
        initPageWidgets();

        if (url.hash) {
          const anchorEl = document.getElementById(url.hash.slice(1));
          if (anchorEl) {
            anchorEl.scrollIntoView();
            return;
          }
        }
        window.scrollTo(0, 0);
      } catch (_) {
        window.location.assign(url.href);
      }
    };

    document.addEventListener('pointerenter', (e) => {
      const a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
      if (a && !a.target && !a.hasAttribute('download')) warmRoute(a.href);
    }, { capture: true, passive: true });

    document.addEventListener('touchstart', (e) => {
      const a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
      if (a && !a.target && !a.hasAttribute('download')) warmRoute(a.href);
    }, { passive: true });

    document.addEventListener('click', (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
      if (!a || a.target || a.hasAttribute('download')) return;
      const raw = a.getAttribute('href') || '';
      if (!raw || raw.startsWith('#') || raw.startsWith('mailto:') || raw.startsWith('tel:') || raw.startsWith('javascript:')) return;
      let url;
      try { url = new URL(a.href, window.location.origin); } catch (_) { return; }
      if (url.origin !== window.location.origin) return;
      if (/\.(png|jpg|jpeg|webp|pdf|xml|txt|zip)$/i.test(url.pathname)) return;
      if (normalizePath(url.pathname) === normalizePath(window.location.pathname) && url.search === window.location.search) {
        if (url.hash) {
          setMenu(false);
          return;
        }
      }
      e.preventDefault();
      navigateInstant(url, true);
    });

    window.addEventListener('popstate', () => {
      navigateInstant(new URL(window.location.href), false);
    });

    // Silently pre-warm primary navigation pages during browser idle time
    const saveData = navigator.connection && (navigator.connection.saveData || /2g/.test(navigator.connection.effectiveType || ''));
    if (!saveData) {
      const idle = window.requestIdleCallback || ((fn) => setTimeout(fn, 350));
      idle(() => {
        ['/', '/services.html', '/services/digital-reputation-management', '/drm/', '/portfolio.html', '/about.html', '/contact.html']
          .forEach((route) => warmRoute(route));
      });
    }
  });
})();
