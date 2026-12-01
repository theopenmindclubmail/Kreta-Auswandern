import { useMemo, useState } from 'react';
import { Check, Code2, Copy, Download, FileDown, Printer } from 'lucide-react';
import { A4DocumentPages } from './components/A4DocumentPages';
import { DOCUMENT_META } from './data/checklistContent';
import { buildStandaloneHtml } from './utils/standaloneHtml';

type ViewMode = 'all' | 'single' | 'html';

const PAGE_LABELS: { page: number; label: string }[] = [
  { page: 1, label: '01 Cover' },
  { page: 2, label: '02 Einleitung' },
  { page: 3, label: '03 Fehler #1' },
  { page: 4, label: '04 Fehler #2' },
  { page: 5, label: '05 Fehler #3' },
  { page: 6, label: '06 Fehler #4' },
  { page: 7, label: '07 Fehler #5' },
  { page: 8, label: '08 Fehler #6' },
  { page: 9, label: '09 Fehler #7' },
  { page: 10, label: '10 Ausblick' },
];

export default function App() {
  const [viewMode, setViewMode] = useState<ViewMode>('all');
  const [selectedPage, setSelectedPage] = useState<number>(1);
  const [ctaUrl, setCtaUrl] = useState<string>(DOCUMENT_META.defaultCtaUrl);
  const [isDownloading, setIsDownloading] = useState<boolean>(false);
  const [downloadError, setDownloadError] = useState<string | null>(null);
  const [copiedHtml, setCopiedHtml] = useState<boolean>(false);

  const standaloneHtml = useMemo(() => buildStandaloneHtml(ctaUrl), [ctaUrl]);

  const pdfDownloadUrl = `/api/pdf?ctaUrl=${encodeURIComponent(ctaUrl.trim() || DOCUMENT_META.defaultCtaUrl)}`;

  const handleDownloadPdf = async () => {
    setIsDownloading(true);
    setDownloadError(null);
    try {
      const response = await fetch(pdfDownloadUrl);
      if (!response.ok) {
        throw new Error('PDF konnte nicht erstellt werden.');
      }
      const blob = await response.blob();
      const objectUrl = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = objectUrl;
      link.download = DOCUMENT_META.filename;
      document.body.appendChild(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(objectUrl);
    } catch {
      try {
        const fallbackLink = document.createElement('a');
        fallbackLink.href = pdfDownloadUrl;
        fallbackLink.download = DOCUMENT_META.filename;
        document.body.appendChild(fallbackLink);
        fallbackLink.click();
        fallbackLink.remove();
      } catch {
        setDownloadError('Der PDF-Download ist fehlgeschlagen. Bitte nutzen Sie alternativ „Als PDF drucken“.');
      }
    } finally {
      setIsDownloading(false);
    }
  };

  const handleDownloadHtml = () => {
    const blob = new Blob([standaloneHtml], { type: 'text/html;charset=utf-8' });
    const objectUrl = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = objectUrl;
    link.download = 'Kreta-7-Fehler-Checkliste-2027.html';
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(objectUrl);
  };

  const handleCopyHtml = async () => {
    await navigator.clipboard.writeText(standaloneHtml);
    setCopiedHtml(true);
    setTimeout(() => setCopiedHtml(false), 2000);
  };

  const handleSelectPage = (page: number) => {
    setSelectedPage(page);
    if (viewMode === 'all') {
      const el = document.getElementById(`page-${page}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    } else if (viewMode === 'html') {
      setViewMode('single');
    }
  };

  const handlePrint = () => {
    if (viewMode !== 'all') {
      setViewMode('all');
      setTimeout(() => window.print(), 120);
    } else {
      window.print();
    }
  };

  return (
    <div className="min-h-screen bg-[#F4F1EA] text-[#1E293B] overflow-x-hidden">
      {/* Top Bar Contract: 3 zones (Wordmark — Nav Links — 1 Primary Action), single compact sticky row on mobile (< 15% vh) */}
      <header className="no-print sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-stone-200">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 py-2.5 sm:py-3.5 flex items-center justify-between gap-4 md:gap-8">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              setViewMode('all');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="font-editorial-serif text-base sm:text-lg font-bold tracking-tight text-[#0F2C4C] whitespace-nowrap shrink-0"
          >
            Kreta Editorial Studio
          </a>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
            <button
              type="button"
              onClick={() => setViewMode('all')}
              className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                viewMode === 'all'
                  ? 'border-[#C59B27] text-[#0F2C4C] font-semibold'
                  : 'border-transparent text-stone-600 hover:text-[#0F2C4C]'
              }`}
            >
              Alle 10 Seiten
            </button>
            <button
              type="button"
              onClick={() => setViewMode('single')}
              className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                viewMode === 'single'
                  ? 'border-[#C59B27] text-[#0F2C4C] font-semibold'
                  : 'border-transparent text-stone-600 hover:text-[#0F2C4C]'
              }`}
            >
              Einzelansicht
            </button>
            <button
              type="button"
              onClick={() => setViewMode('html')}
              className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                viewMode === 'html'
                  ? 'border-[#C59B27] text-[#0F2C4C] font-semibold'
                  : 'border-transparent text-stone-600 hover:text-[#0F2C4C]'
              }`}
            >
              HTML/CSS-Code
            </button>
          </nav>

          <button
            type="button"
            onClick={handleDownloadPdf}
            disabled={isDownloading}
            className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 min-h-[40px] text-xs font-semibold bg-[#0F2C4C] text-white rounded-md hover:bg-[#173B63] disabled:opacity-60 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C59B27]"
          >
            <Download className="w-3.5 h-3.5 text-[#C59B27] shrink-0" />
            <span className="sm:hidden">{isDownloading ? 'Lädt...' : 'PDF'}</span>
            <span className="hidden sm:inline">{isDownloading ? 'Erstelle PDF...' : 'PDF herunterladen'}</span>
          </button>
        </div>
      </header>

      {/* Non-sticky Workspace Utility Toolbar (prevents >15% mobile sticky cap and fits 100% cleanly on mobile) */}
      <div className="no-print border-b border-stone-200 bg-[#FAF9F5]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 py-3 flex flex-col gap-3">
          {/* Mobile View-Mode Segmented Control */}
          <div className="grid grid-cols-3 gap-1 p-1 bg-stone-200/70 rounded-lg md:hidden">
            <button
              type="button"
              onClick={() => setViewMode('all')}
              className={`min-h-[40px] px-2 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                viewMode === 'all'
                  ? 'bg-white text-[#0F2C4C] font-semibold shadow-sm'
                  : 'text-stone-600 hover:text-[#0F2C4C]'
              }`}
            >
              Alle 10 Seiten
            </button>
            <button
              type="button"
              onClick={() => setViewMode('single')}
              className={`min-h-[40px] px-2 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                viewMode === 'single'
                  ? 'bg-white text-[#0F2C4C] font-semibold shadow-sm'
                  : 'text-stone-600 hover:text-[#0F2C4C]'
              }`}
            >
              Einzelansicht
            </button>
            <button
              type="button"
              onClick={() => setViewMode('html')}
              className={`min-h-[40px] px-2 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                viewMode === 'html'
                  ? 'bg-white text-[#0F2C4C] font-semibold shadow-sm'
                  : 'text-stone-600 hover:text-[#0F2C4C]'
              }`}
            >
              HTML/CSS
            </button>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
            {/* Horizontal Page Jumper */}
            <div className="flex items-center gap-1 overflow-x-auto pb-1 lg:pb-0">
              {PAGE_LABELS.map((item) => {
                const isActive = viewMode === 'single' && selectedPage === item.page;
                return (
                  <button
                    key={item.page}
                    type="button"
                    onClick={() => handleSelectPage(item.page)}
                    className={`min-h-[36px] px-2.5 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums ${
                      isActive
                        ? 'bg-[#0F2C4C] text-white'
                        : 'text-stone-600 hover:bg-stone-200/70 hover:text-[#0F2C4C]'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>

            {/* Responsive CTA URL Input + Print Button */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-2.5 w-full lg:w-auto shrink-0">
              <label className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-2 text-xs text-stone-600 w-full sm:w-auto">
                <span className="whitespace-nowrap font-medium">Verkaufs-URL (Seite 10):</span>
                <input
                  type="url"
                  value={ctaUrl}
                  onChange={(e) => setCtaUrl(e.target.value)}
                  placeholder="https://ihre-verkaufsseite.de/..."
                  className="w-full sm:w-60 min-h-[38px] px-2.5 py-1.5 text-xs bg-white border border-stone-300 rounded text-[#1E293B] focus:outline-none focus:border-[#0F2C4C]"
                />
              </label>

              <button
                type="button"
                onClick={handlePrint}
                className="inline-flex items-center justify-center gap-1.5 px-3.5 min-h-[38px] text-xs font-medium text-[#0F2C4C] bg-white border border-stone-300 rounded hover:bg-stone-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Als PDF drucken</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Error Banner if PDF download fails */}
      {downloadError && (
        <div className="no-print max-w-[1360px] mx-auto px-4 sm:px-6 pt-4">
          <div className="bg-[#FEF2F2] border border-[#FECACA] text-[#B91C1C] text-sm px-4 py-3 rounded-md">
            {downloadError}
          </div>
        </div>
      )}

      {/* Main Content */}
      <main id="top" className="py-5 sm:py-8 px-3 sm:px-6">
        {viewMode === 'html' ? (
          <section className="no-print max-w-[1060px] mx-auto bg-white border border-stone-200 rounded-lg shadow-sm overflow-hidden">
            <div className="px-4 sm:px-6 py-4 border-b border-stone-200 flex flex-wrap items-center justify-between gap-4 bg-[#FAF9F5]">
              <div>
                <h2 className="font-editorial-serif text-base sm:text-lg font-bold text-[#0F2C4C] flex items-center gap-2">
                  <Code2 className="w-4 h-4 text-[#C59B27] shrink-0" />
                  <span>Eigenständiger HTML/CSS-Code (DIN A4, 10 Seiten)</span>
                </h2>
                <p className="text-xs text-stone-600 mt-0.5">
                  Direkt im Browser öffnen und über Drucken → Als PDF speichern (Ränder: Keine, Hintergrundgrafiken: Ein) exportieren.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2.5 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={handleCopyHtml}
                  className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-3.5 min-h-[40px] text-xs font-semibold bg-white border border-stone-300 text-[#0F2C4C] rounded hover:bg-stone-50 transition-colors cursor-pointer whitespace-nowrap"
                >
                  {copiedHtml ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#15803D]" />
                      <span>Kopiert</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Code kopieren</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={handleDownloadHtml}
                  className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-3.5 min-h-[40px] text-xs font-semibold bg-[#0F2C4C] text-white rounded hover:bg-[#173B63] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <FileDown className="w-3.5 h-3.5 text-[#C59B27]" />
                  <span>HTML herunterladen</span>
                </button>
              </div>
            </div>
            <pre className="p-4 sm:p-6 text-xs font-editorial-mono text-[#1E293B] bg-[#F8FAFC] overflow-x-auto max-h-[72vh] leading-relaxed">
              <code>{standaloneHtml}</code>
            </pre>
          </section>
        ) : (
          <div className="pb-8">
            <A4DocumentPages
              ctaUrl={ctaUrl}
              activePage={viewMode === 'single' ? selectedPage : null}
            />
          </div>
        )}
      </main>
    </div>
  );
}
