import PDFDocument from 'pdfkit';
import path from 'path';
import fs from 'fs';
import {
  COVER_DATA,
  CTA_DATA,
  DOCUMENT_META,
  INTRO_DATA,
  MISTAKES_DATA,
} from '../src/data/checklistContent.ts';

const FONT_DIR_DEJAVU = '/usr/share/fonts/truetype/dejavu';
const FONT_DIR_LIBERATION = '/usr/share/fonts/truetype/liberation';

const COLORS = {
  aegeanBlue: '#0F2C4C',
  aegeanBlueMid: '#173B63',
  oliveGold: '#C59B27',
  oliveGoldSoft: '#E2C56D',
  white: '#FFFFFF',
  sandBg: '#F8FAFC',
  borderLight: '#E2E8F0',
  borderMuted: '#CBD5E1',
  textBody: '#1E293B',
  textMuted: '#64748B',
  textLight: '#E2E8F0',
  riskBg: '#FEF2F2',
  riskBorder: '#B91C1C',
  riskSubBorder: '#FECACA',
  solutionBg: '#F0FDF4',
  solutionBorder: '#15803D',
  solutionSubBorder: '#BBF7D0',
} as const;

const A4_WIDTH = 595.28;
const A4_HEIGHT = 841.89;
const MARGIN_X = 54;
const CONTENT_WIDTH = A4_WIDTH - MARGIN_X * 2; // 487.28 pt

function drawHeaderAndFooter(doc: PDFKit.PDFDocument, pageNumber: number) {
  // Header
  const headerY = 36;
  doc
    .font('SansBold')
    .fontSize(8.5)
    .fillColor(COLORS.aegeanBlue)
    .text(DOCUMENT_META.headerLeft, MARGIN_X, headerY, {
      width: CONTENT_WIDTH / 2,
      align: 'left',
      lineBreak: false,
    });

  doc
    .font('Sans')
    .fontSize(8.5)
    .fillColor(COLORS.textMuted)
    .text(DOCUMENT_META.headerRight, MARGIN_X + CONTENT_WIDTH / 2, headerY, {
      width: CONTENT_WIDTH / 2,
      align: 'right',
      lineBreak: false,
    });

  // Header divider with subtle gold accent on the left
  const headerRuleY = 54;
  doc
    .moveTo(MARGIN_X, headerRuleY)
    .lineTo(A4_WIDTH - MARGIN_X, headerRuleY)
    .lineWidth(0.6)
    .strokeColor(COLORS.borderLight)
    .stroke();

  doc
    .moveTo(MARGIN_X, headerRuleY)
    .lineTo(MARGIN_X + 44, headerRuleY)
    .lineWidth(1.5)
    .strokeColor(COLORS.oliveGold)
    .stroke();

  // Footer
  const footerRuleY = 788;
  doc
    .moveTo(MARGIN_X, footerRuleY)
    .lineTo(A4_WIDTH - MARGIN_X, footerRuleY)
    .lineWidth(0.6)
    .strokeColor(COLORS.borderLight)
    .stroke();

  const footerTextY = 798;
  doc
    .font('Sans')
    .fontSize(8)
    .fillColor(COLORS.textMuted)
    .text('Kreta Praxis-Checkliste 2026/2027 · Kapital- & Rechtsschutz-Leitfaden', MARGIN_X, footerTextY, {
      width: CONTENT_WIDTH * 0.72,
      align: 'left',
      lineBreak: false,
    });

  doc
    .font('SansBold')
    .fontSize(8.5)
    .fillColor(COLORS.aegeanBlue)
    .text(`Seite ${pageNumber} von ${DOCUMENT_META.totalPages}`, MARGIN_X + CONTENT_WIDTH * 0.72, footerTextY, {
      width: CONTENT_WIDTH * 0.28,
      align: 'right',
      lineBreak: false,
    });
}

