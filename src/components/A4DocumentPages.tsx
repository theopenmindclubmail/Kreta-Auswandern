import React, { useEffect, useRef, useState } from 'react';
import {
  COVER_DATA,
  CTA_DATA,
  DOCUMENT_META,
  INTRO_DATA,
  MISTAKES_DATA,
} from '../data/checklistContent';

interface A4DocumentPagesProps {
  ctaUrl: string;
  activePage?: number | null;
}

// 210mm x 297mm at 96dpi
const A4_PX_WIDTH = 793.7008;
const A4_PX_HEIGHT = 1122.5197;

function PageHeader() {
  return (
    <>
      <header className="flex items-baseline justify-between pb-[3.5mm]">
        <span className="text-[8.5pt] font-bold text-[#0F2C4C] tracking-tight">
          {DOCUMENT_META.headerLeft}
        </span>
        <span className="text-[8.5pt] text-[#64748B]">
          {DOCUMENT_META.headerRight}
        </span>
      </header>
      <div className="relative h-[0.6pt] bg-[#E2E8F0] mb-[10mm]">
        <span className="absolute left-0 -top-[0.5pt] w-[15mm] h-[1.5pt] bg-[#C59B27]" />
      </div>
    </>
  );
}

function PageFooter({ pageNumber }: { pageNumber: number }) {
  return (
    <footer className="mt-auto border-t border-[#E2E8F0] pt-[3.5mm] flex items-center justify-between">
      <span className="text-[8pt] text-[#64748B]">
        Kreta Praxis-Checkliste 2026/2027 · Kapital- &amp; Rechtsschutz-Leitfaden
      </span>
      <span className="text-[8.5pt] font-bold text-[#0F2C4C] tabular-nums">
        Seite {pageNumber} von {DOCUMENT_META.totalPages}
      </span>
    </footer>
  );
}

function ScaledA4Page({
  id,
  scale,
  children,
}: {
  id: string;
  scale: number;
  children: React.ReactNode;
}) {
  return (
    <div
      id={id}
      className="a4-scale-wrapper relative shrink-0"
      style={{
        width: `${A4_PX_WIDTH * scale}px`,
        height: `${A4_PX_HEIGHT * scale}px`,
      }}
    >
      <div
        className="origin-top-left"
        style={{
          transform: scale < 1 ? `scale(${scale})` : undefined,
        }}
      >
        {children}
      </div>
    </div>
  );
}

