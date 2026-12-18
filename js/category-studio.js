/* Category selection and a transparent website estimate; no decorative animation. */
(function () {
  'use strict';
  const BUSINESS_CATEGORIES = {
    clinic: {
      id: 'clinic',
      name: 'Speciality Clinics & Healthcare',
      tag: 'Healthcare & OPD',
      badge: 'High Conversion for Doctors',
      icon: '🏥',
      color: '#06b6d4',
      headline: 'Build Trust with Patients & Send Appointment Enquiries on WhatsApp',
      description: 'Designed specifically for general physicians, dentists, pediatricians, eye specialists, physiotherapists, diagnostic pathology labs, and healthcare centers.',
      features: [
        '👨‍⚕️ Doctor profile, degrees & credentials showcase',
        '📅 OPD timings & consultation fee transparency',
        '💬 1-tap WhatsApp direct appointment booking',
        '📍 Interactive clinic location & Google directions',
        '⭐ Patient testimonials & review highlights',
        '🛡️ Emergency call dialer with one-tap mobile trigger'
      ],
      pages: ['Home / Clinic Overview', 'Doctor Profile & Specialities', 'Treatments & Services', 'Patient Reviews & FAQ', 'OPD Timings & Schedule', 'Contact & Direction Map'],
      previewTitle: 'Dr. Deshmukh Dental & Implant Clinic',
      previewSub: 'Multi-Speciality Dental Care & Surgery',
      stats: '45+ Monthly Patient Bookings',
      ctaText: 'Get Clinic Website (₹2,999)',
      whatsappMsg: "Hi Krisha Tech, I am interested in the ₹2,999 business website package for my Clinic / Healthcare practice. Please share details!"
    },
    retail: {
      id: 'retail',
      name: 'Retail Stores & Showrooms',
      tag: 'Shops & Showrooms',
      badge: 'Direct WhatsApp Orders',
      icon: '🛍️',
      color: '#f59e0b',
      headline: 'Turn Local Shoppers into Loyal Customers with an Online Catalog',
      description: 'Ideal for clothing boutiques, jewellery stores, electronics & mobile shops, furniture showrooms, hardware stores, and general retail outlets.',
      features: [
        '✨ Interactive product collections & new arrival gallery',
        '📲 Direct "Inquire on WhatsApp" button on each product',
        '🕒 Store operating hours & holiday notifications',
        '🗺️ Store landmark & Google Maps navigation',
        '🎁 Festival offers, discount banners & announcement bar',
        '⭐ Customer reviews & authentic shop photos'
      ],
      pages: ['Home / Store Showcase', 'Product Collections', 'New Arrivals & Offers', 'About Our Store', 'Customer Reviews', 'Visit Us / Contact Map'],
      previewTitle: 'Ambika Fashion & Jewellery Studio',
      previewSub: 'Curated Designer Wear & Accessories',
      stats: '60+ Direct WhatsApp Inquiries',
      ctaText: 'Get Retail Website (₹2,999)',
      whatsappMsg: "Hi Krisha Tech, I am interested in the ₹2,999 website package for my Retail Shop / Showroom. Please share details!"
    },
    cctv: {
      id: 'cctv',
      name: 'CCTV & Security Solutions',
      tag: 'Security & Tech',
      badge: 'Quotation Generator',
      icon: '📹',
      color: '#6366f1',
      headline: 'Showcase Camera Packages & Receive Commercial Quotation Requests',
      description: 'Tailored for CCTV technicians, biometric access contractors, solar installation agencies, and networking specialists.',
      features: [
        '📹 Complete 4, 8 & 16 channel camera package comparison',
        '💡 Quick quote selector with direct WhatsApp pre-filled estimate',
        '🏢 Commercial & residential project photo gallery',
        '🔧 Annual Maintenance Contract (AMC) service plans',
        '🏷️ Authorized brand logos (CP Plus, Hikvision, Dahua)',
        '☎️ Instant emergency technical support dialer'
      ],
      pages: ['Home / Security Overview', 'CCTV Packages & Pricing', 'Commercial Projects & Gallery', 'AMC Maintenance Plans', 'Client Reviews', 'Get Free Quote'],
      previewTitle: 'Smart Shield CCTV & Security Systems',
      previewSub: 'Enterprise & Smart Home Surveillance',
      stats: '35+ Commercial Quote Requests',
      ctaText: 'Get CCTV Website (₹2,999)',
      whatsappMsg: "Hi Krisha Tech, I am interested in the ₹2,999 website package for my CCTV & Security installation business. Please share details!"
    },
    events: {
      id: 'events',
      name: 'Events, Wedding Decor & Catering',
      tag: 'Decor & Celebrations',
      badge: 'Visual Portfolio Focus',
      icon: '🎉',
      color: '#ec4899',
      headline: 'A clear portfolio for your events and wedding work',
      description: 'Built for wedding mandap decorators, floral artists, event planners, banquet halls, birthday decorators, and catering services.',
      features: [
        '📸 Photo galleries categorized by event type',
        '💒 Wedding stage, haldi, mehendi & reception theme showcases',
        '🍽️ Catering menu options & package pricing details',
        '📅 Date availability inquiry on WhatsApp',
        '💬 Video testimonial highlights & customer quotes',
        '📋 Clear breakdown of included decor equipment'
      ],
      pages: ['Home / Grand Showcase', 'Wedding & Reception Decor', 'Birthday & Haldi Themes', 'Catering & Menus', 'Event Gallery', 'Check Date Availability'],
      previewTitle: 'Royal Celebration Events & Mandap',
      previewSub: 'Grand Luxury Weddings & Corporate Events',
      stats: '28+ High-Ticket Event Bookings',
      ctaText: 'Get Event Website (₹2,999)',
      whatsappMsg: "Hi Krisha Tech, I am interested in the ₹2,999 website package for my Events & Decoration business. Please share details!"
    },
    'home-services': {
      id: 'home-services',
      name: 'Home Services & Contractors',
      tag: 'Doorstep & Maintenance',
      badge: 'Fast One-Tap Call',
      icon: '🔧',
      color: '#10b981',
      headline: 'One-Tap Emergency Calling for Doorstep Technicians & Contractors',
      description: 'Built for AC repair technicians, electricians, plumbers, painters, pest control specialists, and civil contractors.',
      features: [
        '📞 Prominent one-tap call button that connects immediately',
        '💰 Transparent rate card for inspection & common fixes',
        '🚚 Rapid on-demand doorstep service & maintenance',
        '⚡ Quick booking form with instant WhatsApp dispatch',
        '⭐ Verified local homeowner ratings and reviews',
        '🛡️ Service warranty badge for peace of mind'
      ],
      pages: ['Home / Fast Dispatch', 'Our Repair Services', 'Transparent Pricing Card', 'Customer Feedback', 'Service Coverage Areas', 'Call / Book Technician'],
      previewTitle: 'Apex Express AC & Electrical Services',
      previewSub: 'Doorstep Repair & Installation • 45 Min Response',
      stats: '75+ Monthly Urgent Service Calls',
      ctaText: 'Get Home Service Website (₹2,999)',
      whatsappMsg: "Hi Krisha Tech, I am interested in the ₹2,999 website package for my Home Services / AC Repair business. Please share details!"
    },
    coaching: {
      id: 'coaching',
      name: 'Coaching Classes & Academies',
      tag: 'Education & Tuitions',
      badge: 'Admission Enquiries',
      icon: '📚',
      color: '#8b5cf6',
      headline: 'Showcase Top Results, Course Curriculum & Fill Your Batches Fast',
      description: 'Ideal for board tuitions (8th-12th, MHT-CET, NEET, JEE), spoken English academies, computer training institutes, and dance & music schools.',
      features: [
        '🏆 Past board exam & competitive exam toppers honor wall',
        '📖 Detailed course syllabus & study material breakdown',
        '⏰ Morning & evening batch timings with seat vacancy indicator',
        '🎓 Qualified faculty credentials & teaching methodology',
        '📝 1-click Free Demo Class registration via WhatsApp',
        '📍 Institute address, classroom photos & directions'
      ],
      pages: ['Home / Academy Overview', 'Courses & Batches', 'Toppers & Results', 'Faculty Profiles', 'Photo Gallery', 'Admission & Demo Class'],
      previewTitle: 'Apex Science & Math Academy',
      previewSub: 'Std 9th to 12th • JEE & NEET Foundation Batch',
      stats: '50+ Free Demo Class Leads',
      ctaText: 'Get Coaching Website (₹2,999)',
      whatsappMsg: "Hi Krisha Tech, I am interested in the ₹2,999 website package for my Coaching Classes / Academy. Please share details!"
    },
    restaurant: {
      id: 'restaurant',
      name: 'Restaurants, Cafes & Bakeries',
      tag: 'Food & Dining',
      badge: '3D Menu & Table Booking',
      icon: '🍽️',
      color: '#f43f5e',
      headline: 'Mouthwatering 3D Menu Showcase & WhatsApp Table Reservations',
      description: 'Crafted for multi-cuisine family restaurants, pure veg thali dining, chic cafes, cloud kitchens, and bakeries.',
      features: [
        '🍕 Beautiful digital menu categorized by Starters, Mains & Desserts',
        '🍷 Chef special recommendation cards with dietary badges',
        '🪑 WhatsApp 1-tap table reservation & party inquiry',
        '🛵 Direct links to Zomato & Swiggy delivery profiles',
        '📸 Ambiance and interior photo gallery',
        '🗺️ Location with parking info and operating hours'
      ],
      pages: ['Home / Dining Experience', 'Complete Food Menu', 'Chef Specials', 'Ambiance Gallery', 'Customer Reviews', 'Reserve Table / Directions'],
      previewTitle: 'The Spice Garden Family Dining',
      previewSub: 'Artisanal Dining & Multi-Cuisine Gourmet',
      stats: '90+ Table Inquiries & Menu Views',
      ctaText: 'Get Restaurant Website (₹2,999)',
      whatsappMsg: "Hi Krisha Tech, I am interested in the ₹2,999 website package for my Restaurant / Cafe business. Please share details!"
    },
    auto: {
      id: 'auto',
      name: 'Automobile Garages & Detailing',
      tag: 'Auto Care & Workshop',
      badge: 'Service Booking',
      icon: '🚗',
      color: '#eab308',
      headline: 'Professional Workshop Presence with Doorstep Pickup Booking',
      description: 'Ideal for multi-brand car workshops, two-wheeler service centers, ceramic coating & detailing studios, and tyre alignment shops.',
      features: [
        '🛞 Periodic maintenance package comparison (Basic, Standard, Deep)',
        '✨ Ceramic coating, PPF & interior spa showcase with before/after photos',
        '🚗 Free doorstep vehicle pickup & drop inquiry via WhatsApp',
        '🛠️ Genuine spare parts guarantee & transparent estimate policy',
        '⭐ Customer vehicle handover stories and testimonials',
        '📍 Workshop location with easy drive-in map directions'
      ],
      pages: ['Home / Workshop Tour', 'Service Packages & Pricing', 'Car Detailing & PPF', 'Customer Testimonials', 'Spare Parts Quality', 'Book Vehicle Pickup'],
      previewTitle: 'Torque Auto Care & Detailing Studio',
      previewSub: 'Multi-Brand Car Service & Ceramic Detailing',
      stats: '40+ Vehicle Service Bookings',
      ctaText: 'Get Auto Care Website (₹2,999)',
      whatsappMsg: "Hi Krisha Tech, I am interested in the ₹2,999 website package for my Automobile Garage / Detailing business. Please share details!"
    }
  };
  const tabs = Array.from(document.querySelectorAll('[data-category]'));
  const panel = document.getElementById('category-panel');
  const clean = (text) => text.replace(/^[^A-Za-z0-9₹]+/u, '');
  function selectCategory(tab) {
    const category = BUSINESS_CATEGORIES[tab.dataset.category];
    if (!category || !panel) return;
    tabs.forEach((other) => {
      const active = other === tab;
      other.classList.toggle('active', active);
      other.setAttribute('aria-selected', String(active));
      other.tabIndex = active ? 0 : -1;
    });
    panel.setAttribute('aria-labelledby', tab.id);
    document.getElementById('studio-cat-headline').textContent = category.headline;
    document.getElementById('studio-cat-desc').textContent = category.description;
    const fillList = (id, values) => {
      const list = document.getElementById(id);
      list.replaceChildren(...values.map((text) => {
        const item = document.createElement('li');
        item.textContent = clean(text);
        return item;
      }));
    };
    fillList('studio-cat-features', category.features);
    fillList('studio-cat-pages', category.pages);
    const cta = document.getElementById('studio-cat-cta');
    cta.textContent = category.ctaText;
    cta.href = `https://wa.me/917083330914?text=${encodeURIComponent(category.whatsappMsg)}`;
  }
  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => selectCategory(tab));
    tab.addEventListener('keydown', (event) => {
      let next;
      if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
      if (event.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length;
      if (event.key === 'Home') next = 0;
      if (event.key === 'End') next = tabs.length - 1;
      if (next !== undefined) {
        event.preventDefault();
        selectCategory(tabs[next]);
        tabs[next].focus();
      }
    });
  });
  if (tabs.length) selectCategory(tabs[0]);

  const domain = document.getElementById('calc-domain-toggle');
  const care = document.getElementById('calc-amc-toggle');
  const setup = document.getElementById('calc-seo-toggle');
  if (!domain || !care || !setup) return;
  const format = (value) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(value);
  const calculate = () => {
    const initial = 2999 + (domain.checked ? 899 : 0) + (setup.checked ? 499 : 0);
    document.getElementById('calc-total-price').textContent = format(initial);
    const recurring = care.checked ? 'Optional website care: ₹1,499/year.' : 'No annual care selected.';
    document.getElementById('calc-recurring-price').textContent = recurring + ' Domain renewals are separate.';
    const details = [
      'Hi Krishatech, please confirm this website estimate:',
      'Business website (5–6 pages): ₹2,999',
      domain.checked ? 'Domain registration: indicative ₹899 first year, subject to availability' : 'I have my own domain',
      setup.checked ? 'Google Business Profile setup guidance: ₹499' : '',
      `Initial setup estimate: ${format(initial)}`,
      recurring,
      'Please confirm domain renewal costs, scope and next steps.'
    ].filter(Boolean).join('\n');
    document.getElementById('calc-whatsapp-btn').href = `https://wa.me/917083330914?text=${encodeURIComponent(details)}`;
  };
  [domain, care, setup].forEach((input) => input.addEventListener('change', calculate));
  calculate();
})();