function drawCoverPage(doc: PDFKit.PDFDocument) {
  // Full-bleed Aegean Blue background
  doc.rect(0, 0, A4_WIDTH, A4_HEIGHT).fill(COLORS.aegeanBlue);

  // Subtle architectural geometric frames
  doc
    .save()
    .rect(24, 24, A4_WIDTH - 48, A4_HEIGHT - 48)
    .lineWidth(0.8)
    .strokeColor(COLORS.oliveGold)
    .strokeOpacity(0.55)
    .stroke()
    .restore();

  doc
    .save()
    .rect(32, 32, A4_WIDTH - 64, A4_HEIGHT - 64)
    .lineWidth(0.4)
    .strokeColor(COLORS.oliveGold)
    .strokeOpacity(0.25)
    .stroke()
    .restore();

  // Minimalist geometric Aegean horizon & compass lines in lower-right area
  doc.save();
  const geoCenterX = A4_WIDTH - 135;
  const geoCenterY = 635;
  doc.circle(geoCenterX, geoCenterY, 74).lineWidth(0.6).strokeColor(COLORS.oliveGold).strokeOpacity(0.22).stroke();
  doc.circle(geoCenterX, geoCenterY, 52).lineWidth(0.5).strokeColor(COLORS.white).strokeOpacity(0.14).stroke();
  doc
    .moveTo(geoCenterX - 96, geoCenterY)
    .lineTo(geoCenterX + 96, geoCenterY)
    .lineWidth(0.6)
    .strokeColor(COLORS.oliveGold)
    .strokeOpacity(0.28)
    .stroke();
  doc
    .moveTo(geoCenterX, geoCenterY - 96)
    .lineTo(geoCenterX, geoCenterY + 96)
    .lineWidth(0.6)
    .strokeColor(COLORS.oliveGold)
    .strokeOpacity(0.28)
    .stroke();
  // Diagonal fine lines
  doc
    .moveTo(geoCenterX - 52, geoCenterY + 52)
    .lineTo(geoCenterX + 52, geoCenterY - 52)
    .lineWidth(0.4)
    .strokeColor(COLORS.white)
    .strokeOpacity(0.12)
    .stroke();
  doc.restore();

  const innerX = 64;
  const innerWidth = A4_WIDTH - innerX * 2;

  // Top small editorial line
  doc
    .save()
    .moveTo(innerX, 82)
    .lineTo(innerX + 36, 82)
    .lineWidth(2)
    .strokeColor(COLORS.oliveGold)
    .stroke()
    .restore();

  doc
    .font('SansBold')
    .fontSize(8.5)
    .fillColor(COLORS.oliveGoldSoft)
    .text('KRETA · IMMOBILIEN & AUSWANDERN', innerX + 46, 77, {
      characterSpacing: 1.8,
      lineBreak: false,
    });

  // Modern Badge
  const badgeY = 128;
  doc.font('SansBold').fontSize(9.5);
  const badgeText = COVER_DATA.badge;
  const badgeTextWidth = doc.widthOfString(badgeText, { characterSpacing: 0.4 });
  const badgeW = badgeTextWidth + 28;
  const badgeH = 26;

  doc
    .save()
    .roundedRect(innerX, badgeY, badgeW, badgeH, 3)
    .fillColor(COLORS.aegeanBlueMid)
    .fill()
    .roundedRect(innerX, badgeY, badgeW, badgeH, 3)
    .lineWidth(1)
    .strokeColor(COLORS.oliveGold)
    .stroke()
    .restore();

  doc
    .font('SansBold')
    .fontSize(9.5)
    .fillColor(COLORS.oliveGold)
    .text(badgeText, innerX + 14, badgeY + 7.5, {
      characterSpacing: 0.4,
      lineBreak: false,
    });

  // Main Display Title
  const titleY = 192;
  doc
    .font('SerifBold')
    .fontSize(26.5)
    .fillColor(COLORS.white)
    .text(COVER_DATA.title, innerX, titleY, {
      width: innerWidth,
      lineGap: 7,
      align: 'left',
    });

  const titleBottom = doc.y;

  // Gold divider rule
  const dividerY = titleBottom + 24;
  doc
    .save()
    .moveTo(innerX, dividerY)
    .lineTo(innerX + 110, dividerY)
    .lineWidth(3)
    .strokeColor(COLORS.oliveGold)
    .stroke()
    .moveTo(innerX + 110, dividerY)
    .lineTo(innerX + innerWidth, dividerY)
    .lineWidth(0.6)
    .strokeColor(COLORS.oliveGold)
    .strokeOpacity(0.35)
    .stroke()
    .restore();

  // Subtitle
  const subtitleY = dividerY + 26;
  doc
    .font('Sans')
    .fontSize(13)
    .fillColor(COLORS.textLight)
    .text(COVER_DATA.subtitle, innerX, subtitleY, {
      width: innerWidth - 20,
      lineGap: 6.5,
      align: 'left',
    });

  // Subtle architectural geometric accent lines in lower third
  const ruleGridY = 635;
  doc
    .save()
    .moveTo(innerX, ruleGridY)
    .lineTo(innerX + 140, ruleGridY)
    .lineWidth(1.5)
    .strokeColor(COLORS.oliveGold)
    .strokeOpacity(0.55)
    .stroke()
    .moveTo(innerX + 140, ruleGridY)
    .lineTo(innerX + 260, ruleGridY)
    .lineWidth(0.5)
    .strokeColor(COLORS.oliveGold)
    .strokeOpacity(0.25)
    .stroke()
    .restore();

  // Footer notice on cover
  const coverFooterLineY = 748;
  doc
    .save()
    .moveTo(innerX, coverFooterLineY)
    .lineTo(A4_WIDTH - innerX, coverFooterLineY)
    .lineWidth(0.6)
    .strokeColor(COLORS.oliveGold)
    .strokeOpacity(0.45)
    .stroke()
    .restore();

  doc
    .font('Sans')
    .fontSize(9.5)
    .fillColor(COLORS.oliveGoldSoft)
    .text(COVER_DATA.footerNotice, innerX, coverFooterLineY + 14, {
      width: innerWidth,
      align: 'left',
      lineBreak: false,
    });
}

