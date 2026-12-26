/* Krishatech DRM — Google Maps Profile Audit Studio & High-DPI PNG Exporter
   Zero external dependencies. Live HTML preview + deterministic 2x Retina Canvas 2D renderer. */
(function () {
  'use strict';

  const PRESETS = {
    lodge: {
      label: 'Lodge / Hotel',
      noun: 'lodge',
      audience: 'pilgrims and travelers',
      searchVerb: 'visiting',
      filterTarget: '4.0+ star stays',
      guestNoun: 'guests',
      checkoutVerb: 'check out',
      websiteAssets: 'room options, photos, and direct call button'
    },
    clinic: {
      label: 'Clinic / Hospital',
      noun: 'clinic',
      audience: 'patients and families',
      searchVerb: 'in',
      filterTarget: '4.0+ star clinics',
      guestNoun: 'patients',
      checkoutVerb: 'finish their consultation',
      websiteAssets: 'doctor profiles, OPD timings, and appointment call button'
    },
    restaurant: {
      label: 'Restaurant / Cafe',
      noun: 'restaurant',
      audience: 'diners and families',
      searchVerb: 'in',
      filterTarget: '4.0+ star dining spots',
      guestNoun: 'diners',
      checkoutVerb: 'pay their bill',
      websiteAssets: 'full menu, ambiance photos, and table inquiry button'
    },
    retail: {
      label: 'Shop / Showroom',
      noun: 'store',
      audience: 'local shoppers',
      searchVerb: 'in',
      filterTarget: '4.0+ star stores',
      guestNoun: 'customers',
      checkoutVerb: 'complete their purchase',
      websiteAssets: 'product collections, store timings, and WhatsApp inquiry button'
    },
    service: {
      label: 'Service Business',
      noun: 'business',
      audience: 'homeowners and local buyers',
      searchVerb: 'in',
      filterTarget: '4.0+ star providers',
      guestNoun: 'clients',
      checkoutVerb: 'complete a service job',
      websiteAssets: 'service packages, work photos, and one-tap call button'
    }
  };

  const MAHALAXMI_SAMPLE = {
    preset: 'lodge',
    bizName: 'Shri Mahalaxmi Yatri Niwas Lodging Dormitory',
    location: 'Mahadwar Rd, Kolhapur',
    tagline: 'Quick 1-Page Growth Check',
    rating: '3.8',
    reviews: '296',
    website: 'Not Listed',
    fixTitle: 'How Krishatech DRM Fixes Everything (Zero Daily Effort for You)',
    fixDesc: 'We manage your review replies (all new + last 60 days), provide a printable Counter Review QR, update photos/timings, and send a monthly WhatsApp feedback report.',
    ctaTitle: 'Want to push your rating past 4.0 Stars?',
    ctaSub: 'Reply “YES” on WhatsApp to start your Rs. 599 trial.',
    brandName: 'Krishatech DRM',
    phone: '7083330914'
  };

  const el = (id) => document.getElementById(id);
  if (!el('audit-biz-name')) return;

  let currentPreset = 'lodge';

  function extractCity(locationStr) {
    const clean = (locationStr || '').trim();
    if (!clean) return 'your area';
    const parts = clean.split(',').map((s) => s.trim()).filter(Boolean);
    return parts.length > 1 ? parts[parts.length - 1] : parts[0];
  }

  function parseRating(val) {
    const num = parseFloat(val);
    if (Number.isNaN(num)) return 3.8;
    return Math.min(5, Math.max(1, Math.round(num * 10) / 10));
  }

  function getRatingMeta(ratingNum) {
    if (ratingNum < 4.0) {
      const gap = Math.max(0.1, Math.round((4.0 - ratingNum) * 10) / 10).toFixed(1);
      return {
        formatted: ratingNum.toFixed(1),
        note: '(Below 4.0)',
        state: 'warn',
        targetStar: '4.0',
        gap
      };
    }
    if (ratingNum < 4.5) {
      const gap = Math.max(0.1, Math.round((4.5 - ratingNum) * 10) / 10).toFixed(1);
      return {
        formatted: ratingNum.toFixed(1),
        note: '(Below 4.5)',
        state: 'warn',
        targetStar: '4.5',
        gap
      };
    }
    return {
      formatted: ratingNum.toFixed(1),
      note: '(Strong 4.5+)',
      state: 'good',
      targetStar: '4.8',
      gap: '0.0'
    };
  }

  function computeAutoIssues() {
    const p = PRESETS[currentPreset] || PRESETS.lodge;
    const ratingNum = parseRating(el('audit-rating').value);
    const rMeta = getRatingMeta(ratingNum);
    const city = extractCity(el('audit-location').value);
    const webStatus = el('audit-website').value;

    let issue1Title;
    let issue1Desc;
    if (ratingNum < 4.0) {
      issue1Title = `1. Rating Stuck at ${rMeta.formatted} Star (${rMeta.gap} Short of 4.0)`;
      issue1Desc = `Most ${p.audience} ${p.searchVerb} ${city} filter Google Maps for ${p.filterTarget}. Crossing 4.0 immediately puts your ${p.noun} back in front of new ${p.guestNoun}.`;
    } else if (ratingNum < 4.5) {
      issue1Title = `1. Rating at ${rMeta.formatted} Star (${rMeta.gap} Short of 4.5 Top Tier)`;
      issue1Desc = `Many ${p.audience} ${p.searchVerb} ${city} compare top-rated listings first. Moving past 4.5 helps your ${p.noun} stand out clearly against nearby competitors.`;
    } else {
      issue1Title = `1. Protect & Grow Your ${rMeta.formatted} Star Reputation`;
      issue1Desc = `Consistent recent reviews keep your ${p.noun} trusted by ${p.audience} ${p.searchVerb} ${city} so newer listings do not overtake your visibility.`;
    }

    const issue2Title = '2. Unreplied Customer Reviews';
    const issue2Desc = 'When new visitors see unanswered reviews, it looks like management does not care. Polite owner replies build instant trust and show active service.';

    const issue3Title = '3. Missing Counter Review QR Code';
    const issue3Desc = `Happy ${p.guestNoun} ${p.checkoutVerb} without posting a rating. A simple desk QR code lets satisfied visitors give a 5-star review in 10 seconds.`;

    let issue4Title;
    let issue4Desc;
    if (webStatus === 'Listed') {
      issue4Title = '4. Keep Website & Google Maps Updates Synced';
      issue4Desc = `Connecting fresh photos, seasonal timings, and direct WhatsApp enquiry links across your website and Google Maps turns more searches into real visits.`;
    } else if (webStatus === 'Outdated Link') {
      issue4Title = '4. Outdated or Slow Website Link on Google Maps';
      issue4Desc = `Replacing a slow or broken link with a fast mobile website showing your ${p.websiteAssets} converts more Google searches into direct enquiries.`;
    } else if (webStatus === 'Social Page Only') {
      issue4Title = '4. No Dedicated Official Website on Google Maps';
      issue4Desc = `Social pages hide key details behind logins. An official website with your ${p.websiteAssets} converts more Google searches into real customer visits.`;
    } else {
      issue4Title = '4. No Official Website on Google Maps';
      issue4Desc = `Adding an official website with your ${p.websiteAssets} converts more Google searches into real customer visits.`;
    }

    const ctaTitle = ratingNum < 4.0
      ? 'Want to push your rating past 4.0 Stars?'
      : (ratingNum < 4.5 ? 'Want to push your rating past 4.5 Stars?' : 'Want zero-effort Google Maps & review care?');

    return {
      issues: [
        { title: issue1Title, desc: issue1Desc },
        { title: issue2Title, desc: issue2Desc },
        { title: issue3Title, desc: issue3Desc },
        { title: issue4Title, desc: issue4Desc }
      ],
      ctaTitle
    };
  }

  function syncAutoFields() {
    if (!el('audit-auto-sync').checked) return;
    const auto = computeAutoIssues();
    auto.issues.forEach((item, idx) => {
      const n = idx + 1;
      el(`audit-issue-${n}-title`).value = item.title;
      el(`audit-issue-${n}-desc`).value = item.desc;
    });
    el('audit-cta-title').value = auto.ctaTitle;
  }

  function getState() {
    const bizName = el('audit-biz-name').value.trim() || 'Your Business Name';
    const location = el('audit-location').value.trim() || 'City, Maharashtra';
    const tagline = el('audit-tagline').value.trim() || 'Quick 1-Page Growth Check';
    const ratingNum = parseRating(el('audit-rating').value);
    const rMeta = getRatingMeta(ratingNum);
    const reviewsRaw = el('audit-reviews').value.trim() || '0';
    const reviewsText = /review/i.test(reviewsRaw) ? reviewsRaw : `${reviewsRaw} Reviews`;
    const website = el('audit-website').value || 'Not Listed';
    const websiteState = website === 'Listed' ? 'good' : 'warn';

    return {
      bizName,
      subtitle: `${location} • ${tagline}`,
      ratingVal: `${rMeta.formatted} ★`,
      ratingNote: rMeta.note,
      ratingState: rMeta.state,
      reviewsText,
      website,
      websiteState,
      issuesHeading: '4 Issues Affecting Your Local Customers',
      issues: [
        {
          icon: 'star',
          theme: 'amber',
          title: el('audit-issue-1-title').value.trim(),
          desc: el('audit-issue-1-desc').value.trim()
        },
        {
          icon: 'chat',
          theme: 'amber',
          title: el('audit-issue-2-title').value.trim(),
          desc: el('audit-issue-2-desc').value.trim()
        },
        {
          icon: 'qr',
          theme: 'blue',
          title: el('audit-issue-3-title').value.trim(),
          desc: el('audit-issue-3-desc').value.trim()
        },
        {
          icon: 'globe',
          theme: 'blue',
          title: el('audit-issue-4-title').value.trim(),
          desc: el('audit-issue-4-desc').value.trim()
        }
      ],
      fixTitle: el('audit-fix-title').value.trim(),
      fixDesc: el('audit-fix-desc').value.trim(),
      plans: [
        { term: '1 Month (30 Days)', price: 'Rs. 599 / month', desc: 'GBP Management, Review Reply', featured: false },
        { term: '6 Months (Save Money)', price: 'Rs. 3,299 / 6 months', desc: 'Same Benefits • Saves Money', featured: false },
        { term: '1 Year (Best Value)', price: 'Rs. 6,999 / year', desc: 'Same + Free Website', featured: true }
      ],
      ctaTitle: el('audit-cta-title').value.trim(),
      ctaSub: el('audit-cta-sub').value.trim(),
      brandName: el('audit-brand-name').value.trim() || 'Krishatech DRM',
      phone: el('audit-phone').value.trim() || '7083330914'
    };
  }

  function renderPreview() {
    const s = getState();
    el('preview-biz-name').textContent = s.bizName;
    el('preview-biz-sub').textContent = s.subtitle;

    const ratingCard = el('preview-card-rating');
    ratingCard.className = `report-metric-card ${s.ratingState === 'good' ? 'is-good' : 'is-warn'}`;
    el('preview-rating-val').textContent = `${s.ratingVal} `;
    const noteSpan = document.createElement('span');
    noteSpan.className = 'report-metric-note';
    noteSpan.textContent = s.ratingNote;
    el('preview-rating-val').appendChild(noteSpan);

    el('preview-reviews-val').textContent = s.reviewsText;

    const webCard = el('preview-card-website');
    webCard.className = `report-metric-card ${s.websiteState === 'good' ? 'is-good' : 'is-warn'}`;
    el('preview-website-val').textContent = s.website;

    s.issues.forEach((iss, i) => {
      const n = i + 1;
      el(`preview-issue-${n}-title`).textContent = iss.title;
      el(`preview-issue-${n}-desc`).textContent = iss.desc;
    });

    el('preview-fix-title').textContent = s.fixTitle;
    el('preview-fix-desc').textContent = s.fixDesc;
    el('preview-cta-title').textContent = s.ctaTitle;
    el('preview-cta-sub').textContent = s.ctaSub;
    if (el('preview-top-brand')) el('preview-top-brand').textContent = s.brandName;
    el('preview-brand-name').textContent = s.brandName;
    el('preview-phone').textContent = s.phone;
  }

  /* ==========================================================================
     High-DPI 2x Retina Canvas 2D PNG Renderer (Zero External Dependencies)
     ========================================================================== */
  function roundRectPath(ctx, x, y, w, h, r) {
    const radius = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.arcTo(x + w, y, x + w, y + h, radius);
    ctx.arcTo(x + w, y + h, x, y + h, radius);
    ctx.arcTo(x, y + h, x, y, radius);
    ctx.arcTo(x, y, x + w, y, radius);
    ctx.closePath();
  }

  function wrapLines(ctx, text, maxWidth) {
    const words = String(text || '').split(/\s+/).filter(Boolean);
    if (!words.length) return [''];
    const lines = [];
    let current = words[0];
    for (let i = 1; i < words.length; i++) {
      const candidate = current + ' ' + words[i];
      if (ctx.measureText(candidate).width <= maxWidth) {
        current = candidate;
      } else {
        lines.push(current);
        current = words[i];
      }
    }
    lines.push(current);
    return lines;
  }

  function drawIssueVectorIcon(ctx, type, cx, cy) {
    ctx.save();
    ctx.lineWidth = 1.75;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    if (type === 'star') {
      ctx.strokeStyle = '#a67408';
      const outer = 8.4;
      const inner = 3.9;
      ctx.beginPath();
      for (let i = 0; i < 10; i++) {
        const r = i % 2 === 0 ? outer : inner;
        const angle = (Math.PI / 5) * i - Math.PI / 2;
        const px = cx + Math.cos(angle) * r;
        const py = cy + Math.sin(angle) * r;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.stroke();
    } else if (type === 'chat') {
      ctx.strokeStyle = '#a67408';
      ctx.beginPath();
      ctx.moveTo(cx - 6.5, cy - 6.5);
      ctx.lineTo(cx + 6.5, cy - 6.5);
      ctx.quadraticCurveTo(cx + 8, cy - 6.5, cx + 8, cy - 5);
      ctx.lineTo(cx + 8, cy + 3);
      ctx.quadraticCurveTo(cx + 8, cy + 4.5, cx + 6.5, cy + 4.5);
      ctx.lineTo(cx - 2.5, cy + 4.5);
      ctx.lineTo(cx - 7.5, cy + 8);
      ctx.lineTo(cx - 7.5, cy - 5);
      ctx.quadraticCurveTo(cx - 7.5, cy - 6.5, cx - 6.5, cy - 6.5);
      ctx.closePath();
      ctx.stroke();
    } else if (type === 'qr') {
      ctx.strokeStyle = '#24489c';
      ctx.fillStyle = '#24489c';
      ctx.strokeRect(cx - 7.5, cy - 7.5, 5.6, 5.6);
      ctx.strokeRect(cx + 1.9, cy - 7.5, 5.6, 5.6);
      ctx.strokeRect(cx - 7.5, cy + 1.9, 5.6, 5.6);
      ctx.fillRect(cx + 1.8, cy + 1.8, 2.5, 2.5);
      ctx.fillRect(cx + 5.2, cy + 1.8, 2.5, 2.5);
      ctx.fillRect(cx + 1.8, cy + 5.2, 2.5, 2.5);
      ctx.fillRect(cx + 5.2, cy + 5.2, 2.5, 2.5);
    } else if (type === 'globe') {
      ctx.strokeStyle = '#24489c';
      ctx.beginPath();
      ctx.arc(cx, cy, 8, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.ellipse(cx, cy, 3.6, 8, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(cx - 7.8, cy);
      ctx.lineTo(cx + 7.8, cy);
      ctx.stroke();
    }
    ctx.restore();
  }

  function renderReportCanvas() {
    const s = getState();
    const FONT = 'system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif';
    const W = 860;
    const PAD_X = 48;
    const PAD_TOP = 44;
    const PAD_BOTTOM = 44;
    const INNER_W = W - PAD_X * 2;
    const SCALE = 2; // 1720px wide high-res Retina PNG

    // Measure dynamic heights first on scratch context
    const scratch = document.createElement('canvas').getContext('2d');

    scratch.font = `800 26.5px ${FONT}`;
    const bizLines = wrapLines(scratch, s.bizName, INNER_W);

    scratch.font = `400 13.8px ${FONT}`;
    const issueTextW = INNER_W - 82;
    const measuredIssues = s.issues.map((iss) => {
      scratch.font = `700 15.2px ${FONT}`;
      const tLines = wrapLines(scratch, iss.title, issueTextW);
      scratch.font = `400 13.6px ${FONT}`;
      const dLines = wrapLines(scratch, iss.desc, issueTextW);
      const cardH = Math.max(76, 15 + tLines.length * 20 + 4 + dLines.length * 19 + 15);
      return { ...iss, tLines, dLines, cardH };
    });

    scratch.font = `700 15.4px ${FONT}`;
    const fixTitleLines = wrapLines(scratch, s.fixTitle, INNER_W - 40);
    scratch.font = `400 13.8px ${FONT}`;
    const fixDescLines = wrapLines(scratch, s.fixDesc, INNER_W - 40);
    const fixBoxH = 16 + fixTitleLines.length * 21 + 5 + fixDescLines.length * 19.5 + 16;

    // Total vertical layout calculation
    let totalH = PAD_TOP;
    totalH += 30; // top header + rule
    totalH += 20; // gap after rule
    totalH += bizLines.length * 33; // business title
    totalH += 6 + 20; // subtitle
    totalH += 20; // gap before metrics
    totalH += 88; // 3 metric cards
    totalH += 26; // gap before issues heading
    totalH += 24 + 13; // issues heading + gap
    measuredIssues.forEach((m, idx) => {
      totalH += m.cardH + (idx < measuredIssues.length - 1 ? 11 : 0);
    });
    totalH += 18; // gap before green fix box
    totalH += fixBoxH;
    totalH += 18; // gap before plans
    totalH += 108; // 3 plan boxes
    totalH += 18; // gap before royal CTA bar
    totalH += 74; // CTA bar
    totalH += PAD_BOTTOM;

    const canvas = document.createElement('canvas');
    canvas.width = Math.round(W * SCALE);
    canvas.height = Math.round(totalH * SCALE);
    const ctx = canvas.getContext('2d');
    ctx.scale(SCALE, SCALE);
    ctx.textBaseline = 'top';

    // Pure white report canvas
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, W, totalH);

    let y = PAD_TOP;

    // 1. Top Header Row
    ctx.font = `800 13.5px ${FONT}`;
    ctx.fillStyle = '#1d398b';
    ctx.textAlign = 'left';
    ctx.fillText('GOOGLE MAPS PROFILE AUDIT REPORT', PAD_X, y);

    ctx.font = `700 14px ${FONT}`;
    ctx.fillStyle = '#09856e';
    ctx.textAlign = 'right';
    ctx.fillText(`Prepared by ${s.brandName}`, W - PAD_X, y);
    ctx.textAlign = 'left';

    y += 28;
    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(PAD_X, y);
    ctx.lineTo(W - PAD_X, y);
    ctx.stroke();

    // 2. Business Name & Subtitle
    y += 20;
    ctx.font = `800 26.5px ${FONT}`;
    ctx.fillStyle = '#0f172a';
    bizLines.forEach((line) => {
      ctx.fillText(line, PAD_X, y);
      y += 33;
    });

    y += 4;
    ctx.font = `400 14.2px ${FONT}`;
    ctx.fillStyle = '#5b6b7f';
    ctx.fillText(s.subtitle, PAD_X, y);
    y += 20 + 20;

    // 3. Three Summary Metric Cards
    const metricGap = 15;
    const metricW = (INNER_W - metricGap * 2) / 3;
    const metricH = 88;
    const metrics = [
      {
        label: 'Current Google Rating',
        primary: s.ratingVal,
        secondary: ` ${s.ratingNote}`,
        state: s.ratingState
      },
      {
        label: 'Total Customer Reviews',
        primary: s.reviewsText,
        secondary: '',
        state: 'neutral'
      },
      {
        label: 'Official Website Link',
        primary: s.website,
        secondary: '',
        state: s.websiteState
      }
    ];

    metrics.forEach((m, idx) => {
      const mx = PAD_X + idx * (metricW + metricGap);
      roundRectPath(ctx, mx, y, metricW, metricH, 11);
      if (m.state === 'warn') {
        ctx.fillStyle = '#fbfbe6';
        ctx.strokeStyle = '#e4e6b5';
      } else if (m.state === 'good') {
        ctx.fillStyle = '#ecfdf5';
        ctx.strokeStyle = '#b7e4d0';
      } else {
        ctx.fillStyle = '#f7f9fc';
        ctx.strokeStyle = '#dfe5ee';
      }
      ctx.lineWidth = 1.4;
      ctx.fill();
      ctx.stroke();

      ctx.font = `400 13.6px ${FONT}`;
      ctx.fillStyle = '#4b5b6e';
      ctx.fillText(m.label, mx + 17, y + 17);

      const valColor = m.state === 'warn' ? '#c96a08' : (m.state === 'good' ? '#088060' : '#0f172a');
      ctx.font = `800 21.5px ${FONT}`;
      ctx.fillStyle = valColor;
      ctx.fillText(m.primary, mx + 17, y + 44);

      if (m.secondary) {
        const pWidth = ctx.measureText(m.primary).width;
        ctx.font = `700 15.5px ${FONT}`;
        ctx.fillText(m.secondary, mx + 17 + pWidth, y + 48.5);
      }
    });

    y += metricH + 26;

    // 4. Issues Heading & 4 Issue Cards
    ctx.font = `800 18.5px ${FONT}`;
    ctx.fillStyle = '#1d398b';
    ctx.fillText(s.issuesHeading, PAD_X, y);
    y += 24 + 13;

    measuredIssues.forEach((iss, idx) => {
      roundRectPath(ctx, PAD_X, y, INNER_W, iss.cardH, 11);
      ctx.fillStyle = '#ffffff';
      ctx.fill();
      ctx.strokeStyle = '#e5e9f0';
      ctx.lineWidth = 1.3;
      ctx.stroke();

      // Icon rounded square
      const ix = PAD_X + 16;
      const iy = y + 16;
      roundRectPath(ctx, ix, iy, 34, 34, 8);
      ctx.fillStyle = iss.theme === 'amber' ? '#fcf6d8' : '#eaf2fd';
      ctx.fill();
      drawIssueVectorIcon(ctx, iss.icon, ix + 17, iy + 17);

      // Title + Description
      let ty = y + 15;
      const tx = PAD_X + 64;
      ctx.font = `700 15.2px ${FONT}`;
      ctx.fillStyle = '#0f172a';
      iss.tLines.forEach((line) => {
        ctx.fillText(line, tx, ty);
        ty += 20;
      });
      ty += 3;
      ctx.font = `400 13.6px ${FONT}`;
      ctx.fillStyle = '#4b5b6e';
      iss.dLines.forEach((line) => {
        ctx.fillText(line, tx, ty);
        ty += 19;
      });

      y += iss.cardH + (idx < measuredIssues.length - 1 ? 11 : 0);
    });

    y += 18;

    // 5. Green Fix Box with Clipped Left Accent Bar
    ctx.save();
    roundRectPath(ctx, PAD_X, y, INNER_W, fixBoxH, 11);
    ctx.fillStyle = '#eafaf3';
    ctx.fill();
    ctx.clip();
    ctx.fillStyle = '#12996a';
    ctx.fillRect(PAD_X, y, 5.5, fixBoxH);
    ctx.restore();

    roundRectPath(ctx, PAD_X, y, INNER_W, fixBoxH, 11);
    ctx.strokeStyle = '#bcead6';
    ctx.lineWidth = 1.2;
    ctx.stroke();

    let fy = y + 16;
    ctx.font = `700 15.4px ${FONT}`;
    ctx.fillStyle = '#088060';
    fixTitleLines.forEach((line) => {
      ctx.fillText(line, PAD_X + 20, fy);
      fy += 21;
    });
    fy += 4;
    ctx.font = `400 13.8px ${FONT}`;
    ctx.fillStyle = '#111827';
    fixDescLines.forEach((line) => {
      ctx.fillText(line, PAD_X + 20, fy);
      fy += 19.5;
    });

    y += fixBoxH + 18;

    // 6. Three Pricing Cards
    const planGap = 14;
    const planW = (INNER_W - planGap * 2) / 3;
    const planH = 108;

    s.plans.forEach((pl, idx) => {
      const px = PAD_X + idx * (planW + planGap);
      roundRectPath(ctx, px, y, planW, planH, 11);
      ctx.fillStyle = pl.featured ? '#eff6ff' : '#f9fbfd';
      ctx.fill();
      ctx.strokeStyle = pl.featured ? '#3b76d8' : '#e2e8f0';
      ctx.lineWidth = pl.featured ? 1.8 : 1.3;
      ctx.stroke();

      const centerX = px + planW / 2;
      ctx.textAlign = 'center';

      ctx.font = `700 13.8px ${FONT}`;
      ctx.fillStyle = pl.featured ? '#1e3a8a' : '#1e293b';
      ctx.fillText(pl.term, centerX, y + 16);

      ctx.font = `800 18.5px ${FONT}`;
      ctx.fillStyle = pl.featured ? '#1d4ed8' : '#0f172a';
      ctx.fillText(pl.price, centerX, y + 40);

      ctx.font = `400 12.8px ${FONT}`;
      ctx.fillStyle = '#5b6b7f';
      const pDescLines = wrapLines(ctx, pl.desc, planW - 24);
      pDescLines.forEach((line, lIdx) => {
        ctx.fillText(line, centerX, y + 69 + lIdx * 16.5);
      });
    });
    ctx.textAlign = 'left';

    y += planH + 18;

    // 7. Bottom Royal-Indigo CTA Banner
    const ctaH = 74;
    const grad = ctx.createLinearGradient(PAD_X, y, W - PAD_X, y);
    grad.addColorStop(0, '#2c1697');
    grad.addColorStop(0.52, '#3123b8');
    grad.addColorStop(1, '#291aa1');

    roundRectPath(ctx, PAD_X, y, INNER_W, ctaH, 11);
    ctx.fillStyle = grad;
    ctx.fill();

    ctx.font = `700 15.8px ${FONT}`;
    ctx.fillStyle = '#ffffff';
    ctx.fillText(s.ctaTitle, PAD_X + 22, y + 16);

    ctx.font = `400 13.8px ${FONT}`;
    ctx.fillStyle = '#dce6ff';
    ctx.fillText(s.ctaSub, PAD_X + 22, y + 40);

    ctx.textAlign = 'right';
    ctx.font = `700 15.2px ${FONT}`;
    ctx.fillStyle = '#ffffff';
    ctx.fillText(s.brandName, W - PAD_X - 22, y + 17);

    ctx.font = `400 14.5px ${FONT}`;
    ctx.fillStyle = '#dce6ff';
    ctx.fillText(s.phone, W - PAD_X - 22, y + 40);
    ctx.textAlign = 'left';

    return canvas;
  }

  function slugify(str) {
    return String(str || 'business-profile')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 48) || 'business-profile';
  }

  function showStatus(msg) {
    const status = el('audit-status');
    if (!status) return;
    status.textContent = msg;
  }

  function downloadPNG() {
    const s = getState();
    const canvas = renderReportCanvas();
    const filename = `${slugify(s.bizName)}-google-maps-audit.png`;

    if (canvas.toBlob) {
      canvas.toBlob((blob) => {
        if (!blob) return;
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = filename;
        document.body.appendChild(link);
        link.click();
        link.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1500);
        showStatus(`Downloaded ${filename}`);
      }, 'image/png');
    } else {
      const link = document.createElement('a');
      link.href = canvas.toDataURL('image/png');
      link.download = filename;
      link.click();
      showStatus(`Downloaded ${filename}`);
    }
  }

  function buildWhatsAppSummary() {
    const s = getState();
    return [
      `*Google Maps Profile Audit Report*`,
      `Business: *${s.bizName}*`,
      `Location: ${s.subtitle.split('•')[0].trim()}`,
      `Current Rating: *${s.ratingVal} ${s.ratingNote}* | Reviews: *${s.reviewsText}* | Website: *${s.website}*`,
      '',
      `*Key Growth Points:*`,
      `• ${s.issues[0].title}`,
      `• ${s.issues[1].title}`,
      `• ${s.issues[2].title}`,
      `• ${s.issues[3].title}`,
      '',
      `Krishatech DRM handles review replies, Counter Review QR, and monthly WhatsApp reports starting at *Rs. 599 / month* (or *Rs. 6,999 / year* with a Free Website).`,
      `Reply *YES* to start your 1-month trial — ${s.brandName} (${s.phone})`
    ].join('\n');
  }

  function applySample(sample) {
    currentPreset = sample.preset || 'lodge';
    document.querySelectorAll('[data-audit-preset]').forEach((btn) => {
      const active = btn.dataset.auditPreset === currentPreset;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
    el('audit-biz-name').value = sample.bizName;
    el('audit-location').value = sample.location;
    el('audit-tagline').value = sample.tagline;
    el('audit-rating').value = sample.rating;
    el('audit-reviews').value = sample.reviews;
    el('audit-website').value = sample.website;
    el('audit-fix-title').value = sample.fixTitle;
    el('audit-fix-desc').value = sample.fixDesc;
    el('audit-cta-sub').value = sample.ctaSub;
    el('audit-brand-name').value = sample.brandName;
    el('audit-phone').value = sample.phone;
    el('audit-auto-sync').checked = true;
    syncAutoFields();
    renderPreview();
  }

  // Bind preset buttons
  document.querySelectorAll('[data-audit-preset]').forEach((btn) => {
    btn.addEventListener('click', () => {
      currentPreset = btn.dataset.auditPreset;
      document.querySelectorAll('[data-audit-preset]').forEach((b) => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      el('audit-auto-sync').checked = true;
      syncAutoFields();
      renderPreview();
      showStatus(`Applied ${PRESETS[currentPreset].label} audit wording`);
    });
  });

  // Bind primary inputs (trigger auto-sync when enabled)
  ['audit-biz-name', 'audit-location', 'audit-tagline', 'audit-rating', 'audit-reviews', 'audit-website'].forEach((id) => {
    const input = el(id);
    if (!input) return;
    const handler = () => {
      syncAutoFields();
      renderPreview();
    };
    input.addEventListener('input', handler);
    input.addEventListener('change', handler);
  });

  el('audit-auto-sync').addEventListener('change', () => {
    if (el('audit-auto-sync').checked) {
      syncAutoFields();
      renderPreview();
    }
  });

  // Bind manual override inputs inside Customize details
  [
    'audit-issue-1-title', 'audit-issue-1-desc',
    'audit-issue-2-title', 'audit-issue-2-desc',
    'audit-issue-3-title', 'audit-issue-3-desc',
    'audit-issue-4-title', 'audit-issue-4-desc',
    'audit-fix-title', 'audit-fix-desc',
    'audit-cta-title', 'audit-cta-sub',
    'audit-brand-name', 'audit-phone'
  ].forEach((id) => {
    const input = el(id);
    if (!input) return;
    input.addEventListener('input', () => {
      if (id.startsWith('audit-issue-')) el('audit-auto-sync').checked = false;
      renderPreview();
    });
  });

  // Action buttons
  el('audit-download-btn').addEventListener('click', downloadPNG);

  el('audit-copy-btn').addEventListener('click', async () => {
    const text = buildWhatsAppSummary();
    try {
      await navigator.clipboard.writeText(text);
      showStatus('Copied WhatsApp audit message');
    } catch (_) {
      showStatus('Select and copy from WhatsApp button instead');
    }
  });

  el('audit-whatsapp-btn').addEventListener('click', () => {
    const text = buildWhatsAppSummary();
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
  });

  el('audit-sample-btn').addEventListener('click', () => {
    applySample(MAHALAXMI_SAMPLE);
    showStatus('Loaded Mahalaxmi Yatri Niwas sample report');
  });

  el('audit-new-btn').addEventListener('click', () => {
    el('audit-biz-name').value = '';
    el('audit-location').value = 'Kolhapur';
    el('audit-rating').value = '3.8';
    el('audit-reviews').value = '120';
    el('audit-website').value = 'Not Listed';
    el('audit-auto-sync').checked = true;
    syncAutoFields();
    renderPreview();
    el('audit-biz-name').focus();
    showStatus('Ready for new business audit');
  });

  // Initialize with the exact reference report
  applySample(MAHALAXMI_SAMPLE);
})();
