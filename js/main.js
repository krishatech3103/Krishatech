/* Shared, zero-dependency interactions & instant page-navigation prefetcher. */
document.addEventListener('DOMContentLoaded', () => {
  // 1. Instant Next-Page Prefetcher (fallback for browsers without Speculation Rules)
  const supportsSpeculation = HTMLScriptElement.supports && HTMLScriptElement.supports('speculationrules');
  const saveData = navigator.connection && (navigator.connection.saveData || /2g/.test(navigator.connection.effectiveType || ''));
  if (!supportsSpeculation && !saveData) {
    const prefetched = new Set();
    const prefetchLink = (anchor) => {
      if (!anchor || !anchor.href) return;
      let url;
      try { url = new URL(anchor.href, window.location.origin); } catch (_) { return; }
      if (url.origin !== window.location.origin) return;
      if (url.pathname === window.location.pathname) return;
      const key = url.pathname;
      if (prefetched.has(key)) return;
      prefetched.add(key);
      const link = document.createElement('link');
      link.rel = 'prefetch';
      link.href = key;
      link.as = 'document';
      document.head.appendChild(link);
    };
    document.addEventListener('pointerenter', (e) => {
      if (e.target && e.target.closest) prefetchLink(e.target.closest('a[href]'));
    }, { capture: true, passive: true });
    document.addEventListener('touchstart', (e) => {
      if (e.target && e.target.closest) prefetchLink(e.target.closest('a[href]'));
    }, { passive: true });
    document.addEventListener('focusin', (e) => {
      if (e.target && e.target.closest) prefetchLink(e.target.closest('a[href]'));
    }, { passive: true });
  }

  // 2. Accessible Mobile Navigation Drawer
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

  // 3. Portfolio Filtering
  const filters = document.querySelectorAll('.filter-btn[data-filter]');
  const items = document.querySelectorAll('.portfolio-item[data-type]');
  filters.forEach((button) => button.addEventListener('click', () => {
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
  }));

  // 4. Lightweight Event Tracking
  const track = (name, details) => {
    if (Array.isArray(window.dataLayer)) window.dataLayer.push({ event: name, ...details });
    window.dispatchEvent(new CustomEvent('krisha:track', { detail: { event: name, ...details } }));
  };
  document.querySelectorAll('[data-track]').forEach((element) => element.addEventListener('click', () => {
    element.dataset.track.split(/\s+/).filter(Boolean).forEach((name) => track(name, {
      page: window.location.pathname, label: element.textContent.trim().replace(/\s+/g, ' ')
    }));
  }));

  // 5. WhatsApp Enquiry Preparation Form
  const form = document.getElementById('krisha-contact-form');
  const service = document.getElementById('form-service');
  if (form && service) {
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
        `Hi Krishatech, I’m interested in ${service.value}.`, '',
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
});
