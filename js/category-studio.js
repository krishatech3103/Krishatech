/* Website examples and an itemised estimate. */
(() => {
  'use strict';

  const pages = {
    general: 'Home, services, photos, about us and contact.',
    retail: 'Home, collections, new arrivals, offers, about the shop and directions.',
    solar: 'Home, solar systems, installation, projects, FAQs and quote enquiry.',
    cctv: 'Home, camera packages, installations, maintenance, FAQs and quote enquiry.',
    events: 'Home, wedding decor, other events, gallery, packages and availability.',
    'home-services': 'Home, repair services, rates, areas served and booking enquiries.',
    clinic: 'Home, doctor profiles, treatments, OPD timings, FAQs and directions.',
    coaching: 'Home, courses, batch timings, faculty, results and admission enquiries.',
    restaurant: 'Home, menu, specials, photos, opening times and table enquiries.',
    auto: 'Home, repairs, service packages, workshop photos and booking enquiries.'
  };
  const type = document.getElementById('business-type');
  const domain = document.getElementById('calc-domain-toggle');
  const care = document.getElementById('calc-amc-toggle');
  const setup = document.getElementById('calc-seo-toggle');
  const recurring = document.getElementById('calc-recurring-price');
  const format = value => '₹' + value.toLocaleString('en-IN');

  function update() {
    document.getElementById('suggested-pages').textContent = pages[type.value];
    const total = 2999 + (domain.checked ? Number(domain.value) : 0) + (setup.checked ? Number(setup.value) : 0);
    document.getElementById('calc-total-price').textContent = format(total);
    recurring.hidden = !care.checked;
    recurring.textContent = care.checked ? 'Plus ' + format(Number(care.value)) + ' a year for website care.' : '';

    const request = [
      'Hi Krisha Tech, please confirm my website estimate.',
      type.value !== 'general' && 'Business type: ' + type.selectedOptions[0].textContent,
      '5–6 page website: ₹2,999',
      domain.checked && 'First-year domain estimate: ' + format(Number(domain.value)),
      setup.checked && 'Profile setup help: ' + format(Number(setup.value)),
      'One-time estimate: ' + format(total),
      recurring.textContent,
      domain.checked && 'Please confirm domain availability and renewal charges.'
    ].filter(Boolean).join('\n');
    document.getElementById('calc-whatsapp-btn').href = 'https://wa.me/917083330914?text=' + encodeURIComponent(request);
  }

  document.getElementById('calculator').addEventListener('change', update);
  type.addEventListener('change', update);
  window.addEventListener('pageshow', update);
  function openSection() {
    if (location.hash === '#categories' || location.hash === '#website-care') {
      document.getElementById(location.hash.slice(1)).open = true;
    }
  }
  window.addEventListener('hashchange', openSection);
  openSection();
  update();
})();