export const A4DocumentPages: React.FC<A4DocumentPagesProps> = ({ ctaUrl, activePage }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState<number>(1);

  useEffect(() => {
    const updateScale = () => {
      const containerWidth = containerRef.current?.clientWidth ?? window.innerWidth;
      const nextScale = Math.min(1, Math.max(0.25, containerWidth / A4_PX_WIDTH));
      setScale(nextScale);
    };

    updateScale();

    const observer = new ResizeObserver(updateScale);
    if (containerRef.current) {
      observer.observe(containerRef.current);
    }
    window.addEventListener('resize', updateScale);

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', updateScale);
    };
  }, []);

  const resolvedUrl = ctaUrl.trim() || DOCUMENT_META.defaultCtaUrl;
  const shouldShow = (pageNum: number) => activePage == null || activePage === pageNum;

  return (
    <div
      ref={containerRef}
      className="print-container w-full flex flex-col items-center gap-5 sm:gap-8"
    >
      {/* SEITE 1: COVER */}
      {shouldShow(1) && (
        <ScaledA4Page id="page-1" scale={scale}>
          <section className="a4-sheet bg-[#0F2C4C] text-white shadow-[0_18px_48px_rgba(15,44,76,0.16)] p-[22mm] flex flex-col justify-between">
            <div className="pointer-events-none absolute inset-[8.5mm] border border-[#C59B27]/55" />
            <div className="pointer-events-none absolute inset-[11.5mm] border border-[#C59B27]/25" />

            <svg
              className="pointer-events-none absolute right-[22mm] bottom-[48mm] w-[56mm] h-[56mm] opacity-30"
              viewBox="0 0 160 160"
              fill="none"
              aria-hidden="true"
            >
              <circle cx="80" cy="80" r="62" stroke="#C59B27" strokeWidth="0.9" />
              <circle cx="80" cy="80" r="44" stroke="#FFFFFF" strokeWidth="0.7" strokeOpacity="0.45" />
              <line x1="0" y1="80" x2="160" y2="80" stroke="#C59B27" strokeWidth="0.8" />
              <line x1="80" y1="0" x2="80" y2="160" stroke="#C59B27" strokeWidth="0.8" />
              <line x1="36" y1="124" x2="124" y2="36" stroke="#FFFFFF" strokeWidth="0.6" strokeOpacity="0.4" />
            </svg>

            <div className="relative z-10 pt-[4mm]">
              <div className="flex items-center gap-[10pt] text-[8.5pt] font-bold tracking-[1.8pt] text-[#E2C56D] mb-[16mm]">
                <span className="inline-block w-[13mm] h-[2pt] bg-[#C59B27]" />
                <span>KRETA · IMMOBILIEN &amp; AUSWANDERN</span>
              </div>

              <div className="inline-block bg-[#173B63] border border-[#C59B27] text-[#C59B27] text-[9.5pt] font-bold tracking-[0.4pt] px-[14pt] py-[6pt] rounded-[3pt] mb-[11mm]">
                {COVER_DATA.badge}
              </div>

              <h1 className="font-editorial-serif text-[26.5pt] font-bold leading-[1.24] text-white mb-[8mm]">
                {COVER_DATA.title}
              </h1>

              <div className="flex items-center mb-[9mm]">
                <span className="w-[38mm] h-[3pt] bg-[#C59B27]" />
                <span className="flex-1 h-[0.6pt] bg-[#C59B27]/35" />
              </div>

              <p className="text-[13pt] leading-[1.55] text-[#E2E8F0] max-w-[155mm]">
                {COVER_DATA.subtitle}
              </p>
            </div>

            <div className="relative z-10">
              <div className="w-[90mm] h-[1.5pt] mb-[36mm] flex">
                <span className="w-[50mm] h-full bg-[#C59B27]/60" />
                <span className="flex-1 h-[0.6pt] self-center bg-[#C59B27]/25" />
              </div>

              <div className="border-t border-[#C59B27]/45 pt-[5mm] text-[9.5pt] text-[#E2C56D]">
                {COVER_DATA.footerNotice}
              </div>
            </div>
          </section>
        </ScaledA4Page>
      )}

      {/* SEITE 2: EINLEITUNG & RECHTLICHER HINWEIS */}
      {shouldShow(2) && (
        <ScaledA4Page id="page-2" scale={scale}>
          <section className="a4-sheet bg-white text-[#1E293B] shadow-[0_18px_48px_rgba(15,44,76,0.12)] px-[19mm] pt-[13mm] pb-[14mm] flex flex-col">
            <PageHeader />

            <main className="flex-1 flex flex-col">
              <div className="text-[9pt] font-bold tracking-[1.8pt] text-[#C59B27] mb-[4.5mm]">
                EINLEITUNG &amp; EINORDNUNG
              </div>

              <h1 className="font-editorial-serif text-[23pt] font-bold leading-[1.24] text-[#0F2C4C] mb-[5.5mm]">
                {INTRO_DATA.headline}
              </h1>

              <div className="flex items-center mb-[9mm]">
                <span className="w-[26mm] h-[2.5pt] bg-[#C59B27]" />
                <span className="flex-1 h-[0.5pt] bg-[#E2E8F0]" />
              </div>

              {INTRO_DATA.paragraphs.map((paragraph, idx) => (
                <p key={idx} className="text-[11.5pt] leading-[1.62] text-[#1E293B] mb-[6.5mm]">
                  {paragraph}
                </p>
              ))}

              <div className="mt-auto mb-[10mm]">
                <div className="w-[9mm] h-[1pt] bg-[#C59B27] mb-[6mm]" />
                <div className="bg-[#F8FAFC] border border-[#CBD5E1] border-l-[4pt] border-l-[#0F2C4C] rounded-[4pt] px-[7.5mm] py-[6.5mm]">
                  <div className="text-[8.5pt] font-bold tracking-[1.4pt] text-[#0F2C4C] mb-[3mm]">
                    WICHTIGER HINWEIS
                  </div>
                  <p className="text-[10pt] leading-[1.55] text-[#1E293B]">
                    {INTRO_DATA.legalNotice}
                  </p>
                </div>
              </div>
            </main>

            <PageFooter pageNumber={2} />
          </section>
        </ScaledA4Page>
      )}

      {/* SEITEN 3-9: FEHLER #1 BIS #7 */}
      {MISTAKES_DATA.map((item, idx) =>
        shouldShow(item.pageNumber) ? (
          <ScaledA4Page key={item.pageNumber} id={`page-${item.pageNumber}`} scale={scale}>
            <section className="a4-sheet bg-white text-[#1E293B] shadow-[0_18px_48px_rgba(15,44,76,0.12)] px-[19mm] pt-[13mm] pb-[14mm] flex flex-col">
              <PageHeader />

              <main className="flex-1 flex flex-col">
                <div className="flex items-center justify-between mb-[5.5mm]">
                  <span className="inline-block bg-[#C59B27] text-[#0F2C4C] text-[9.5pt] font-bold tracking-[1.2pt] px-[13pt] py-[4.5pt] rounded-[3pt]">
                    {item.badge}
                  </span>
                  <span className="text-[8.5pt] text-[#64748B] tabular-nums">
                    0{idx + 1} / 07
                  </span>
                </div>

                <h1 className="font-editorial-serif text-[19.5pt] font-bold leading-[1.28] text-[#0F2C4C] mb-[5.5mm]">
                  {item.headline.includes('und die 9–11 %') ? (
                    <>
                      Nur auf den Kaufpreis schauen und
                      <br />
                      die 9–11&nbsp;% Nebenkosten vergessen
                    </>
                  ) : (
                    item.headline
                  )}
                </h1>

                <hr className="border-0 border-t border-[#E2E8F0] mb-[7.5mm]" />

                <div className="bg-[#FEF2F2] border border-[#FECACA] border-l-[4.5pt] border-l-[#B91C1C] rounded-[4pt] px-[7.5mm] py-[6.5mm] mb-[7mm]">
                  <div className="flex items-center gap-[5.5pt] text-[9.5pt] font-bold tracking-[1.2pt] text-[#B91C1C] mb-[3.5mm]">
                    <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                      <path
                        d="M8 1.5L14.8 13.5H1.2L8 1.5Z"
                        stroke="#B91C1C"
                        strokeWidth="1.5"
                        strokeLinejoin="round"
                      />
                      <path d="M8 6V9.5" stroke="#B91C1C" strokeWidth="1.5" strokeLinecap="round" />
                      <circle cx="8" cy="11.6" r="0.8" fill="#B91C1C" />
                    </svg>
                    <span>DAS RISIKO</span>
                  </div>
                  <p className="text-[11pt] leading-[1.56] text-[#1E293B]">{item.risk}</p>
                </div>

                <div className="bg-[#F0FDF4] border border-[#BBF7D0] border-l-[4.5pt] border-l-[#15803D] rounded-[4pt] px-[7.5mm] py-[6.5mm] mb-[7mm]">
                  <div className="flex items-center gap-[5.5pt] text-[9.5pt] font-bold tracking-[1.2pt] text-[#15803D] mb-[3.5mm]">
                    <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                      <circle cx="8" cy="8" r="6.5" stroke="#15803D" strokeWidth="1.4" />
                      <path
                        d="M5 8.2L7 10.2L11.2 5.8"
                        stroke="#15803D"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <span>DIE LÖSUNG</span>
                  </div>
                  <p className="text-[11pt] leading-[1.56] text-[#1E293B]">{item.solution}</p>
                </div>

                <div className="mt-[2mm] bg-[#F8FAFC] border border-[#E2E8F0] border-l-[4pt] border-l-[#C59B27] rounded-[4pt] px-[6.5mm] py-[4.5mm]">
                  <div className="text-[8.5pt] font-bold tracking-[1.5pt] text-[#C59B27] mb-[2mm]">
                    MERKSATZ
                  </div>
                  <p className="font-editorial-serif text-[11pt] font-bold leading-[1.45] text-[#0F2C4C]">
                    {item.takeaway}
                  </p>
                </div>
              </main>

              <PageFooter pageNumber={item.pageNumber} />
            </section>
          </ScaledA4Page>
        ) : null
      )}

      {/* SEITE 10: NÄCHSTER SCHRITT / CALL TO ACTION */}
      {shouldShow(10) && (
        <ScaledA4Page id="page-10" scale={scale}>
          <section className="a4-sheet bg-white text-[#1E293B] shadow-[0_18px_48px_rgba(15,44,76,0.12)] px-[19mm] pt-[13mm] pb-[14mm] flex flex-col">
            <PageHeader />

            <main className="flex-1 flex flex-col">
              <div className="text-[9pt] font-bold tracking-[1.6pt] text-[#C59B27] mb-[4mm]">
                FAZIT &amp; WEITERFÜHRENDE BEGLEITUNG
              </div>

              <h1 className="font-editorial-serif text-[22pt] font-bold leading-[1.24] text-[#0F2C4C] mb-[4.5mm]">
                {CTA_DATA.headline}
              </h1>

              <div className="flex items-center mb-[6mm]">
                <span className="w-[26mm] h-[2.5pt] bg-[#C59B27]" />
                <span className="flex-1 h-[0.5pt] bg-[#E2E8F0]" />
              </div>

              <p className="text-[11pt] font-bold leading-[1.52] text-[#0F2C4C] mb-[4mm]">
                {CTA_DATA.congrats}
              </p>

              <p className="text-[11pt] leading-[1.52] text-[#1E293B] mb-[4.5mm]">
                {CTA_DATA.bridge}
              </p>

              <ul className="space-y-[3.5mm] mb-[8mm]">
                {CTA_DATA.questions.map((question, idx) => (
                  <li key={idx} className="relative pl-[7.5mm] text-[10.8pt] leading-[1.46] text-[#1E293B]">
                    <span
                      aria-hidden="true"
                      className="absolute left-[1.8mm] top-[4.8pt] w-[4.5pt] h-[4.5pt] bg-[#C59B27]"
                    />
                    {question}
                  </li>
                ))}
              </ul>

              <div className="relative bg-[#0F2C4C] rounded-[6pt] px-[9.5mm] py-[8.5mm] text-white">
                <div className="pointer-events-none absolute inset-[2mm] border border-[#C59B27]/55 rounded-[4pt]" />

                <div className="relative z-10">
                  <div className="text-[9pt] font-bold tracking-[0.8pt] text-[#C59B27] mb-[3mm]">
                    {CTA_DATA.boxKicker}
                  </div>

                  <h2 className="font-editorial-serif text-[16pt] font-bold leading-[1.3] text-white mb-[4mm]">
                    {CTA_DATA.boxTitle}
                  </h2>

                  <p className="text-[10.5pt] leading-[1.5] text-[#E2E8F0] mb-[7.5mm]">
                    {CTA_DATA.boxDescription}
                  </p>

                  <a
                    href={resolvedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full bg-[#C59B27] hover:bg-[#d3a72e] transition-colors text-[#0F2C4C] text-center text-[11pt] font-bold py-[11pt] px-[16pt] rounded-[4pt] no-underline"
                  >
                    {CTA_DATA.buttonText}
                  </a>
                </div>
              </div>

              <p className="mt-auto mb-[5mm] text-center text-[9.5pt] text-[#64748B]">
                {CTA_DATA.closingLine}
              </p>
            </main>

            <PageFooter pageNumber={10} />
          </section>
        </ScaledA4Page>
      )}
    </div>
  );
};