function drawIntroPage(doc: PDFKit.PDFDocument) {
  doc.addPage({ size: 'A4', margin: 0 });
  drawHeaderAndFooter(doc, INTRO_DATA.pageNumber);

  let y = 94;

  // Kicker
  doc
    .font('SansBold')
    .fontSize(9)
    .fillColor(COLORS.oliveGold)
    .text('EINLEITUNG & EINORDNUNG', MARGIN_X, y, {
      characterSpacing: 1.8,
      lineBreak: false,
    });

  y += 22;

  // Headline
  doc
    .font('SerifBold')
    .fontSize(23)
    .fillColor(COLORS.aegeanBlue)
    .text(INTRO_DATA.headline, MARGIN_X, y, {
      width: CONTENT_WIDTH,
      lineGap: 5.5,
    });

  y = doc.y + 18;

  // Gold bar
  doc
    .save()
    .moveTo(MARGIN_X, y)
    .lineTo(MARGIN_X + 76, y)
    .lineWidth(2.5)
    .strokeColor(COLORS.oliveGold)
    .stroke()
    .moveTo(MARGIN_X + 76, y)
    .lineTo(A4_WIDTH - MARGIN_X, y)
    .lineWidth(0.5)
    .strokeColor(COLORS.borderLight)
    .stroke()
    .restore();

  y += 30;

  // Body paragraphs
  for (let i = 0; i < INTRO_DATA.paragraphs.length; i++) {
    const para = INTRO_DATA.paragraphs[i];
    doc
      .font('Sans')
      .fontSize(11.5)
      .fillColor(COLORS.textBody)
      .text(para, MARGIN_X, y, {
        width: CONTENT_WIDTH,
        lineGap: 7,
        align: 'left',
      });
    y = doc.y + 20;
  }

  // Visual breathing room and subtle architectural separator
  const boxTop = 536;
  doc
    .save()
    .moveTo(MARGIN_X, boxTop - 26)
    .lineTo(MARGIN_X + 24, boxTop - 26)
    .lineWidth(1)
    .strokeColor(COLORS.oliveGold)
    .stroke()
    .restore();

  // Infobox (Rechtlicher Hinweis)
  const boxPadX = 22;
  const boxPadY = 20;
  const innerBoxW = CONTENT_WIDTH - boxPadX * 2;

  doc.font('Sans').fontSize(10);
  const legalHeight = doc.heightOfString(INTRO_DATA.legalNotice, {
    width: innerBoxW,
    lineGap: 5,
  });
  const totalBoxH = legalHeight + boxPadY * 2 + 22;

  doc
    .save()
    .roundedRect(MARGIN_X, boxTop, CONTENT_WIDTH, totalBoxH, 4)
    .fillColor(COLORS.sandBg)
    .fill()
    .roundedRect(MARGIN_X, boxTop, CONTENT_WIDTH, totalBoxH, 4)
    .lineWidth(0.75)
    .strokeColor(COLORS.borderMuted)
    .stroke()
    .rect(MARGIN_X, boxTop, 4, totalBoxH)
    .fillColor(COLORS.aegeanBlue)
    .fill()
    .restore();

  doc
    .font('SansBold')
    .fontSize(8.5)
    .fillColor(COLORS.aegeanBlue)
    .text('WICHTIGER HINWEIS', MARGIN_X + boxPadX, boxTop + boxPadY - 2, {
      characterSpacing: 1.4,
      lineBreak: false,
    });

  doc
    .font('Sans')
    .fontSize(10)
    .fillColor(COLORS.textBody)
    .text(INTRO_DATA.legalNotice, MARGIN_X + boxPadX, boxTop + boxPadY + 16, {
      width: innerBoxW,
      lineGap: 5,
      align: 'left',
    });
}

