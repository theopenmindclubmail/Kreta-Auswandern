import {
  COVER_DATA,
  CTA_DATA,
  DOCUMENT_META,
  INTRO_DATA,
  MISTAKES_DATA,
} from '../data/checklistContent';

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export function buildStandaloneHtml(ctaUrl: string = DOCUMENT_META.defaultCtaUrl): string {
  const safeCtaUrl = escapeHtml(ctaUrl.trim() || DOCUMENT_META.defaultCtaUrl);

  const mistakePagesHtml = MISTAKES_DATA.map(
    (item, idx) => `
    <!-- SEITE ${item.pageNumber}: ${escapeHtml(item.badge)} -->
    <section class="page content-page">
      <header class="page-header">
        <span class="header-left">${escapeHtml(DOCUMENT_META.headerLeft)}</span>
        <span class="header-right">${escapeHtml(DOCUMENT_META.headerRight)}</span>
      </header>
      <div class="header-rule"><span class="header-rule-accent"></span></div>

      <main class="page-body">
        <div class="badge-row">
          <span class="error-badge">${escapeHtml(item.badge)}</span>
          <span class="progress-index">0${idx + 1} / 07</span>
        </div>

        <h1 class="mistake-headline">${escapeHtml(item.headline).replace('und die 9–11 %', 'und<br />die 9–11&nbsp;%')}</h1>
        <hr class="subtle-rule" />

        <div class="callout-box risk-box">
          <div class="callout-label risk-label">
            <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M8 1.5L14.8 13.5H1.2L8 1.5Z" stroke="#B91C1C" stroke-width="1.5" stroke-linejoin="round"/>
              <path d="M8 6V9.5" stroke="#B91C1C" stroke-width="1.5" stroke-linecap="round"/>
              <circle cx="8" cy="11.6" r="0.8" fill="#B91C1C"/>
            </svg>
            <span>DAS RISIKO</span>
          </div>
          <p class="callout-text">${escapeHtml(item.risk)}</p>
        </div>

        <div class="callout-box solution-box">
          <div class="callout-label solution-label">
            <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <circle cx="8" cy="8" r="6.5" stroke="#15803D" stroke-width="1.4"/>
              <path d="M5 8.2L7 10.2L11.2 5.8" stroke="#15803D" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
            <span>DIE LÖSUNG</span>
          </div>
          <p class="callout-text">${escapeHtml(item.solution)}</p>
        </div>

        <div class="merksatz-box">
          <div class="merksatz-label">MERKSATZ</div>
          <p class="merksatz-text">${escapeHtml(item.takeaway)}</p>
        </div>
      </main>

      <footer class="page-footer">
        <span class="footer-left">Kreta Praxis-Checkliste 2026/2027 · Kapital- &amp; Rechtsschutz-Leitfaden</span>
        <span class="footer-right">Seite ${item.pageNumber} von ${DOCUMENT_META.totalPages}</span>
      </footer>
    </section>`
  ).join('\n');

  return `<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Die 7 teuersten Fehler beim Immobilienkauf &amp; Auswandern auf Kreta</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />
  <style>
    @page {
      size: A4 portrait;
      margin: 0;
    }

    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    html, body {
      font-family: 'Plus Jakarta Sans', 'DejaVu Sans', -apple-system, BlinkMacSystemFont, sans-serif;
      color: #1E293B;
      background: #E2E8F0;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }

    .page {
      width: 210mm;
      height: 297mm;
      margin: 12mm auto;
      position: relative;
      overflow: hidden;
      background: #FFFFFF;
      box-shadow: 0 12px 32px rgba(15, 44, 76, 0.12);
      page-break-after: always;
      break-after: page;
    }

    .page:last-child {
      page-break-after: auto;
      break-after: auto;
    }

    @media print {
      html, body {
        background: #FFFFFF;
      }
      .page {
        margin: 0;
        box-shadow: none;
      }
    }

    /* SEITE 1: COVER */
    .cover-page {
      background: #0F2C4C;
      color: #FFFFFF;
      padding: 22mm;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
    }

    .cover-frame-outer {
      position: absolute;
      inset: 8.5mm;
      border: 0.75pt solid rgba(197, 155, 39, 0.55);
      pointer-events: none;
    }

    .cover-frame-inner {
      position: absolute;
      inset: 11.5mm;
      border: 0.4pt solid rgba(197, 155, 39, 0.25);
      pointer-events: none;
    }

    .cover-compass {
      position: absolute;
      right: 22mm;
      bottom: 48mm;
      width: 56mm;
      height: 56mm;
      opacity: 0.3;
      pointer-events: none;
    }

    .cover-top {
      position: relative;
      z-index: 2;
      padding-top: 4mm;
    }

    .cover-kicker {
      display: flex;
      align-items: center;
      gap: 10pt;
      font-size: 8.5pt;
      font-weight: 700;
      letter-spacing: 1.8pt;
      color: #E2C56D;
      margin-bottom: 16mm;
    }

    .cover-kicker-line {
      width: 13mm;
      height: 2pt;
      background: #C59B27;
      display: inline-block;
    }

    .cover-badge {
      display: inline-block;
      background: #173B63;
      border: 1pt solid #C59B27;
      color: #C59B27;
      font-size: 9.5pt;
      font-weight: 700;
      letter-spacing: 0.4pt;
      padding: 6pt 14pt;
      border-radius: 3pt;
      margin-bottom: 11mm;
    }

    .cover-title {
      font-family: 'Playfair Display', 'DejaVu Serif', Georgia, serif;
      font-size: 27pt;
      font-weight: 700;
      line-height: 1.24;
      color: #FFFFFF;
      margin-bottom: 8mm;
    }

    .cover-divider {
      display: flex;
      align-items: center;
      margin-bottom: 9mm;
    }

    .cover-divider-gold {
      width: 38mm;
      height: 3pt;
      background: #C59B27;
    }

    .cover-divider-rest {
      flex: 1;
      height: 0.6pt;
      background: rgba(197, 155, 39, 0.35);
    }

    .cover-subtitle {
      font-size: 13pt;
      line-height: 1.55;
      color: #E2E8F0;
      max-width: 155mm;
    }

    .cover-bottom {
      position: relative;
      z-index: 2;
    }

    .cover-mid-rule {
      width: 90mm;
      height: 1.5pt;
      background: linear-gradient(to right, rgba(197, 155, 39, 0.65) 55%, rgba(197, 155, 39, 0.25) 55%);
      margin-bottom: 36mm;
    }

    .cover-footer-line {
      border-top: 0.6pt solid rgba(197, 155, 39, 0.45);
      padding-top: 5mm;
      font-size: 9.5pt;
      color: #E2C56D;
    }

    /* SEITEN 2-10: KOPF- & FUSSZEILE */
    .content-page {
      padding: 13mm 19mm 14mm 19mm;
      display: flex;
      flex-direction: column;
    }

    .page-header {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      padding-bottom: 3.5mm;
    }

    .header-left {
      font-size: 8.5pt;
      font-weight: 700;
      color: #0F2C4C;
    }

    .header-right {
      font-size: 8.5pt;
      color: #64748B;
    }

    .header-rule {
      height: 0.6pt;
      background: #E2E8F0;
      position: relative;
      margin-bottom: 10mm;
    }

    .header-rule-accent {
      position: absolute;
      left: 0;
      top: -0.5pt;
      width: 15mm;
      height: 1.5pt;
      background: #C59B27;
    }

    .page-body {
      flex: 1;
      display: flex;
      flex-direction: column;
    }

    .page-footer {
      border-top: 0.6pt solid #E2E8F0;
      padding-top: 3.5mm;
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-top: auto;
    }

    .footer-left {
      font-size: 8pt;
      color: #64748B;
    }

    .footer-right {
      font-size: 8.5pt;
      font-weight: 700;
      color: #0F2C4C;
    }

    /* SEITE 2: EINLEITUNG */
    .section-kicker {
      font-size: 9pt;
      font-weight: 700;
      letter-spacing: 1.8pt;
      color: #C59B27;
      margin-bottom: 4.5mm;
    }

    .intro-headline {
      font-family: 'Playfair Display', 'DejaVu Serif', Georgia, serif;
      font-size: 23pt;
      font-weight: 700;
      line-height: 1.24;
      color: #0F2C4C;
      margin-bottom: 5.5mm;
    }

    .accent-rule {
      display: flex;
      align-items: center;
      margin-bottom: 9mm;
    }

    .accent-rule-gold {
      width: 26mm;
      height: 2.5pt;
      background: #C59B27;
    }

    .accent-rule-rest {
      flex: 1;
      height: 0.5pt;
      background: #E2E8F0;
    }

    .intro-paragraph {
      font-size: 11.5pt;
      line-height: 1.62;
      color: #1E293B;
      margin-bottom: 6.5mm;
    }

    .legal-box {
      margin-top: auto;
      margin-bottom: 10mm;
      background: #F8FAFC;
      border: 0.75pt solid #CBD5E1;
      border-left: 4pt solid #0F2C4C;
      border-radius: 4pt;
      padding: 6.5mm 7.5mm;
    }

    .legal-kicker {
      font-size: 8.5pt;
      font-weight: 700;
      letter-spacing: 1.4pt;
      color: #0F2C4C;
      margin-bottom: 3mm;
    }

    .legal-text {
      font-size: 10pt;
      line-height: 1.55;
      color: #1E293B;
    }

    /* SEITEN 3-9: FEHLER */
    .badge-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 5.5mm;
    }

    .error-badge {
      display: inline-block;
      background: #C59B27;
      color: #0F2C4C;
      font-size: 9.5pt;
      font-weight: 700;
      letter-spacing: 1.2pt;
      padding: 4.5pt 13pt;
      border-radius: 3pt;
    }

    .progress-index {
      font-size: 8.5pt;
      color: #64748B;
      font-variant-numeric: tabular-nums;
    }

    .mistake-headline {
      font-family: 'Playfair Display', 'DejaVu Serif', Georgia, serif;
      font-size: 19.5pt;
      font-weight: 700;
      line-height: 1.28;
      color: #0F2C4C;
      margin-bottom: 5.5mm;
    }

    .subtle-rule {
      border: none;
      border-top: 0.7pt solid #E2E8F0;
      margin-bottom: 7.5mm;
    }

    .callout-box {
      border-radius: 4pt;
      padding: 6.5mm 7.5mm;
      margin-bottom: 7mm;
    }

    .risk-box {
      background: #FEF2F2;
      border: 0.6pt solid #FECACA;
      border-left: 4.5pt solid #B91C1C;
    }

    .solution-box {
      background: #F0FDF4;
      border: 0.6pt solid #BBF7D0;
      border-left: 4.5pt solid #15803D;
    }

    .callout-label {
      display: flex;
      align-items: center;
      gap: 5.5pt;
      font-size: 9.5pt;
      font-weight: 700;
      letter-spacing: 1.2pt;
      margin-bottom: 3.5mm;
    }

    .risk-label {
      color: #B91C1C;
    }

    .solution-label {
      color: #15803D;
    }

    .callout-text {
      font-size: 11pt;
      line-height: 1.56;
      color: #1E293B;
    }

    .merksatz-box {
      margin-top: 3mm;
      background: #F8FAFC;
      border: 0.75pt solid #E2E8F0;
      border-left: 4pt solid #C59B27;
      border-radius: 4pt;
      padding: 4.5mm 6.5mm;
    }

    .merksatz-label {
      font-size: 8.5pt;
      font-weight: 700;
      letter-spacing: 1.5pt;
      color: #C59B27;
      margin-bottom: 2mm;
    }

    .merksatz-text {
      font-family: 'Playfair Display', 'DejaVu Serif', Georgia, serif;
      font-size: 11pt;
      font-weight: 700;
      line-height: 1.45;
      color: #0F2C4C;
    }

    /* SEITE 10: CTA */
    .cta-headline {
      font-family: 'Playfair Display', 'DejaVu Serif', Georgia, serif;
      font-size: 22pt;
      font-weight: 700;
      line-height: 1.24;
      color: #0F2C4C;
      margin-bottom: 4.5mm;
    }

    .cta-congrats {
      font-size: 11pt;
      font-weight: 700;
      line-height: 1.52;
      color: #0F2C4C;
      margin-bottom: 4mm;
    }

    .cta-bridge {
      font-size: 11pt;
      line-height: 1.52;
      color: #1E293B;
      margin-bottom: 4.5mm;
    }

    .cta-list {
      list-style: none;
      margin-bottom: 8mm;
    }

    .cta-list li {
      position: relative;
      padding-left: 7.5mm;
      font-size: 10.8pt;
      line-height: 1.46;
      color: #1E293B;
      margin-bottom: 3.5mm;
    }

    .cta-list li::before {
      content: '';
      position: absolute;
      left: 1.8mm;
      top: 4.8pt;
      width: 4.5pt;
      height: 4.5pt;
      background: #C59B27;
    }

    .cta-highlight-box {
      background: #0F2C4C;
      border-radius: 6pt;
      padding: 8.5mm 9.5mm;
      position: relative;
      color: #FFFFFF;
    }

    .cta-highlight-inner-frame {
      position: absolute;
      inset: 2mm;
      border: 0.75pt solid rgba(197, 155, 39, 0.55);
      border-radius: 4pt;
      pointer-events: none;
    }

    .cta-box-kicker {
      font-size: 9pt;
      font-weight: 700;
      letter-spacing: 0.8pt;
      color: #C59B27;
      margin-bottom: 3mm;
    }

    .cta-box-title {
      font-family: 'Playfair Display', 'DejaVu Serif', Georgia, serif;
      font-size: 16pt;
      font-weight: 700;
      line-height: 1.3;
      color: #FFFFFF;
      margin-bottom: 4mm;
    }

    .cta-box-desc {
      font-size: 10.5pt;
      line-height: 1.5;
      color: #E2E8F0;
      margin-bottom: 7.5mm;
    }

    .cta-button {
      display: block;
      width: 100%;
      background: #C59B27;
      color: #0F2C4C;
      text-decoration: none;
      text-align: center;
      font-size: 11pt;
      font-weight: 700;
      padding: 11pt 16pt;
      border-radius: 4pt;
    }

    .cta-closing {
      margin-top: auto;
      margin-bottom: 5mm;
      text-align: center;
      font-size: 9.5pt;
      color: #64748B;
    }
  </style>
</head>
<body>

  <!-- SEITE 1: COVER -->
  <section class="page cover-page">
    <div class="cover-frame-outer"></div>
    <div class="cover-frame-inner"></div>
    <svg class="cover-compass" viewBox="0 0 160 160" fill="none" aria-hidden="true">
      <circle cx="80" cy="80" r="62" stroke="#C59B27" stroke-width="0.9"/>
      <circle cx="80" cy="80" r="44" stroke="#FFFFFF" stroke-width="0.7" stroke-opacity="0.45"/>
      <line x1="0" y1="80" x2="160" y2="80" stroke="#C59B27" stroke-width="0.8"/>
      <line x1="80" y1="0" x2="80" y2="160" stroke="#C59B27" stroke-width="0.8"/>
      <line x1="36" y1="124" x2="124" y2="36" stroke="#FFFFFF" stroke-width="0.6" stroke-opacity="0.4"/>
    </svg>

    <div class="cover-top">
      <div class="cover-kicker">
        <span class="cover-kicker-line"></span>
        <span>KRETA · IMMOBILIEN &amp; AUSWANDERN</span>
      </div>

      <div class="cover-badge">${escapeHtml(COVER_DATA.badge)}</div>

      <h1 class="cover-title">${escapeHtml(COVER_DATA.title)}</h1>

      <div class="cover-divider">
        <span class="cover-divider-gold"></span>
        <span class="cover-divider-rest"></span>
      </div>

      <p class="cover-subtitle">${escapeHtml(COVER_DATA.subtitle)}</p>
    </div>

    <div class="cover-bottom">
      <div class="cover-mid-rule"></div>
      <div class="cover-footer-line">${escapeHtml(COVER_DATA.footerNotice)}</div>
    </div>
  </section>

  <!-- SEITE 2: EINLEITUNG & RECHTLICHER HINWEIS -->
  <section class="page content-page">
    <header class="page-header">
      <span class="header-left">${escapeHtml(DOCUMENT_META.headerLeft)}</span>
      <span class="header-right">${escapeHtml(DOCUMENT_META.headerRight)}</span>
    </header>
    <div class="header-rule"><span class="header-rule-accent"></span></div>

    <main class="page-body">
      <div class="section-kicker">EINLEITUNG &amp; EINORDNUNG</div>
      <h1 class="intro-headline">${escapeHtml(INTRO_DATA.headline)}</h1>
      <div class="accent-rule">
        <span class="accent-rule-gold"></span>
        <span class="accent-rule-rest"></span>
      </div>

      ${INTRO_DATA.paragraphs.map((p) => `<p class="intro-paragraph">${escapeHtml(p)}</p>`).join('\n      ')}

      <div class="legal-box">
        <div class="legal-kicker">WICHTIGER HINWEIS</div>
        <p class="legal-text">${escapeHtml(INTRO_DATA.legalNotice)}</p>
      </div>
    </main>

    <footer class="page-footer">
      <span class="footer-left">Kreta Praxis-Checkliste 2026/2027 · Kapital- &amp; Rechtsschutz-Leitfaden</span>
      <span class="footer-right">Seite 2 von ${DOCUMENT_META.totalPages}</span>
    </footer>
  </section>

  ${mistakePagesHtml}

  <!-- SEITE 10: NÄCHSTER SCHRITT / CALL TO ACTION -->
  <section class="page content-page">
    <header class="page-header">
      <span class="header-left">${escapeHtml(DOCUMENT_META.headerLeft)}</span>
      <span class="header-right">${escapeHtml(DOCUMENT_META.headerRight)}</span>
    </header>
    <div class="header-rule"><span class="header-rule-accent"></span></div>

    <main class="page-body">
      <div class="section-kicker">FAZIT &amp; WEITERFÜHRENDE BEGLEITUNG</div>
      <h1 class="cta-headline">${escapeHtml(CTA_DATA.headline)}</h1>
      <div class="accent-rule">
        <span class="accent-rule-gold"></span>
        <span class="accent-rule-rest"></span>
      </div>

      <p class="cta-congrats">${escapeHtml(CTA_DATA.congrats)}</p>
      <p class="cta-bridge">${escapeHtml(CTA_DATA.bridge)}</p>

      <ul class="cta-list">
        ${CTA_DATA.questions.map((q) => `<li>${escapeHtml(q)}</li>`).join('\n        ')}
      </ul>

      <div class="cta-highlight-box">
        <div class="cta-highlight-inner-frame"></div>
        <div class="cta-box-kicker">${escapeHtml(CTA_DATA.boxKicker)}</div>
        <h2 class="cta-box-title">${escapeHtml(CTA_DATA.boxTitle)}</h2>
        <p class="cta-box-desc">${escapeHtml(CTA_DATA.boxDescription)}</p>
        <a href="${safeCtaUrl}" target="_blank" rel="noopener noreferrer" class="cta-button">${escapeHtml(CTA_DATA.buttonText)}</a>
      </div>

      <p class="cta-closing">${escapeHtml(CTA_DATA.closingLine)}</p>
    </main>

    <footer class="page-footer">
      <span class="footer-left">Kreta Praxis-Checkliste 2026/2027 · Kapital- &amp; Rechtsschutz-Leitfaden</span>
      <span class="footer-right">Seite 10 von ${DOCUMENT_META.totalPages}</span>
    </footer>
  </section>

</body>
</html>`;
}
