/* Pages are complete HTML documents, so normal links retain browser history and metadata. */
(() => {
  'use strict';

  // Keep bookmarks for sections moved off the home and services pages working.
  const { pathname, hash } = window.location;
  if (pathname === '/' || pathname === '/index.html') {
    if (hash === '#pricing') return location.replace('/services/digital-reputation-management#plans');
    if (hash === '#categories' || hash === '#calculator') return location.replace('/services.html' + hash);
  }
  if (/^\/services(?:\.html)?$/.test(pathname) && hash === '#drm') {
    return location.replace('/services/digital-reputation-management');
  }

  const toggle = document.getElementById('menu-toggle');
  const menu = document.getElementById('nav-menu');
  const header = toggle.closest('header');
  header.classList.add('has-menu');

  function showMenu(open) {
    menu.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }

  toggle.addEventListener('click', () => {
    const open = !menu.classList.contains('open');
    showMenu(open);
    if (open) menu.querySelector('a').focus({ preventScroll: true });
  });
  menu.addEventListener('click', () => showMenu(false));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.classList.contains('open')) {
      showMenu(false);
      toggle.focus();
    }
  });
  function closeOutside(event) {
    if (menu.classList.contains('open') && !header.contains(event.target)) showMenu(false);
  }
  document.addEventListener('focusin', closeOutside);
  document.addEventListener('pointerdown', closeOutside);
  window.matchMedia('(min-width: 901px)').addEventListener('change', () => showMenu(false));
  window.addEventListener('pagehide', () => showMenu(false));

  function track(name, label) {
    const detail = { event: name, page: location.pathname, label };
    if (Array.isArray(window.dataLayer)) window.dataLayer.push(detail);
    window.dispatchEvent(new CustomEvent('krisha:track', { detail }));
  }
  document.addEventListener('click', event => {
    const link = event.target.closest('[data-track]');
    if (link) track(link.dataset.track, link.textContent.trim());
  });

  const contact = document.getElementById('krisha-contact-form');
  if (contact) {
    const service = document.getElementById('form-service');
    const params = new URLSearchParams(location.search);
    const chosen = params.get('service') === 'drm'
      ? (params.get('intent') === 'demo' ? 'demo' : params.get('plan') || 'monthly')
      : params.get('service');
    if (Array.from(service.options).some(option => option.value === chosen)) service.value = chosen;

    contact.addEventListener('submit', event => {
      event.preventDefault();
      const name = service.selectedOptions[0].textContent.replaceAll(' · ', ', ');
      const message = document.getElementById('form-msg').value.trim();
      const url = new URL(contact.action);
      url.searchParams.set('text', ['Hi Krisha Tech, I would like to enquire about ' + name + '.', message].filter(Boolean).join('\n'));
      track('contact_form_submit', name);
      location.assign(url);
    });
  }
})();
