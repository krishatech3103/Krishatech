/* A local self-check. The text view, preview and 2× PNG share the same findings. */
(() => {
  'use strict';

  const byId = id => document.getElementById(id);
  const business = byId('audit-biz-name');
  const area = byId('audit-location');
  const rating = byId('audit-rating');
  const reviews = byId('audit-reviews');
  const replied = byId('audit-replied');
  const photos = byId('audit-photos');
  const website = byId('audit-website');

  const websiteTips = {
    'Listed': ['Website linked', 'Check that your contact details and timings match on your website and Google Maps.'],
    'Not listed': ['No website listed', 'If you have a website, add its link so people can see what you offer.'],
    'Broken link': ['Update your website link', 'Replace the old link and open it on your phone to check it works.'],
    'Social link': ['Social media link only', 'If you have a website, add its address in the website field.'],
    'Not sure': ['Check your website link', 'Open your profile on Google Maps and tap Website to check the link.']
  };
  const replyTips = {
    'Yes': ['You reply to reviews', 'Keep replies personal and helpful. Take private matters offline.'],
    'Sometimes': ['Review replies', 'Check recent reviews for questions or concerns that still need a reply.'],
    'No': ['Start replying to reviews', 'Thank customers for feedback and respond politely to concerns.'],
    'Not sure': ['Check recent replies', 'Open your reviews and look for customer questions that need an answer.']
  };
  const photoTips = {
    'Yes': ['Photos are up to date', 'Add new photos when your premises, products or services change.'],
    'No': ['Refresh your photos', 'Add clear, recent photos that show customers what to expect.'],
    'Not sure': ['Check your photos', 'Look at the photos on your profile. Update any that no longer reflect your business.']
  };

  function buildAuditReportData() {
    const count = reviews.valueAsNumber;
    const hasRating = count > 0 && rating.value !== '';
    const score = hasRating ? rating.valueAsNumber.toFixed(1) : '';
    const ratingVal = hasRating ? score + ' ★' : count === 0 ? 'No rating yet' : 'Not entered';
    const reviewsText = count.toLocaleString('en-IN') + (count === 1 ? ' review' : ' reviews');
    let scoreTip;
    if (count === 0) {
      scoreTip = ['No reviews yet', 'Invite customers to share honest feedback using your review link or QR code.'];
    } else if (!hasRating) {
      scoreTip = ['Rating not entered', 'You can find your current rating next to your business name on Google Maps.'];
    } else if (rating.valueAsNumber < 4) {
      scoreTip = ['Your rating is ' + score + ' out of 5', 'Read the latest feedback and choose one thing to improve.'];
    } else {
      scoreTip = ['Your rating is ' + score + ' out of 5', 'Check what customers value and where they suggest improvements.'];
    }
    const replyTip = count === 0
      ? ['When your first review arrives', 'Reply to any questions and thank the customer for their feedback.']
      : replyTips[replied.value];
    function point(icon, [title, desc], needsAttention) {
      return { icon, title, desc, theme: needsAttention ? 'amber' : 'blue' };
    }
    return {
      bizName: business.value.trim(),
      subtitle: area.value.trim() + ' • Business Profile Health Check',
      ratingVal,
      ratingNote: hasRating ? '(out of 5)' : '',
      ratingState: !hasRating ? 'neutral' : rating.valueAsNumber < 4 ? 'warn' : 'good',
      reviewsText,
      website: website.value,
      websiteState: website.value === 'Listed' ? 'good' : website.value === 'Not sure' ? 'neutral' : 'warn',
      issuesHeading: 'Suggestions based on your answers',
      issues: [
        point('star', scoreTip, hasRating && rating.valueAsNumber < 4),
        point('chat', replyTip, count > 0 && ['No', 'Sometimes'].includes(replied.value)),
        point('qr', photoTips[photos.value], photos.value === 'No'),
        point('globe', websiteTips[website.value], ['Broken link', 'Not listed'].includes(website.value))
      ],
      fixTitle: 'How Krisha Tech can help',
      fixDesc: 'Google Business Profile is free. Our management fee covers review replies, a QR code for honest feedback and a monthly WhatsApp report. Prices are per location.',
      plans: [
        { term: '1 Month (30 Days)', price: 'Rs. 599 / month', desc: 'Review replies, QR code and monthly report' },
        { term: '6 Months (Save Money)', price: 'Rs. 3,299 / 6 months', desc: 'Also includes photo, timing and offer updates' },
        { term: '1 Year (Best Value)', price: 'Rs. 6,999 / year', desc: 'Also includes a website and an available .com domain', featured: true }
      ],
      ctaTitle: 'Need help with your profile?',
      ctaSub: 'Call or WhatsApp us to discuss your options.',
      brandName: 'Krisha Tech DRM',
      phone: '7083330914'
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
    const measuredIssues = s.issues.map((iss, idx) => {
      scratch.font = `700 15.2px ${FONT}`;
      const tLines = wrapLines(scratch, (idx + 1) + '. ' + iss.title, issueTextW);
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
      ctx.fillText(line, PAD_X, y, INNER_W);
      y += 33;
    });

    y += 4;
    ctx.font = `400 14.2px ${FONT}`;
    ctx.fillStyle = '#5b6b7f';
    ctx.fillText(s.subtitle, PAD_X, y, INNER_W);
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
      ctx.fillText(m.primary, mx + 17, y + 44, metricW - 34);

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

  const form = byId('audit-form');
  const results = byId('audit-results');
  const status = byId('audit-status');
  const modal = byId('audit-preview-modal');
  const preview = byId('audit-rendered-png');
  const share = byId('share-report');
  const download = byId('audit-download-btn');
  const showPreview = byId('show-preview');
  let file;
  let imageUrl;
  let generation = 0;

  // Keep any previously typed values available if the count was changed by mistake.
  function syncReviewFields() {
    const empty = reviews.valueAsNumber === 0;
    rating.disabled = replied.disabled = empty;
    byId('rating-hint').textContent = empty ? 'No reviews yet. Skip the rating and replies.' : 'Leave blank if there’s no rating.';
  }
  reviews.addEventListener('input', syncReviewFields);
  window.addEventListener('pageshow', syncReviewFields);
  syncReviewFields();

  for (const field of [business, area]) {
    field.addEventListener('input', () => field.setCustomValidity(''));
  }

  function resetExport() {
    generation++;
    if (imageUrl) URL.revokeObjectURL(imageUrl);
    preview.removeAttribute('src');
    imageUrl = file = null;
    share.hidden = true;
    download.disabled = showPreview.disabled = true;
    status.textContent = '';
    status.classList.remove('error');
  }

  function renderSummary(report) {
    byId('result-name').textContent = report.bizName;
    byId('result-summary').textContent = [
      area.value.trim(), byId('audit-category').value, report.reviewsText,
      report.ratingNote ? report.ratingVal : ''
    ].filter(Boolean).join(' · ');
    byId('findings').replaceChildren(...report.issues.map(issue => {
      const item = document.createElement('li');
      const title = document.createElement('h3');
      const info = document.createElement('p');
      title.textContent = issue.title;
      info.textContent = issue.desc;
      item.append(title, info);
      return item;
    }));
    form.hidden = true;
    results.hidden = false;
    byId('result-name').focus({ preventScroll: true });
    results.scrollIntoView({ block: 'start' });
  }

  // Prepare one image for all actions. Ignore late encodes after Edit or Reset.
  async function prepareExport(report) {
    const current = generation;
    try {
      const canvas = renderReportCanvas(report);
      const blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/png'));
      if (generation !== current) return;
      if (!blob) throw new Error('Image unavailable');
      const slug = report.bizName.toLowerCase().replace(/[^\p{L}\p{M}\p{N}]+/gu, '-').replace(/^-+|-+$/g, '').slice(0, 54);
      file = new File([blob], (slug || 'business') + '-profile-audit.png', { type: 'image/png' });
      imageUrl = URL.createObjectURL(file);
      preview.src = imageUrl;
      download.disabled = showPreview.disabled = false;
      share.hidden = !(navigator.share && navigator.canShare?.({ files: [file] }));
    } catch {
      status.classList.add('error');
      status.textContent = 'We could not create the image. Edit your answers and try again.';
    }
  }

  form.addEventListener('submit', event => {
    event.preventDefault();
    for (const field of [business, area]) {
      if (!field.value.trim()) {
        field.setCustomValidity(field === business ? 'Enter your business name.' : 'Enter your area and city.');
        field.reportValidity();
        return;
      }
    }
    resetExport();
    const report = buildAuditReportData();
    renderSummary(report);
    prepareExport(report);
  });

  function returnToForm(clear) {
    resetExport();
    if (clear) form.reset();
    syncReviewFields();
    results.hidden = true;
    form.hidden = false;
    form.scrollIntoView({ block: 'start' });
    business.focus({ preventScroll: true });
  }
  byId('edit-audit').addEventListener('click', () => returnToForm(false));
  byId('reset-audit').addEventListener('click', () => returnToForm(true));

  function downloadReport() {
    if (!imageUrl) return;
    const link = document.createElement('a');
    link.href = imageUrl;
    link.download = file.name;
    document.body.appendChild(link);
    link.click();
    link.remove();
    status.textContent = 'Download requested. Look for ' + file.name + ' in your downloads.';
  }
  download.addEventListener('click', downloadReport);
  byId('save-preview').addEventListener('click', downloadReport);
  const zoom = byId('zoom-report');
  function setZoom(enlarged) {
    preview.classList.toggle('enlarged', enlarged);
    zoom.textContent = enlarged ? 'Fit to screen' : 'Zoom in';
    preview.parentElement.scrollTo(0, 0);
  }
  zoom.addEventListener('click', () => setZoom(!preview.classList.contains('enlarged')));
  showPreview.addEventListener('click', () => {
    modal.showModal();
    setZoom(false);
  });
  byId('audit-modal-close').addEventListener('click', () => modal.close());
  modal.addEventListener('click', event => {
    if (event.target === modal) modal.close();
  });
  share.addEventListener('click', async () => {
    try {
      await navigator.share({ files: [file], title: 'Business profile check' });
    } catch (error) {
      if (error.name !== 'AbortError') status.textContent = 'Download the report to share it as an image.';
    }
  });
})();