function drawWarningIcon(doc: PDFKit.PDFDocument, x: number, y: number, color: string) {
  doc.save();
  doc
    .moveTo(x + 5.5, y)
    .lineTo(x + 11, y + 9.5)
    .lineTo(x, y + 9.5)
    .closePath()
    .lineWidth(1.2)
    .strokeColor(color)
    .stroke();
  doc
    .moveTo(x + 5.5, y + 3.2)
    .lineTo(x + 5.5, y + 6.2)
    .lineWidth(1.2)
    .strokeColor(color)
    .stroke();
  doc.circle(x + 5.5, y + 7.8, 0.7).fillColor(color).fill();
  doc.restore();
}

function drawCheckIcon(doc: PDFKit.PDFDocument, x: number, y: number, color: string) {
  doc.save();
  doc.circle(x + 5.5, y + 5, 5.2).lineWidth(1.1).strokeColor(color).stroke();
  doc
    .moveTo(x + 3, y + 5.1)
    .lineTo(x + 4.8, y + 7)
    .lineTo(x + 8.2, y + 3.2)
    .lineWidth(1.25)
    .strokeColor(color)
    .stroke();
  doc.restore();
}

function drawMistakePage(doc: PDFKit.PDFDocument, item: (typeof MISTAKES_DATA)[number], index: number) {
  doc.addPage({ size: 'A4', margin: 0 });
  drawHeaderAndFooter(doc, item.pageNumber);

  let y = 86;

  // Gold numbering badge
  doc.font('SansBold').fontSize(9.5);
  const badgeW = doc.widthOfString(item.badge, { characterSpacing: 1.2 }) + 26;
  const badgeH = 24;

  doc
    .save()
    .roundedRect(MARGIN_X, y, badgeW, badgeH, 3)
    .fillColor(COLORS.oliveGold)
    .fill()
    .restore();

  doc
    .font('SansBold')
    .fontSize(9.5)
    .fillColor(COLORS.aegeanBlue)
    .text(item.badge, MARGIN_X + 13, y + 6.5, {
      characterSpacing: 1.2,
      lineBreak: false,
    });

  // Subtle chapter progress indicator right-aligned on badge baseline
  doc
    .font('Sans')
    .fontSize(8.5)
    .fillColor(COLORS.textMuted)
    .text(`0${index + 1} / 07`, MARGIN_X + CONTENT_WIDTH - 60, y + 7, {
      width: 60,
      align: 'right',
      lineBreak: false,
    });

  y += badgeH + 18;

  // Keep "9–11 %" together on one line in Page 5 headline
  const displayHeadline = item.headline.replace('und die 9–11 %', 'und\ndie 9–11 %');

  // Headline
  doc
    .font('SerifBold')
    .fontSize(19.5)
    .fillColor(COLORS.aegeanBlue)
    .text(displayHeadline, MARGIN_X, y, {
      width: CONTENT_WIDTH,
      lineGap: 5.5,
    });

  y = doc.y + 18;

  // Subtle rule
  doc
    .save()
    .moveTo(MARGIN_X, y)
    .lineTo(A4_WIDTH - MARGIN_X, y)
    .lineWidth(0.7)
    .strokeColor(COLORS.borderLight)
    .stroke()
    .restore();

  y += 24;

  const boxPadX = 22;
  const boxPadY = 20;
  const innerW = CONTENT_WIDTH - boxPadX * 2;

  // Box 1: Das Risiko
  doc.font('Sans').fontSize(11);
  const riskTextH = doc.heightOfString(item.risk, {
    width: innerW,
    lineGap: 6,
  });
  const riskBoxH = riskTextH + boxPadY * 2 + 24;

  doc
    .save()
    .roundedRect(MARGIN_X, y, CONTENT_WIDTH, riskBoxH, 4)
    .fillColor(COLORS.riskBg)
    .fill()
    .roundedRect(MARGIN_X, y, CONTENT_WIDTH, riskBoxH, 4)
    .lineWidth(0.6)
    .strokeColor(COLORS.riskSubBorder)
    .stroke()
    .rect(MARGIN_X, y, 4.5, riskBoxH)
    .fillColor(COLORS.riskBorder)
    .fill()
    .restore();

  drawWarningIcon(doc, MARGIN_X + boxPadX, y + boxPadY - 1, COLORS.riskBorder);

  doc
    .font('SansBold')
    .fontSize(9.5)
    .fillColor(COLORS.riskBorder)
    .text('DAS RISIKO', MARGIN_X + boxPadX + 18, y + boxPadY, {
      characterSpacing: 1.2,
      lineBreak: false,
    });

  doc
    .font('Sans')
    .fontSize(11)
    .fillColor(COLORS.textBody)
    .text(item.risk, MARGIN_X + boxPadX, y + boxPadY + 21, {
      width: innerW,
      lineGap: 6,
      align: 'left',
    });

  y += riskBoxH + 22;

  // Box 2: Die Lösung
  doc.font('Sans').fontSize(11);
  const solTextH = doc.heightOfString(item.solution, {
    width: innerW,
    lineGap: 6,
  });
  const solBoxH = solTextH + boxPadY * 2 + 24;

  doc
    .save()
    .roundedRect(MARGIN_X, y, CONTENT_WIDTH, solBoxH, 4)
    .fillColor(COLORS.solutionBg)
    .fill()
    .roundedRect(MARGIN_X, y, CONTENT_WIDTH, solBoxH, 4)
    .lineWidth(0.6)
    .strokeColor(COLORS.solutionSubBorder)
    .stroke()
    .rect(MARGIN_X, y, 4.5, solBoxH)
    .fillColor(COLORS.solutionBorder)
    .fill()
    .restore();

  drawCheckIcon(doc, MARGIN_X + boxPadX, y + boxPadY - 1, COLORS.solutionBorder);

  doc
    .font('SansBold')
    .fontSize(9.5)
    .fillColor(COLORS.solutionBorder)
    .text('DIE LÖSUNG', MARGIN_X + boxPadX + 18, y + boxPadY, {
      characterSpacing: 1.2,
      lineBreak: false,
    });

  doc
    .font('Sans')
    .fontSize(11)
    .fillColor(COLORS.textBody)
    .text(item.solution, MARGIN_X + boxPadX, y + boxPadY + 21, {
      width: innerW,
      lineGap: 6,
      align: 'left',
    });

  // Merksatz cleanly spaced below Lösung box (tighter visual connection, never colliding with footer)
  doc.font('SerifBold').fontSize(10.8);
  const merksatzTextW = CONTENT_WIDTH - 40;
  const merksatzTextH = doc.heightOfString(item.takeaway, {
    width: merksatzTextW,
    lineGap: 4.5,
  });
  const merksatzBoxH = merksatzTextH + 40;
  const merksatzY = Math.min(y + solBoxH + 30, 756 - merksatzBoxH);

  doc
    .save()
    .roundedRect(MARGIN_X, merksatzY, CONTENT_WIDTH, merksatzBoxH, 4)
    .fillColor(COLORS.sandBg)
    .fill()
    .roundedRect(MARGIN_X, merksatzY, CONTENT_WIDTH, merksatzBoxH, 4)
    .lineWidth(0.75)
    .strokeColor(COLORS.borderLight)
    .stroke()
    .rect(MARGIN_X, merksatzY, 4, merksatzBoxH)
    .fillColor(COLORS.oliveGold)
    .fill()
    .restore();

  doc
    .font('SansBold')
    .fontSize(8.5)
    .fillColor(COLORS.oliveGold)
    .text('MERKSATZ', MARGIN_X + 18, merksatzY + 12, {
      characterSpacing: 1.5,
      lineBreak: false,
    });

  doc
    .font('SerifBold')
    .fontSize(10.8)
    .fillColor(COLORS.aegeanBlue)
    .text(item.takeaway, MARGIN_X + 18, merksatzY + 26, {
      width: merksatzTextW,
      lineGap: 4.5,
    });
}

