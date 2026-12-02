/**
 * Krisha Tech - Business Category Studio & Interactive 3D Experience
 * Enables category switching, 3D device morphing, interactive ROI calculator, and dynamic WhatsApp flows.
 */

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
      headline: 'Build Trust with Patients & Book Appointments Instantly on WhatsApp',
      description: 'Designed specifically for general physicians, dentists, pediatricians, eye specialists, physiotherapists, diagnostic pathology labs, and healthcare centers.',
      features: [
        '👨‍⚕️ Doctor profile, degrees & credentials showcase',
        '📅 OPD timings & consultation fee transparency',
        '💬 1-tap WhatsApp direct appointment booking',
        '📍 Interactive clinic location & Google directions',
        '⭐ Patient testimonials & Google Reviews integration',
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
      headline: 'Stunning 3D Visual Gallery to Win Dream Weddings & Big Events',
      description: 'Built for wedding mandap decorators, floral artists, event planners, banquet halls, birthday decorators, and catering services.',
      features: [
        '📸 High-resolution photo galleries categorized by event type',
        '💒 Wedding stage, haldi, mehendi & reception theme showcases',
        '🍽️ Catering menu options & package pricing details',
        '📅 Real-time date availability inquiry on WhatsApp',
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

  /* ==========================================================================
     Category Studio Controller
     ========================================================================== */
  class CategoryStudio {
    constructor() {
      this.currentCategory = 'clinic';
      this.currentDevice = 'desktop';
      this.initTabs();
      this.initDeviceSwitcher();
      this.init3DDeviceTilt();
      this.render();
    }

    initTabs() {
      const tabButtons = document.querySelectorAll('.category-tab-btn[data-category]');
      tabButtons.forEach(btn => {
        btn.addEventListener('click', () => {
          const catId = btn.dataset.category;
          if (BUSINESS_CATEGORIES[catId]) {
            this.currentCategory = catId;
            tabButtons.forEach(b => {
              const active = b === btn;
              b.classList.toggle('active', active);
              b.setAttribute('aria-selected', String(active));
            });
            this.render();

            // Smoothly center the tab within its container ONLY (never jump or trigger window scroll)
            const tabsContainer = btn.parentElement;
            if (tabsContainer && tabsContainer.scrollWidth > tabsContainer.clientWidth) {
              const scrollLeft = btn.offsetLeft - (tabsContainer.clientWidth / 2) + (btn.offsetWidth / 2);
              tabsContainer.scrollTo({
                left: Math.max(0, scrollLeft),
                behavior: 'smooth'
              });
            }
          }
        });
      });
    }

    initDeviceSwitcher() {
      const deviceButtons = document.querySelectorAll('.device-switch-btn[data-device]');
      deviceButtons.forEach(btn => {
        btn.addEventListener('click', () => {
          const device = btn.dataset.device;
          this.currentDevice = device;
          deviceButtons.forEach(b => {
            const active = b === btn;
            b.classList.toggle('active', active);
            b.setAttribute('aria-pressed', String(active));
          });
          const mockupContainer = document.getElementById('studio-mockup-frame');
          if (mockupContainer) {
            mockupContainer.className = `studio-device-frame device-${device}`;
          }
        });
      });
    }

    init3DDeviceTilt() {
      const frame = document.getElementById('studio-mockup-frame');
      if (!frame) return;

      const stage = frame.parentElement;
      if (!stage) return;

      let mouseX = 0, mouseY = 0;
      let curX = 0, curY = 0;
      let isHovered = false;

      stage.addEventListener('mouseenter', () => {
        isHovered = true;
      });

      stage.addEventListener('mousemove', (e) => {
        const rect = stage.getBoundingClientRect();
        mouseX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
        mouseY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      });

      stage.addEventListener('mouseleave', () => {
        isHovered = false;
        frame.style.transform = '';
      });

      const loop = () => {
        if (isHovered) {
          const rotY = mouseX * 14;
          const rotX = -mouseY * 12;
          curX += (rotX - curX) * 0.12;
          curY += (rotY - curY) * 0.12;
          frame.style.transform = `perspective(1200px) rotateX(${curX.toFixed(2)}deg) rotateY(${curY.toFixed(2)}deg) scale3d(1.02, 1.02, 1.02)`;
        }
        requestAnimationFrame(loop);
      };
      loop();
    }

    render() {
      const data = BUSINESS_CATEGORIES[this.currentCategory];
      if (!data) return;

      // Update text details
      const badgeEl = document.getElementById('studio-cat-badge');
      const headlineEl = document.getElementById('studio-cat-headline');
      const descEl = document.getElementById('studio-cat-desc');
      const featuresEl = document.getElementById('studio-cat-features');
      const pagesEl = document.getElementById('studio-cat-pages');
      const ctaEl = document.getElementById('studio-cat-cta');
      const statsBadgeEl = document.getElementById('studio-cat-stats');

      if (badgeEl) {
        badgeEl.textContent = `${data.icon} ${data.tag} • ${data.badge}`;
        badgeEl.style.borderColor = data.color;
      }
      if (headlineEl) headlineEl.textContent = data.headline;
      if (descEl) descEl.textContent = data.description;
      if (statsBadgeEl) statsBadgeEl.textContent = `📈 ${data.stats}`;

      if (featuresEl) {
        featuresEl.innerHTML = data.features.map(f => `<li>${f}</li>`).join('');
      }

      if (pagesEl) {
        pagesEl.innerHTML = data.pages.map((p, idx) => `
          <div class="studio-page-chip">
            <span class="chip-num">0${idx + 1}</span>
            <span class="chip-title">${p}</span>
          </div>
        `).join('');
      }

      if (ctaEl) {
        ctaEl.textContent = data.ctaText;
        ctaEl.href = `https://wa.me/917083330914?text=${encodeURIComponent(data.whatsappMsg)}`;
      }

      // Update Live Interactive Mockup Screen
      const screenEl = document.getElementById('studio-screen-content');
      if (screenEl) {
        screenEl.style.setProperty('--cat-color', data.color);
        screenEl.innerHTML = `
          <div class="mockup-header-bar">
            <div class="mockup-logo-pill">
              <span class="mockup-icon">${data.icon}</span>
              <div class="mockup-title-group">
                <strong>${data.previewTitle}</strong>
                <span>${data.previewSub}</span>
              </div>
            </div>
            <div class="mockup-action-pill">
              <span class="mockup-live-dot"></span> WhatsApp Live
            </div>
          </div>
          <div class="mockup-hero-banner" style="background: linear-gradient(135deg, rgba(23, 29, 59, 0.95), rgba(16, 21, 45, 0.98)), radial-gradient(circle at top right, ${data.color}33, transparent 70%);">
            <span class="mockup-eyebrow">${data.tag}</span>
            <h4>${data.headline}</h4>
            <div class="mockup-pill-row">
              <span class="mockup-tag">₹2,999 One-Time</span>
              <span class="mockup-tag">₹0 Monthly Hosting</span>
              <span class="mockup-tag">SSL Secured</span>
            </div>
          </div>
          <div class="mockup-features-grid">
            ${data.features.slice(0, 4).map(f => `
              <div class="mockup-mini-card">
                <span>${f}</span>
              </div>
            `).join('')}
          </div>
          <div class="mockup-cta-strip">
            <div class="mockup-wa-btn" style="background: ${data.color}; color: #0a0e1e; font-weight: 800;">
              💬 Book / Inquire on WhatsApp
            </div>
          </div>
        `;
      }
    }
  }

  /* ==========================================================================
     Interactive 3D Website Cost & ROI Calculator
     ========================================================================== */
  class ROICalculator {
    constructor() {
      this.basePrice = 2999;
      this.domainPrice = 0; // 0 if user has domain, 899 if needed
      this.amcPrice = 0;    // 0 or 1499
      this.seoPrice = 0;    // 0 or 499

      this.initEvents();
      this.calculate();
    }

    initEvents() {
      const domainToggle = document.getElementById('calc-domain-toggle');
      const amcToggle = document.getElementById('calc-amc-toggle');
      const seoToggle = document.getElementById('calc-seo-toggle');
      const categorySelect = document.getElementById('calc-category-select');

      if (domainToggle) {
        domainToggle.addEventListener('change', (e) => {
          this.domainPrice = e.target.checked ? 899 : 0;
          this.calculate();
        });
      }

      if (amcToggle) {
        amcToggle.addEventListener('change', (e) => {
          this.amcPrice = e.target.checked ? 1499 : 0;
          this.calculate();
        });
      }

      if (seoToggle) {
        seoToggle.addEventListener('change', (e) => {
          this.seoPrice = e.target.checked ? 499 : 0;
          this.calculate();
        });
      }

      if (categorySelect) {
        categorySelect.addEventListener('change', () => this.calculate());
      }
    }

    calculate() {
      const totalOneTime = this.basePrice + this.domainPrice + this.seoPrice;
      const recurringAMC = this.amcPrice;

      const totalEl = document.getElementById('calc-total-price');
      const recurringEl = document.getElementById('calc-recurring-price');
      const inquiriesEl = document.getElementById('calc-est-inquiries');
      const ctaBtn = document.getElementById('calc-whatsapp-btn');
      const catSelect = document.getElementById('calc-category-select');

      const selectedCategory = catSelect ? catSelect.value : 'Business';

      if (totalEl) {
        totalEl.textContent = `₹${totalOneTime.toLocaleString('en-IN')}`;
      }

      if (recurringEl) {
        recurringEl.textContent = recurringAMC > 0 ? `+ ₹${recurringAMC}/year (Optional AMC)` : '₹0 Monthly / Annual Hosting';
      }

      // Estimate inquiries based on category
      let estInquiries = '30–60+ Calls & WhatsApp chats / month';
      if (selectedCategory.includes('Clinic') || selectedCategory.includes('Healthcare')) {
        estInquiries = '40–70+ Patient appointment requests / month';
      } else if (selectedCategory.includes('Home Services') || selectedCategory.includes('Repair')) {
        estInquiries = '50–90+ Urgent repair dispatch calls / month';
      } else if (selectedCategory.includes('Events') || selectedCategory.includes('Decor')) {
        estInquiries = '20–40+ High-value wedding booking inquiries / month';
      }

      if (inquiriesEl) inquiriesEl.textContent = estInquiries;

      if (ctaBtn) {
        const domainText = this.domainPrice > 0 ? 'Need .in/.com domain (+₹899)' : 'I already have a domain';
        const amcText = this.amcPrice > 0 ? 'Include ₹1,499/year AMC' : 'No AMC';
        const seoText = this.seoPrice > 0 ? 'Include Local SEO (+₹499)' : 'Standard SEO';

        const summaryMsg = [
          `Hi Krisha Tech! I used your 3D Website Cost Calculator for my *${selectedCategory}*:`,
          `- Base 5-6 Page Website: ₹2,999`,
          `- Domain: ${domainText}`,
          `- Annual AMC: ${amcText}`,
          `- Local SEO: ${seoText}`,
          `- Total Estimated One-Time: ₹${totalOneTime.toLocaleString('en-IN')}`,
          ``,
          `Please connect with me on WhatsApp to discuss launching in ~7 days!`
        ].join('\n');

        ctaBtn.href = `https://wa.me/917083330914?text=${encodeURIComponent(summaryMsg)}`;
      }
    }
  }

  /* ==========================================================================
     Holographic 4-Step Pipeline Interactivity
     ========================================================================== */
  function initPipelineSteps() {
    const steps = document.querySelectorAll('.pipeline-step-card');
    steps.forEach((step, index) => {
      step.addEventListener('mouseenter', () => {
        steps.forEach(s => s.classList.remove('active'));
        step.classList.add('active');
        const progressLine = document.getElementById('pipeline-progress-fill');
        if (progressLine) {
          progressLine.style.width = `${((index + 1) / steps.length) * 100}%`;
        }
      });
    });
  }

  /* ==========================================================================
     Initialize on DOM Load
     ========================================================================== */
  document.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('studio-mockup-frame')) {
      new CategoryStudio();
    }
    if (document.getElementById('calc-total-price')) {
      new ROICalculator();
    }
    initPipelineSteps();
  });

  window.KrishaCategoryStudio = {
    CategoryStudio,
    ROICalculator
  };
})();
