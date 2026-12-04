import { useEffect, useMemo, useState } from 'react';
import { X, FileText, Download, ArrowLeft } from 'lucide-react';
import { getAllBrevets } from '../lib/content';
import { useTranslation } from 'react-i18next'; // Import translation hook

interface Brevet {
  id: string;
  pdf_url: string;
  // Multilingual Fields
  name_fr: string; name_nl: string;
  description_fr: string; description_nl: string;
  category_fr: string; category_nl: string;
}

interface BrevetsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function BrevetsModal({ isOpen, onClose }: BrevetsModalProps) {
  const [selectedPdf, setSelectedPdf] = useState<Brevet | null>(null);

  const { t, i18n } = useTranslation();
  const currentLang = i18n.language.split('-')[0]; // 'fr', 'nl' or 'en'

  // Helper to get translated content safely
  const getContent = (obj: any, field: string) => {
    if (!obj) return '';
    const val = obj[`${field}_${currentLang}`];
    return val || obj[`${field}_fr`]; // Fallback to French
  };

  // Lock body scroll when open; Escape closes.
  useEffect(() => {
    if (!isOpen) {
      document.body.style.overflow = 'unset';
      return;
    }
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedPdf(null);
        onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  // Brevets grouped by their category in the current language
  const groupedBrevets = useMemo(
    () =>
      getAllBrevets().reduce((acc, brevet) => {
        const cat = getContent(brevet, 'category') || 'Autres';
        if (!acc[cat]) acc[cat] = [];
        acc[cat].push(brevet);
        return acc;
      }, {} as Record<string, Brevet[]>),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [currentLang]
  );

  const handleClose = () => {
    setSelectedPdf(null);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="brevets-title"
      className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6"
    >
      <div className="absolute inset-0 bg-ink/85" onClick={handleClose}></div>

      <div className="relative w-full max-w-5xl h-[88vh] bg-board border-[3px] border-ink flex flex-col overflow-hidden">
        {/* Header */}
        <div className="alu flex items-center justify-between gap-4 px-4 md:px-6 py-3">
          {selectedPdf ? (
            <button
              type="button"
              onClick={() => setSelectedPdf(null)}
              className="inline-flex items-center gap-2 font-display text-[1.1rem] text-ink hover:text-fire min-h-[2.75rem]"
            >
              <ArrowLeft className="w-5 h-5" strokeWidth={2.5} aria-hidden="true" />
              {t('brevets.back')}
            </button>
          ) : (
            <h3 id="brevets-title" className="font-display text-ink text-[1.6rem] md:text-[2rem]">
              {t('brevets.my_certifications')}
            </h3>
          )}
          <button
            type="button"
            onClick={handleClose}
            aria-label={t('common.close')}
            autoFocus
            className="w-11 h-11 flex items-center justify-center bg-ink text-white rounded-[3px] hover:bg-fire shrink-0"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="flex-1 overflow-hidden relative border-t-[3px] border-ink">
          {selectedPdf ? (
            <div className="w-full h-full flex flex-col">
              <div className="px-4 md:px-6 py-3 border-b-2 border-ink flex justify-between items-center gap-4 text-sm">
                <span className="font-display text-[1.1rem] text-ink truncate">{getContent(selectedPdf, 'name')}</span>
                <a
                  href={selectedPdf.pdf_url}
                  download
                  className="inline-flex items-center gap-2 font-semibold text-ink underline hover:text-fire shrink-0"
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  <span className="hidden sm:inline">{t('brevets.download')}</span>
                </a>
              </div>
              <iframe
                src={`${selectedPdf.pdf_url}#toolbar=0&navpanes=0&scrollbar=0`}
                className="w-full h-full bg-white"
                title={getContent(selectedPdf, 'name')}
              />
            </div>
          ) : (
            <div className="h-full overflow-y-auto p-4 md:p-8">
              <div className="grid gap-x-10 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
                {Object.entries(groupedBrevets).map(([category, items]) => (
                  <div key={category}>
                    <h4 className="tape text-[1.15rem]">{category}</h4>
                    <ul className="mt-3 border-t-2 border-ink">
                      {items.map((brevet) => (
                        <li key={brevet.id} className="border-b border-ink/25">
                          <button
                            type="button"
                            onClick={() => setSelectedPdf(brevet)}
                            className="w-full group flex items-start gap-3 py-3 text-left"
                          >
                            <FileText className="w-5 h-5 text-ink mt-0.5 shrink-0" strokeWidth={2} aria-hidden="true" />
                            <span>
                              <span className="block font-semibold text-ink group-hover:underline">{getContent(brevet, 'name')}</span>
                              <span className="block text-sm text-ink-2 mt-0.5 line-clamp-2">
                                {getContent(brevet, 'description') || t('brevets.view_cert')}
                              </span>
                            </span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <div className="relative mt-12 max-w-xl bg-white px-6 pt-7 pb-5 shadow-[0_1px_2px_rgba(0,0,0,0.16),0_12px_24px_-12px_rgba(0,0,0,0.3)]">
                <span className="magnet -top-2 left-1/2 -translate-x-1/2" aria-hidden="true" />
                <h4 className="font-display text-[1.3rem] text-ink">{t('brevets.authenticity_title')}</h4>
                <p className="mt-2 text-sm text-ink-2">{t('brevets.authenticity_text')}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