function drawCtaPage(doc: PDFKit.PDFDocument, ctaUrl: string) {
  doc.addPage({ size: 'A4', margin: 0 });
  drawHeaderAndFooter(doc, CTA_DATA.pageNumber);

  let y = 86;

  // Kicker
  doc
    .font('SansBold')
    .fontSize(9)
    .fillColor(COLORS.oliveGold)
    .text('FAZIT & WEITERFÜHRENDE BEGLEITUNG', MARGIN_X, y, {
      characterSpacing: 1.6,
      lineBreak: false,
    });

  y += 20;

  // Headline
  doc
    .font('SerifBold')
    .fontSize(22)
    .fillColor(COLORS.aegeanBlue)
    .text(CTA_DATA.headline, MARGIN_X, y, {
      width: CONTENT_WIDTH,
      lineGap: 5,
    });

  y = doc.y + 14;

  // Gold accent rule
  doc
    .save()
    .moveTo(MARGIN_X, y)
    .lineTo(MARGIN_X + 76, y)
    .lineWidth(2.5)
    .strokeColor(COLORS.oliveGold)
    .stroke()
    .moveTo(MARGIN_X + 76, y)
    .lineTo(A4_WIDTH - MARGIN_X, y)
    .lineWidth(0.5)
    .strokeColor(COLORS.borderLight)
    .stroke()
    .restore();

  y += 20;

  // Congrats text
  doc
    .font('SansBold')
    .fontSize(11)
    .fillColor(COLORS.aegeanBlue)
    .text(CTA_DATA.congrats, MARGIN_X, y, {
      width: CONTENT_WIDTH,
      lineGap: 5.5,
    });

  y = doc.y + 12;

  // Bridge text
  doc
    .font('Sans')
    .fontSize(11)
    .fillColor(COLORS.textBody)
    .text(CTA_DATA.bridge, MARGIN_X, y, {
      width: CONTENT_WIDTH,
      lineGap: 5.5,
    });

  y = doc.y + 14;

  // 4 Bullet questions
  for (const question of CTA_DATA.questions) {
    // Gold diamond / square bullet
    doc
      .save()
      .rect(MARGIN_X + 6, y + 4.5, 5, 5)
      .fillColor(COLORS.oliveGold)
      .fill()
      .restore();

    doc
      .font('Sans')
      .fontSize(10.8)
      .fillColor(COLORS.textBody)
      .text(question, MARGIN_X + 22, y, {
        width: CONTENT_WIDTH - 22,
        lineGap: 4.5,
      });

    y = doc.y + 10;
  }

  // Highlight CTA Box
  const ctaTop = Math.max(y + 16, 442);
  const ctaPadX = 28;
  const ctaPadY = 24;
  const ctaInnerW = CONTENT_WIDTH - ctaPadX * 2;

  doc.font('SerifBold').fontSize(16);
  const ctaTitleH = doc.heightOfString(CTA_DATA.boxTitle, { width: ctaInnerW, lineGap: 4 });
  doc.font('Sans').fontSize(10.5);
  const ctaDescH = doc.heightOfString(CTA_DATA.boxDescription, { width: ctaInnerW, lineGap: 5 });

  const btnH = 42;
  const ctaBoxH = ctaPadY + 18 + ctaTitleH + 12 + ctaDescH + 22 + btnH + ctaPadY;

  doc
    .save()
    .roundedRect(MARGIN_X, ctaTop, CONTENT_WIDTH, ctaBoxH, 6)
    .fillColor(COLORS.aegeanBlue)
    .fill()
    .roundedRect(MARGIN_X + 6, ctaTop + 6, CONTENT_WIDTH - 12, ctaBoxH - 12, 4)
    .lineWidth(0.75)
    .strokeColor(COLORS.oliveGold)
    .strokeOpacity(0.55)
    .stroke()
    .restore();

  let boxY = ctaTop + ctaPadY;

  doc
    .font('SansBold')
    .fontSize(9)
    .fillColor(COLORS.oliveGold)
    .text(CTA_DATA.boxKicker, MARGIN_X + ctaPadX, boxY, {
      characterSpacing: 0.8,
      lineBreak: false,
    });

  boxY += 18;

  doc
    .font('SerifBold')
    .fontSize(16)
    .fillColor(COLORS.white)
    .text(CTA_DATA.boxTitle, MARGIN_X + ctaPadX, boxY, {
      width: ctaInnerW,
      lineGap: 4,
    });

  boxY = doc.y + 12;

  doc
    .font('Sans')
    .fontSize(10.5)
    .fillColor(COLORS.textLight)
    .text(CTA_DATA.boxDescription, MARGIN_X + ctaPadX, boxY, {
      width: ctaInnerW,
      lineGap: 5,
    });

  boxY = doc.y + 22;

  // Golden CTA Button
  const btnX = MARGIN_X + ctaPadX;
  const btnW = ctaInnerW;

  doc
    .save()
    .roundedRect(btnX, boxY, btnW, btnH, 4)
    .fillColor(COLORS.oliveGold)
    .fill()
    .restore();

  doc
    .font('SansBold')
    .fontSize(11)
    .fillColor(COLORS.aegeanBlue)
    .text(CTA_DATA.buttonText, btnX, boxY + 13.5, {
      width: btnW,
      align: 'center',
      lineBreak: false,
    });

  // Clickable hyperlink annotation over button
  const validUrl = ctaUrl && /^https?:\/\//i.test(ctaUrl.trim())
    ? ctaUrl.trim()
    : DOCUMENT_META.defaultCtaUrl;
  doc.link(btnX, boxY, btnW, btnH, validUrl);

  // Closing line at bottom above footer
  const closingY = 744;
  doc
    .font('Sans')
    .fontSize(9.5)
    .fillColor(COLORS.textMuted)
    .text(CTA_DATA.closingLine, MARGIN_X, closingY, {
      width: CONTENT_WIDTH,
      align: 'center',
      lineBreak: false,
    });
}

