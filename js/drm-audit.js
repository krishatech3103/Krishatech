/* Krisha Tech DRM — Business Profile Health Audit & Exact PNG Viewer / Exporter
   Zero external dependencies. Renders deterministic 2x Retina PNG for both View and Download. */
(function () {
  'use strict';

  const CATEGORIES = {
    lodge: {
      noun: 'lodge',
      audience: 'pilgrims and travelers',
      searchVerb: 'visiting',
      filterTarget: '4.0+ star stays',
      guestNoun: 'guests',
      checkoutVerb: 'check out',
      websiteAssets: 'room options, photos, and direct call button'
    },
    resort: {
      noun: 'resort',
      audience: 'families and weekend travelers',
      searchVerb: 'visiting',
      filterTarget: '4.0+ star stays',
      guestNoun: 'guests',
      checkoutVerb: 'check out',
      websiteAssets: 'stay packages, property photos, and direct booking inquiry button'
    },
    clinic: {
      noun: 'clinic',
      audience: 'patients and families',
      searchVerb: 'in',
      filterTarget: '4.0+ star clinics',
      guestNoun: 'patients',
      checkoutVerb: 'finish their consultation',
      websiteAssets: 'doctor profiles, OPD timings, and appointment call button'
    },
    restaurant: {
      noun: 'restaurant',
      audience: 'diners and families',
      searchVerb: 'in',
      filterTarget: '4.0+ star dining spots',
      guestNoun: 'diners',
      checkoutVerb: 'finish dining',
      websiteAssets: 'full menu, ambiance photos, and table inquiry button'
    },
    retail: {
      noun: 'store',
      audience: 'local shoppers',
      searchVerb: 'in',
      filterTarget: '4.0+ star stores',
      guestNoun: 'customers',
      checkoutVerb: 'complete their purchase',
      websiteAssets: 'product collections, store timings, and WhatsApp inquiry button'
    },
    salon: {
      noun: 'salon',
      audience: 'local clients',
      searchVerb: 'in',
      filterTarget: '4.0+ star salons',
      guestNoun: 'clients',
      checkoutVerb: 'finish their appointment',
      websiteAssets: 'service menu, work gallery, and appointment booking button'
    },
    coaching: {
      noun: 'institute',
      audience: 'students and parents',
      searchVerb: 'in',
      filterTarget: '4.0+ star academies',
      guestNoun: 'students and parents',
      checkoutVerb: 'attend a batch or demo',
      websiteAssets: 'courses, batch timings, results, and admission inquiry button'
    },
    service: {
      noun: 'business',
      audience: 'homeowners and commercial buyers',
      searchVerb: 'in',
      filterTarget: '4.0+ star service providers',
      guestNoun: 'clients',
      checkoutVerb: 'complete a service job',
      websiteAssets: 'service packages, installation photos, and one-tap call button'
    },
    auto: {
      noun: 'workshop',
      audience: 'vehicle owners',
      searchVerb: 'in',
      filterTarget: '4.0+ star garages',
      guestNoun: 'customers',
      checkoutVerb: 'pick up their vehicle',
      websiteAssets: 'service packages, workshop photos, and pickup booking button'
    },
    general: {
      noun: 'business',
      audience: 'local customers',
      searchVerb: 'in',
      filterTarget: '4.0+ star businesses',
      guestNoun: 'customers',
      checkoutVerb: 'visit your counter',
      websiteAssets: 'services, photos, timings, and direct WhatsApp call button'
    }
  };

  const BRAND_NAME = 'Krisha Tech DRM';
  const BRAND_PHONE = '7083330914';
  const DEFAULT_REPORT_LABEL = 'Business Profile Health Check';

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
      return { formatted: ratingNum.toFixed(1), note: '(Below 4.0)', state: 'warn', gap };
    }
    if (ratingNum < 4.5) {
      const gap = Math.max(0.1, Math.round((4.5 - ratingNum) * 10) / 10).toFixed(1);
      return { formatted: ratingNum.toFixed(1), note: '(Below 4.5)', state: 'warn', gap };
    }
    return { formatted: ratingNum.toFixed(1), note: '(Strong 4.5+)', state: 'good', gap: '0.0' };
  }

  function buildAuditReportData() {
    const el = (id) => document.getElementById(id);
    const bizName = el('audit-biz-name').value.trim();
    const location = el('audit-location').value.trim();
    const catKey = el('audit-category').value || 'lodge';
    const p = CATEGORIES[catKey] || CATEGORIES.lodge;
    const ratingNum = parseRating(el('audit-rating').value);
    const rMeta = getRatingMeta(ratingNum);
    const reviewsRaw = el('audit-reviews').value.trim() || '0';
    const reviewsText = /review/i.test(reviewsRaw) ? reviewsRaw : `${reviewsRaw} Reviews`;
    const webStatus = el('audit-website').value || 'Not Listed';
    const reviewsReplied = el('audit-replied').value || 'No';
    const photosUpdated = el('audit-photos').value || 'No';
    const city = extractCity(location);

    // Point 1: Rating
    let issue1;
    if (ratingNum < 4.0) {
      issue1 = {
        icon: 'star',
        theme: 'amber',
        title: `1. Rating Stuck at ${rMeta.formatted} Star (${rMeta.gap} Short of 4.0)`,
        desc: `Most ${p.audience} ${p.searchVerb} ${city} filter Google Maps for ${p.filterTarget}. Crossing 4.0 immediately puts your ${p.noun} back in front of new ${p.guestNoun}.`
      };
    } else if (ratingNum < 4.5) {
      issue1 = {
        icon: 'star',
        theme: 'amber',
        title: `1. Rating at ${rMeta.formatted} Star (${rMeta.gap} Short of 4.5 Top Tier)`,
        desc: `Many ${p.audience} ${p.searchVerb} ${city} compare top-rated listings first. Moving past 4.5 helps your ${p.noun} stand out clearly against nearby competitors.`
      };
    } else {
      issue1 = {
        icon: 'star',
        theme: 'blue',
        title: `1. Protect & Grow Your ${rMeta.formatted} Star Reputation`,
        desc: `Consistent fresh reviews keep your ${p.noun} trusted by ${p.audience} ${p.searchVerb} ${city} so newer listings do not overtake your local visibility.`
      };
    }

    // Point 2: Reviews Replied (Yes / No)
    const issue2 = reviewsReplied === 'No'
      ? {
          icon: 'chat',
          theme: 'amber',
          title: '2. Unreplied Customer Reviews',
          desc: 'When new visitors see unanswered reviews, it looks like management does not care. Polite owner replies build instant trust and show active service.'
        }
      : {
          icon: 'chat',
          theme: 'blue',
          title: '2. Keep Review Replies Consistent & Timely',
          desc: 'Your profile has owner replies active. Maintaining prompt, thoughtful responses on every new and recent review strengthens customer trust even further.'
        };

    // Point 3: Photos Updated (Yes / No) + Counter Review QR
    const issue3 = photosUpdated === 'No'
      ? {
          icon: 'qr',
          theme: 'amber',
          title: '3. Outdated Profile Photos & Missing Counter Review QR',
          desc: `Old or missing photos reduce walk-in confidence, and happy ${p.guestNoun} ${p.checkoutVerb} without rating you. Updated photos plus a desk QR code capture 5-star reviews in 10 seconds.`
        }
      : {
          icon: 'qr',
          theme: 'blue',
          title: '3. Add a Counter Review QR for Daily Feedback',
          desc: `Your photos are updated, yet many happy ${p.guestNoun} still ${p.checkoutVerb} without posting a rating. A simple desk QR code lets satisfied visitors leave a review in 10 seconds.`
        };

    // Point 4: Official Website
    let issue4;
    if (webStatus === 'Listed') {
      issue4 = {
        icon: 'globe',
        theme: 'blue',
        title: '4. Sync Website Enquiries With Google Maps Updates',
        desc: `Keeping timings, seasonal offers, and one-tap WhatsApp actions synced across your website and Google Maps turns more searches into direct customer visits.`
      };
    } else if (webStatus === 'Outdated Link') {
      issue4 = {
        icon: 'globe',
        theme: 'amber',
        title: '4. Outdated or Slow Website Link on Google Maps',
        desc: `Replacing a slow or broken link with a fast mobile website showing your ${p.websiteAssets} converts more Google searches into direct customer visits.`
      };
    } else if (webStatus === 'Social Page Only') {
      issue4 = {
        icon: 'globe',
        theme: 'amber',
        title: '4. No Dedicated Official Website on Google Maps',
        desc: `Social pages hide key details behind logins. An official website with your ${p.websiteAssets} converts more Google searches into real customer visits.`
      };
    } else {
      issue4 = {
        icon: 'globe',
        theme: 'blue',
        title: '4. No Official Website on Google Maps',
        desc: `Adding an official website with your ${p.websiteAssets} converts more Google searches into real customer visits.`
      };
    }

    const gapCount =
      (ratingNum < 4.5 ? 1 : 0) +
      (reviewsReplied === 'No' ? 1 : 0) +
      (photosUpdated === 'No' ? 1 : 0) +
      (webStatus !== 'Listed' ? 1 : 0);

    const issuesHeading = gapCount >= 3
      ? '4 Issues Affecting Your Local Customers'
      : '4 Key Findings From Your Business Profile Check';

    const ctaTitle = ratingNum < 4.0
      ? 'Want to push your rating past 4.0 Stars?'
      : (ratingNum < 4.5 ? 'Want to push your rating past 4.5 Stars?' : 'Want hands-free Google Maps & review care?');

    return {
      bizName,
      subtitle: `${location} • ${DEFAULT_REPORT_LABEL}`,
      ratingVal: `${rMeta.formatted} ★`,
      ratingNote: rMeta.note,
      ratingState: rMeta.state,
      reviewsText,
      website: webStatus,
      websiteState: webStatus === 'Listed' ? 'good' : 'warn',
      issuesHeading,
      issues: [issue1, issue2, issue3, issue4],
      fixTitle: `How ${BRAND_NAME} Fixes Everything (Zero Daily Effort for You)`,
      fixDesc: 'We manage your review replies (all new + last 60 days), provide a printable Counter Review QR, update photos/timings, and send a monthly WhatsApp feedback report.',
      plans: [
        { term: '1 Month (30 Days)', price: 'Rs. 599 / month', desc: 'GBP Management, Review Reply', featured: false },
        { term: '6 Months (Save Money)', price: 'Rs. 3,299 / 6 months', desc: 'Same Benefits • Saves Money', featured: false },
        { term: '1 Year (Best Value)', price: 'Rs. 6,999 / year', desc: 'Same + Free Website', featured: true }
      ],
      ctaTitle,
      ctaSub: 'Reply “YES” on WhatsApp to start your Rs. 599 trial.',
      brandName: BRAND_NAME,
      phone: BRAND_PHONE
    };
  }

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

  function drawIssueVectorIcon(ctx, type, theme, cx, cy) {
    const strokeColor = theme === 'amber' ? '#a67408' : '#24489c';
    ctx.save();
    ctx.lineWidth = 1.75;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = strokeColor;
    ctx.fillStyle = strokeColor;

    if (type === 'star') {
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
      ctx.strokeRect(cx - 7.5, cy - 7.5, 5.6, 5.6);
      ctx.strokeRect(cx + 1.9, cy - 7.5, 5.6, 5.6);
      ctx.strokeRect(cx - 7.5, cy + 1.9, 5.6, 5.6);
      ctx.fillRect(cx + 1.8, cy + 1.8, 2.5, 2.5);
      ctx.fillRect(cx + 5.2, cy + 1.8, 2.5, 2.5);
      ctx.fillRect(cx + 1.8, cy + 5.2, 2.5, 2.5);
      ctx.fillRect(cx + 5.2, cy + 5.2, 2.5, 2.5);
    } else if (type === 'globe') {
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

  function renderReportCanvas(s) {
    const FONT = 'system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif';
    const W = 860;
    const PAD_X = 48;
    const PAD_TOP = 44;
    const PAD_BOTTOM = 44;
    const INNER_W = W - PAD_X * 2;
    const SCALE = 2;

    const scratch = document.createElement('canvas').getContext('2d');

    scratch.font = `800 26.5px ${FONT}`;
    const bizLines = wrapLines(scratch, s.bizName, INNER_W);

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

    let totalH = PAD_TOP;
    totalH += 30;
    totalH += 20;
    totalH += bizLines.length * 33;
    totalH += 6 + 20;
    totalH += 20;
    totalH += 88;
    totalH += 26;
    totalH += 24 + 13;
    measuredIssues.forEach((m, idx) => {
      totalH += m.cardH + (idx < measuredIssues.length - 1 ? 11 : 0);
    });
    totalH += 18;
    totalH += fixBoxH;
    totalH += 18;
    totalH += 108;
    totalH += 18;
    totalH += 74;
    totalH += PAD_BOTTOM;

    const canvas = document.createElement('canvas');
    canvas.width = Math.round(W * SCALE);
    canvas.height = Math.round(totalH * SCALE);
    const ctx = canvas.getContext('2d');
    ctx.scale(SCALE, SCALE);
    ctx.textBaseline = 'top';

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, W, totalH);

    let y = PAD_TOP;

    // 1. Top Header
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

    // 2. Business Title & Subtitle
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
    y += 40;

    // 3. Summary Metric Cards
    const metricGap = 15;
    const metricW = (INNER_W - metricGap * 2) / 3;
    const metricH = 88;
    const metrics = [
      { label: 'Current Google Rating', primary: s.ratingVal, secondary: ` ${s.ratingNote}`, state: s.ratingState },
      { label: 'Total Customer Reviews', primary: s.reviewsText, secondary: '', state: 'neutral' },
      { label: 'Official Website Link', primary: s.website, secondary: '', state: s.websiteState }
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
      ctx.font = `800 21px ${FONT}`;
      ctx.fillStyle = valColor;
      ctx.fillText(m.primary, mx + 17, y + 44);

      if (m.secondary) {
        const pWidth = ctx.measureText(m.primary).width;
        ctx.font = `700 15.2px ${FONT}`;
        ctx.fillText(m.secondary, mx + 17 + pWidth, y + 48.5);
      }
    });

    y += metricH + 26;

    // 4. Findings Heading & 4 Cards
    ctx.font = `800 18.5px ${FONT}`;
    ctx.fillStyle = '#1d398b';
    ctx.fillText(s.issuesHeading, PAD_X, y);
    y += 37;

    measuredIssues.forEach((iss, idx) => {
      roundRectPath(ctx, PAD_X, y, INNER_W, iss.cardH, 11);
      ctx.fillStyle = '#ffffff';
      ctx.fill();
      ctx.strokeStyle = '#e5e9f0';
      ctx.lineWidth = 1.3;
      ctx.stroke();

      const ix = PAD_X + 16;
      const iy = y + 16;
      roundRectPath(ctx, ix, iy, 34, 34, 8);
      ctx.fillStyle = iss.theme === 'amber' ? '#fcf6d8' : '#eaf2fd';
      ctx.fill();
      drawIssueVectorIcon(ctx, iss.icon, iss.theme, ix + 17, iy + 17);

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

    // 5. Green Solution Box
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

    // 6. Pricing Cards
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

  const boundInputs = new WeakSet();

  function initKrishaDrmAudit() {
    const bizInput = document.getElementById('audit-biz-name');
    if (!bizInput || boundInputs.has(bizInput)) return;
    boundInputs.add(bizInput);

    const locInput = document.getElementById('audit-location');
    const viewBtn = document.getElementById('audit-view-btn');
    const downloadBtn = document.getElementById('audit-download-btn');
    const statusEl = document.getElementById('audit-status');
    const modal = document.getElementById('audit-preview-modal');
    const modalImg = document.getElementById('audit-rendered-png');
    const modalClose = document.getElementById('audit-modal-close');

    let activeObjectUrl = null;

    const setStatus = (msg, isError = false) => {
      if (!statusEl) return;
      statusEl.textContent = msg;
      statusEl.classList.toggle('error', isError);
    };

    const validateInputs = () => {
      if (!bizInput.value.trim()) {
        setStatus('Please enter your business name to check your profile health.', true);
        bizInput.focus();
        return false;
      }
      if (!locInput.value.trim()) {
        setStatus('Please enter your area and city (e.g. Mahadwar Rd, Kolhapur).', true);
        locInput.focus();
        return false;
      }
      setStatus('');
      return true;
    };

    viewBtn.addEventListener('click', () => {
      if (!validateInputs()) return;
      const reportData = buildAuditReportData();
      const canvas = renderReportCanvas(reportData);
      if (canvas.toBlob) {
        canvas.toBlob((blob) => {
          if (!blob) return;
          if (activeObjectUrl) URL.revokeObjectURL(activeObjectUrl);
          activeObjectUrl = URL.createObjectURL(blob);
          modalImg.src = activeObjectUrl;
          if (modal && typeof modal.showModal === 'function') modal.showModal();
          else modal.setAttribute('open', '');
        }, 'image/png');
      } else {
        modalImg.src = canvas.toDataURL('image/png');
        if (modal && typeof modal.showModal === 'function') modal.showModal();
        else modal.setAttribute('open', '');
      }
    });

    downloadBtn.addEventListener('click', () => {
      if (!validateInputs()) return;
      const reportData = buildAuditReportData();
      const canvas = renderReportCanvas(reportData);
      const filename = `${slugify(reportData.bizName)}-profile-audit.png`;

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
          setStatus(`Downloaded ${filename}`);
        }, 'image/png');
      } else {
        const link = document.createElement('a');
        link.href = canvas.toDataURL('image/png');
        link.download = filename;
        link.click();
        setStatus(`Downloaded ${filename}`);
      }
    });

    if (modal && modalClose) {
      const closeModal = () => {
        if (typeof modal.close === 'function' && modal.open) modal.close();
        else modal.removeAttribute('open');
      };
      modalClose.addEventListener('click', closeModal);
      modal.addEventListener('click', (event) => {
        if (event.target === modal) closeModal();
      });
    }
  }

  window.initKrishaDrmAudit = initKrishaDrmAudit;
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initKrishaDrmAudit);
  } else {
    initKrishaDrmAudit();
  }
})();
