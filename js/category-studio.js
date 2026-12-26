/* Category selection and transparent website estimate — sentence case, zero filler (SKILL.md). */
(function () {
  'use strict';
  const BUSINESS_CATEGORIES = {
    clinic: {
      headline: 'A clear, welcoming website for your clinic',
      description: 'Help patients check doctor qualifications, treatments, OPD timings, and clinic directions before they visit.',
      features: [
        'Doctor profile, degrees and clinical credentials',
        'OPD schedule and consultation details',
        'One-tap WhatsApp appointment enquiries',
        'Google Maps location and landmark directions',
        'Patient feedback and common treatment FAQs',
        'Direct emergency phone call button on mobile'
      ],
      pages: ['Clinic overview', 'Doctor profile & specialities', 'Treatments & services', 'Patient FAQs', 'OPD timings & schedule', 'Contact & location map'],
      ctaText: 'Discuss a clinic website (₹2,999)',
      whatsappMsg: 'Hi Krisha Tech, I am interested in the ₹2,999 business website package for my clinic. Please share details.'
    },
    retail: {
      headline: 'Show your collections and bring local shoppers to your store',
      description: 'Built for clothing boutiques, jewellery showrooms, electronics shops, furniture stores, and retail outlets.',
      features: [
        'Organized product collections and new arrivals gallery',
        'Direct WhatsApp product enquiry button',
        'Opening hours and seasonal timing updates',
        'Store landmark and Google Maps navigation',
        'Festival offers and announcement banner',
        'Authentic store photos and customer reviews'
      ],
      pages: ['Store showcase', 'Product collections', 'New arrivals & offers', 'About our store', 'Customer reviews', 'Visit us & map'],
      ctaText: 'Discuss a retail website (₹2,999)',
      whatsappMsg: 'Hi Krisha Tech, I am interested in the ₹2,999 website package for my retail shop / showroom. Please share details.'
    },
    cctv: {
      headline: 'Present camera packages clearly and receive quote requests',
      description: 'Tailored for CCTV installers, biometric access technicians, solar agencies, and networking contractors.',
      features: [
        '4, 8 and 16 channel camera package comparisons',
        'Quick quote request pre-filled for WhatsApp',
        'Commercial and residential installation gallery',
        'Annual maintenance contract (AMC) plan details',
        'Supported hardware brands and warranty notes',
        'Direct technical support phone dialer'
      ],
      pages: ['Security overview', 'CCTV packages & pricing', 'Installation gallery', 'AMC maintenance plans', 'Client feedback', 'Request a quote'],
      ctaText: 'Discuss a CCTV website (₹2,999)',
      whatsappMsg: 'Hi Krisha Tech, I am interested in the ₹2,999 website package for my CCTV & security business. Please share details.'
    },
    events: {
      headline: 'A visual portfolio for weddings, decor and catering',
      description: 'Designed for wedding decorators, event planners, banquet halls, floral artists, and catering teams.',
      features: [
        'Photo galleries grouped by ceremony and theme',
        'Stage, haldi, mehendi and reception showcases',
        'Catering menu options and package inclusions',
        'Event date availability enquiry on WhatsApp',
        'Client stories and event highlights',
        'Clear breakdown of included decor and sound setup'
      ],
      pages: ['Portfolio showcase', 'Wedding & reception decor', 'Haldi & celebration themes', 'Catering & menus', 'Event photo gallery', 'Check date availability'],
      ctaText: 'Discuss an events website (₹2,999)',
      whatsappMsg: 'Hi Krisha Tech, I am interested in the ₹2,999 website package for my events & decoration business. Please share details.'
    },
    'home-services': {
      headline: 'Fast mobile calling and clear rate cards for doorstep services',
      description: 'Built for AC technicians, electricians, plumbers, painters, pest control teams, and local contractors.',
      features: [
        'Prominent one-tap call button for urgent repairs',
        'Transparent inspection and common repair rate card',
        'Clear list of covered neighbourhoods and areas',
        'Quick WhatsApp service booking with address details',
        'Local homeowner reviews and completed work photos',
        'Service warranty and safety commitments'
      ],
      pages: ['Fast service dispatch', 'Repair & installation services', 'Standard rate card', 'Customer reviews', 'Areas we serve', 'Book a technician'],
      ctaText: 'Discuss a home services website (₹2,999)',
      whatsappMsg: 'Hi Krisha Tech, I am interested in the ₹2,999 website package for my home services business. Please share details.'
    },
    coaching: {
      headline: 'Share batch timings, syllabus and results with parents and students',
      description: 'Ideal for school and board tuitions, CET/NEET/JEE coaching, language classes, computer institutes, and academies.',
      features: [
        'Board and competitive exam results showcase',
        'Course syllabus and batch schedule breakdown',
        'Morning and evening batch availability',
        'Faculty qualifications and teaching approach',
        'One-tap free demo class registration on WhatsApp',
        'Classroom photos and institute directions'
      ],
      pages: ['Academy overview', 'Courses & batch timings', 'Student results', 'Faculty profiles', 'Classroom gallery', 'Book a demo class'],
      ctaText: 'Discuss a coaching website (₹2,999)',
      whatsappMsg: 'Hi Krisha Tech, I am interested in the ₹2,999 website package for my coaching institute. Please share details.'
    },
    restaurant: {
      headline: 'A mobile-friendly menu and easy table enquiries for diners',
      description: 'Crafted for family restaurants, pure-veg dining halls, cafes, lodges, cloud kitchens, and bakeries.',
      features: [
        'Clean digital menu organized by starters, mains and specials',
        'House specialities with clear dietary labels',
        'One-tap WhatsApp table reservation and group enquiries',
        'Direct links to delivery platforms where applicable',
        'Dining room and food photography gallery',
        'Google Maps directions, parking notes and timings'
      ],
      pages: ['Dining overview', 'Full food menu', 'Chef & house specials', 'Ambiance gallery', 'Guest reviews', 'Table enquiry & map'],
      ctaText: 'Discuss a restaurant website (₹2,999)',
      whatsappMsg: 'Hi Krisha Tech, I am interested in the ₹2,999 website package for my restaurant / cafe. Please share details.'
    },
    auto: {
      headline: 'Show workshop packages and simplify service bookings',
      description: 'Built for multi-brand car garages, two-wheeler workshops, ceramic detailing studios, and tyre centers.',
      features: [
        'Periodic service package comparisons',
        'Detailing, coating and repair before/after gallery',
        'Vehicle pickup and service slot enquiry via WhatsApp',
        'Spare parts and transparent estimate policy',
        'Customer handover photos and reviews',
        'Workshop map link for easy drive-in navigation'
      ],
      pages: ['Workshop overview', 'Service packages', 'Detailing & repairs', 'Customer reviews', 'Parts & quality', 'Book a service slot'],
      ctaText: 'Discuss an automotive website (₹2,999)',
      whatsappMsg: 'Hi Krisha Tech, I am interested in the ₹2,999 website package for my garage / detailing studio. Please share details.'
    }
  };

  const boundPanels = new WeakSet();

  function initKrishaCategoryStudio() {
    const panel = document.getElementById('category-panel');
    if (!panel || boundPanels.has(panel)) return;
    boundPanels.add(panel);

    const tabs = Array.from(document.querySelectorAll('[data-category]'));
    function selectCategory(tab) {
      const category = BUSINESS_CATEGORIES[tab.dataset.category];
      if (!category) return;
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
          item.textContent = text;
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
        'Hi Krisha Tech, please confirm this website estimate:',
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
  }

  window.initKrishaCategoryStudio = initKrishaCategoryStudio;
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initKrishaCategoryStudio);
  } else {
    initKrishaCategoryStudio();
  }
})();