export async function generateChecklistPdfBuffer(ctaUrl: string = DOCUMENT_META.defaultCtaUrl): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    const doc = new PDFDocument({
      size: 'A4',
      margin: 0,
      autoFirstPage: true,
      info: {
        Title: 'Die 7 teuersten Fehler beim Immobilienkauf & Auswandern auf Kreta',
        Author: 'Kreta Praxis-Checkliste 2026/2027',
        Subject: 'Immobilienkauf & Auswandern auf Kreta – Praxis-Checkliste für DACH',
        Keywords: 'Kreta, Immobilienkauf, Auswandern, Griechenland, Checkliste, 2026, 2027',
        Creator: 'Kreta Editorial Studio',
      },
    });

    const chunks: Buffer[] = [];
    doc.on('data', (chunk) => chunks.push(chunk));
    doc.on('end', () => resolve(Buffer.concat(chunks)));
    doc.on('error', reject);

    // Register UTF-8 TrueType fonts (100% crisp German umlauts, „…“, €, →)
    doc.registerFont('Sans', path.join(FONT_DIR_DEJAVU, 'DejaVuSans.ttf'));
    doc.registerFont('SansBold', path.join(FONT_DIR_DEJAVU, 'DejaVuSans-Bold.ttf'));
    doc.registerFont('Serif', path.join(FONT_DIR_DEJAVU, 'DejaVuSerif.ttf'));
    doc.registerFont('SerifBold', path.join(FONT_DIR_DEJAVU, 'DejaVuSerif-Bold.ttf'));
    doc.registerFont('SerifItalic', path.join(FONT_DIR_LIBERATION, 'LiberationSerif-Italic.ttf'));

    // Page 1: Cover
    drawCoverPage(doc);

    // Page 2: Intro & Legal Notice
    drawIntroPage(doc);

    // Pages 3-9: Mistakes #1 to #7
    MISTAKES_DATA.forEach((mistake, idx) => {
      drawMistakePage(doc, mistake, idx);
    });

    // Page 10: CTA
    drawCtaPage(doc, ctaUrl);

    doc.end();
  });
}

export async function writeStaticChecklistPdf(outputPath: string, ctaUrl?: string): Promise<void> {
  const buffer = await generateChecklistPdfBuffer(ctaUrl);
  fs.mkdirSync(path.dirname(outputPath), { recursive: true });
  fs.writeFileSync(outputPath, buffer);
}
