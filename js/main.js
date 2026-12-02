document.addEventListener('DOMContentLoaded', () => {
  const menuButton = document.getElementById('menu-toggle');
  const navMenu = document.getElementById('nav-menu');

  const setMenuState = (isOpen) => {
    if (!menuButton || !navMenu) return;
    navMenu.classList.toggle('open', isOpen);
    document.body.classList.toggle('nav-open', isOpen);
    menuButton.setAttribute('aria-expanded', String(isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
    const menuPath = menuButton.querySelector('path');
    if (menuPath) {
      menuPath.setAttribute('d', isOpen ? 'M6 6l12 12M18 6L6 18' : 'M4 7h16M4 12h16M4 17h16');
    }
  };

  // Initialize sliding active pill indicator for topbar
  let pill = navMenu ? navMenu.querySelector('.nav-active-pill') : null;
  if (navMenu && !pill) {
    pill = document.createElement('div');
    pill.className = 'nav-active-pill';
    pill.setAttribute('aria-hidden', 'true');
    navMenu.appendChild(pill);
  }

  const updateActivePill = (activeLink, immediate = false) => {
    if (!pill || !navMenu || window.innerWidth <= 1040) {
      if (pill) pill.style.opacity = '0';
      return;
    }

    if (!activeLink) {
      activeLink = navMenu.querySelector('.nav-link.active');
    }

    if (!activeLink) {
      pill.style.opacity = '0';
      return;
    }

    const linkRect = activeLink.getBoundingClientRect();
    const menuRect = navMenu.getBoundingClientRect();

    const left = linkRect.left - menuRect.left;
    const width = linkRect.width;
    const height = linkRect.height;

    if (immediate) {
      pill.style.transition = 'none';
    } else {
      pill.style.transition = 'transform 320ms cubic-bezier(0.16, 1, 0.3, 1), width 320ms cubic-bezier(0.16, 1, 0.3, 1), opacity 200ms ease';
    }

    pill.style.transform = `translate3d(${left}px, -50%, 0)`;
    pill.style.width = `${width}px`;
    pill.style.height = `${height}px`;
    pill.style.opacity = '1';

    if (immediate) {
      pill.offsetHeight; // Force reflow
      pill.style.transition = 'transform 320ms cubic-bezier(0.16, 1, 0.3, 1), width 320ms cubic-bezier(0.16, 1, 0.3, 1), opacity 200ms ease';
    }
  };

  const setActiveNavLink = (activeLink) => {
    if (!navMenu) return;
    navMenu.querySelectorAll('.nav-link').forEach((nl) => {
      const match = nl === activeLink;
      nl.classList.toggle('active', match);
      if (match) {
        nl.setAttribute('aria-current', 'page');
      } else {
        nl.removeAttribute('aria-current');
      }
    });
    updateActivePill(activeLink);
  };

  const getHeaderOffset = () => {
    const header = document.querySelector('.site-header');
    return (header ? header.offsetHeight : 72) + 16;
  };

  const scrollToTarget = (targetEl) => {
    if (!targetEl) return;
    if (targetEl.id === 'home' || targetEl === document.documentElement || targetEl === document.body) {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
      return;
    }
    const offset = getHeaderOffset();
    const top = targetEl.getBoundingClientRect().top + window.pageYOffset - offset;
    window.scrollTo({
      top: Math.max(0, top),
      behavior: 'smooth'
    });
  };

  let isAutoScrolling = false;
  let autoScrollTimeout = null;

  const PRIMARY_SECTIONS = ['home', 'categories', 'calculator', 'services', 'portfolio', 'pricing', 'about', 'contact'];

  // Smooth scroll handler for all in-page anchors (bidirectional front and back navigation)
  document.querySelectorAll('a[href*="#"]').forEach((link) => {
    link.addEventListener('click', (event) => {
      const href = link.getAttribute('href');
      if (!href) return;
      const hashIndex = href.indexOf('#');
      if (hashIndex === -1) return;

      const hash = href.substring(hashIndex);
      if (hash === '#' || hash === '#main-content') return;

      const pathPart = href.substring(0, hashIndex);
      const isSamePage = !pathPart ||
                         pathPart === 'index.html' ||
                         pathPart === './index.html' ||
                         pathPart === window.location.pathname ||
                         pathPart === window.location.pathname.split('/').pop();

      const currentIsIndex = window.location.pathname.endsWith('index.html') ||
                             window.location.pathname === '/' ||
                             window.location.pathname === '';

      if (isSamePage && (currentIsIndex || !pathPart)) {
        let target = document.querySelector(hash);
        if (!target && hash === '#home') {
          target = document.getElementById('home') || document.documentElement;
        }

        if (target) {
          event.preventDefault();

          // Smoothly lock the active tab indicator onto the chosen link immediately!
          let targetNavLink = null;
          if (link.classList.contains('nav-link')) {
            targetNavLink = link;
          } else if (navMenu) {
            targetNavLink = navMenu.querySelector(`.nav-link[href="${hash}"], .nav-link[href="index.html${hash}"]`);
            if (!targetNavLink && hash === '#home') {
              targetNavLink = navMenu.querySelector('.nav-link[href="#home"], .nav-link[href="index.html"]');
            }
          }

          if (targetNavLink) {
            setActiveNavLink(targetNavLink);
          }

          // Lock ScrollSpy so it won't flicker across intermediate tabs during auto-scroll
          isAutoScrolling = true;
          clearTimeout(autoScrollTimeout);

          if (menuButton && navMenu && menuButton.getAttribute('aria-expanded') === 'true') {
            setMenuState(false);
          }

          requestAnimationFrame(() => {
            scrollToTarget(target);
            if (history.pushState) {
              history.pushState(null, null, hash);
            }

            // Release scroll lock after smooth scrolling completes
            autoScrollTimeout = setTimeout(() => {
              isAutoScrolling = false;
            }, 850);
          });
        }
      } else {
        if (menuButton && navMenu && menuButton.getAttribute('aria-expanded') === 'true') {
          setMenuState(false);
        }
      }
    });
  });

  // Listen for scrollend to release auto-scroll lock cleanly
  if ('onscrollend' in window) {
    window.addEventListener('scrollend', () => {
      if (isAutoScrolling) {
        clearTimeout(autoScrollTimeout);
        isAutoScrolling = false;
      }
    });
  }

  // Support browser Back/Forward buttons (bidirectional history navigation)
  window.addEventListener('popstate', () => {
    const rawHash = window.location.hash;
    const hash = (rawHash && rawHash !== '#' && rawHash !== '#main-content') ? rawHash : '#home';
    let target = document.querySelector(hash);
    if (!target && hash === '#home') {
      target = document.getElementById('home') || document.documentElement;
    }

    let targetNavLink = navMenu ? navMenu.querySelector(`.nav-link[href="${hash}"], .nav-link[href="index.html${hash}"]`) : null;
    if (!targetNavLink && hash === '#home') {
      targetNavLink = navMenu ? navMenu.querySelector('.nav-link[href="#home"], .nav-link[href="index.html"]') : null;
    }

    if (targetNavLink) {
      setActiveNavLink(targetNavLink);
    }

    if (target) {
      isAutoScrolling = true;
      clearTimeout(autoScrollTimeout);
      scrollToTarget(target);
      autoScrollTimeout = setTimeout(() => {
        isAutoScrolling = false;
      }, 850);
    }
  });

  // Handle incoming hash on page load
  if (window.location.hash) {
    const initialTarget = document.querySelector(window.location.hash);
    if (initialTarget) {
      const initialNavLink = navMenu ? navMenu.querySelector(`.nav-link[href="${window.location.hash}"], .nav-link[href="index.html${window.location.hash}"]`) : null;
      if (initialNavLink) {
        setActiveNavLink(initialNavLink);
      }
      setTimeout(() => {
        scrollToTarget(initialTarget);
      }, 150);
    }
  }

  // Bidirectional ScrollSpy: tracks manual scrolling smoothly both UP and DOWN across all 8 tabs
  const navLinks = navMenu ? navMenu.querySelectorAll('.nav-link') : [];
  if (navLinks.length > 0) {
    let scrollTicking = false;

    window.addEventListener('scroll', () => {
      // Skip updating active tab if an auto-scroll animation is currently underway
      if (isAutoScrolling) return;

      if (!scrollTicking) {
        requestAnimationFrame(() => {
          const scrollY = window.pageYOffset || document.documentElement.scrollTop;
          const viewportHeight = window.innerHeight;
          const scrollHeight = document.documentElement.scrollHeight;
          const isNearBottom = (viewportHeight + scrollY) >= (scrollHeight - 130);

          let currentId = 'home';

          if (scrollY <= 120) {
            currentId = 'home';
          } else if (isNearBottom) {
            currentId = 'contact';
          } else {
            // Trigger line: header offset + 26% of viewport height for crisp, symmetric detection
            const triggerLine = scrollY + getHeaderOffset() + (viewportHeight * 0.26);

            for (let i = 0; i < PRIMARY_SECTIONS.length; i++) {
              const secId = PRIMARY_SECTIONS[i];
              const sec = document.getElementById(secId);
              if (sec) {
                const top = sec.offsetTop;
                if (top <= triggerLine) {
                  currentId = secId;
                }
              }
            }
          }

          if (currentId) {
            const activeTargetLink = Array.from(navLinks).find((nl) => {
              const href = nl.getAttribute('href');
              return href === `#${currentId}` ||
                     href === `index.html#${currentId}` ||
                     (currentId === 'home' && (href === '#home' || href === 'index.html' || href === './index.html'));
            });

            if (activeTargetLink && !activeTargetLink.classList.contains('active')) {
              setActiveNavLink(activeTargetLink);
            }
          }

          scrollTicking = false;
        });
        scrollTicking = true;
      }
    }, { passive: true });
  }

  // Initial pill positioning on load
  window.addEventListener('load', () => {
    updateActivePill(null, true);
  });
  setTimeout(() => {
    updateActivePill(null, true);
  }, 60);

  if (menuButton && navMenu) {
    menuButton.addEventListener('click', () => {
      setMenuState(menuButton.getAttribute('aria-expanded') !== 'true');
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        setMenuState(false);
        menuButton.focus();
      }
    });

    document.addEventListener('click', (event) => {
      if (
        menuButton.getAttribute('aria-expanded') === 'true' &&
        !navMenu.contains(event.target) &&
        !menuButton.contains(event.target)
      ) {
        setMenuState(false);
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 1040) setMenuState(false);
      updateActivePill(null, true);
    });
  }

  document.querySelectorAll('.faq-item').forEach((item) => {
    const button = item.querySelector('.faq-question');
    if (!button) return;

    button.addEventListener('click', () => {
      const willOpen = !item.classList.contains('open');
      item.classList.toggle('open', willOpen);
      button.setAttribute('aria-expanded', String(willOpen));
    });
  });

  const filterButtons = document.querySelectorAll('.filter-btn[data-filter]');
  const portfolioItems = document.querySelectorAll('.portfolio-item[data-type]');
  const emptyState = document.getElementById('portfolio-empty');

  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const filter = button.dataset.filter;
      let visibleCount = 0;

      filterButtons.forEach((otherButton) => {
        const selected = otherButton === button;
        otherButton.classList.toggle('active', selected);
        otherButton.setAttribute('aria-pressed', String(selected));
      });

      portfolioItems.forEach((item) => {
        const visible = filter === 'all' || item.dataset.type === filter;
        item.hidden = !visible;
        if (visible) visibleCount += 1;
      });

      if (emptyState) {
        emptyState.classList.toggle('visible', visibleCount === 0);
      }
    });
  });

  const trackEvent = (eventName, details = {}) => {
    if (!eventName) return;
    if (Array.isArray(window.dataLayer)) {
      window.dataLayer.push({ event: eventName, ...details });
    }
    window.dispatchEvent(new CustomEvent('krisha:track', {
      detail: { event: eventName, ...details }
    }));
  };

  document.querySelectorAll('[data-track]').forEach((element) => {
    element.addEventListener('click', () => {
      element.dataset.track.split(/\s+/).filter(Boolean).forEach((eventName) => {
        trackEvent(eventName, {
          page: window.location.pathname,
          label: element.textContent.trim().replace(/\s+/g, ' ')
        });
      });
    });
  });

  const contactForm = document.getElementById('krisha-contact-form');
  const formStatus = document.getElementById('form-status');
  const serviceField = document.getElementById('form-service');
  const messageFieldGlobal = document.getElementById('form-msg');

  const applyServicePreset = (preset) => {
    if (!serviceField) return;
    if (preset === 'drm-demo') {
      serviceField.value = 'DRM Live Demo Request (₹599/month per location)';
      if (messageFieldGlobal && !messageFieldGlobal.value.trim()) {
        messageFieldGlobal.value = 'I would like to request a demo of Krishatech Digital Reputation Management (DRM) at ₹599/month per business location.';
      }
    } else if (preset === 'drm') {
      serviceField.value = 'Digital Reputation Management (DRM) — ₹599/month per location';
      if (messageFieldGlobal && !messageFieldGlobal.value.trim()) {
        messageFieldGlobal.value = 'I would like to get started with Krishatech Digital Reputation Management (DRM) at ₹599/month per business location.';
      }
    }
  };

  // Pre-select DRM service when linked with ?service=drm
  const urlParams = new URLSearchParams(window.location.search);
  if (urlParams.get('service') === 'drm') {
    applyServicePreset(urlParams.get('intent') === 'demo' ? 'drm-demo' : 'drm');
  }

  document.querySelectorAll('[data-service-select]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      applyServicePreset(trigger.dataset.serviceSelect);
    });
  });

  if (contactForm) {
    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();

      if (!contactForm.checkValidity()) {
        contactForm.reportValidity();
        if (formStatus) {
          formStatus.textContent = 'Please complete the required fields before continuing.';
          formStatus.classList.add('error');
        }
        return;
      }

      const nameField = document.getElementById('form-name');
      const businessField = document.getElementById('form-business');
      const phoneField = document.getElementById('form-phone');
      const businessTypeField = document.getElementById('form-biztype');
      const messageField = document.getElementById('form-msg');
      const selectedService = serviceField ? serviceField.value : 'Business Website Package (₹2,999 One-Time)';
      const isDrmInquiry = selectedService.includes('DRM');
      const name = nameField ? nameField.value.trim() : '';
      const business = businessField && businessField.value.trim() ? businessField.value.trim() : 'Not provided';
      const phone = phoneField ? phoneField.value.trim() : '';
      const businessType = businessTypeField ? businessTypeField.value.trim() : '';
      const defaultMsg = isDrmInquiry
        ? 'I would like to discuss Digital Reputation Management (DRM) at ₹599/month per business location.'
        : 'I would like to discuss the ₹2,999 business website package.';
      const message = messageField && messageField.value.trim() ? messageField.value.trim() : defaultMsg;
      const introLine = isDrmInquiry
        ? `Hi Krisha Tech, I’m interested in ${selectedService}.`
        : 'Hi Krisha Tech, I’m interested in the ₹2,999 business website package.';
      const whatsappMessage = [
        introLine,
        '',
        `Service: ${selectedService}`,
        `Name: ${name}`,
        `Business name: ${business}`,
        `Phone / WhatsApp: ${phone}`,
        `Type of business: ${businessType}`,
        `Message: ${message}`
      ].join('\n');

      trackEvent('contact_form_submit', { page: window.location.pathname, service: selectedService });
      if (formStatus) {
        formStatus.textContent = 'WhatsApp is opening with your details. Press send there to complete your enquiry.';
        formStatus.classList.remove('error');
      }
      window.open(`https://wa.me/917083330914?text=${encodeURIComponent(whatsappMessage)}`, '_blank', 'noopener');
    });
  }
});
