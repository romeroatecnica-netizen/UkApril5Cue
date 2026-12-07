import React, {useState} from 'react';
import {ChevronDown} from 'lucide-react';
import {TranslationBundle} from '../i18n/translations';

interface EditorialGuideProps {
  bundle: TranslationBundle;
}

export const EditorialGuide: React.FC<EditorialGuideProps> = ({bundle}) => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const ed = bundle.editorial;

  return (
    <section
      id="guide"
      className="no-print mt-12 pt-10 border-t border-slate-200 space-y-10"
      aria-labelledby="editorial-guide-heading"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <article className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
          <h2 id="editorial-guide-heading" className="text-xl font-bold text-slate-900 leading-snug">
            {ed.sec1Title}
          </h2>
          <div className="space-y-2">
            <h3 className="text-base font-semibold text-[#1E40AF]">{ed.sec1Sub1}</h3>
            <p className="text-sm text-slate-600 leading-relaxed">{ed.sec1Body1}</p>
          </div>
          <div className="space-y-2 pt-2 border-t border-slate-100">
            <h3 className="text-base font-semibold text-[#1E40AF]">{ed.sec1Sub2}</h3>
            <p className="text-sm text-slate-600 leading-relaxed">{ed.sec1Body2}</p>
          </div>
        </article>

        <article className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
          <h2 className="text-xl font-bold text-slate-900 leading-snug">{ed.sec2Title}</h2>
          <div className="space-y-2">
            <h3 className="text-base font-semibold text-[#1E40AF]">{ed.sec2Sub1}</h3>
            <p className="text-sm text-slate-600 leading-relaxed">{ed.sec2Body1}</p>
          </div>
          <div className="space-y-2 pt-2 border-t border-slate-100">
            <h3 className="text-base font-semibold text-[#1E40AF]">{ed.sec2Sub2}</h3>
            <p className="text-sm text-slate-600 leading-relaxed">{ed.sec2Body2}</p>
          </div>
        </article>
      </div>

      <article className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
        <h2 className="text-xl font-bold text-slate-900 leading-snug">{ed.sec3Title}</h2>
        <h3 className="text-base font-semibold text-[#1E40AF]">{ed.sec3Sub1}</h3>
        <p className="text-sm text-slate-600 leading-relaxed max-w-4xl">{ed.sec3Body1}</p>
      </article>

      {/* FAQ Accordion */}
      <div id="faq" className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
        <h2 className="text-xl font-bold text-slate-900">{ed.faqTitle}</h2>
        <div className="divide-y divide-slate-200 border-t border-b border-slate-200">
          {ed.faqs.map((faq, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div key={faq.q} className="py-1">
                <button
                  type="button"
                  onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full py-3.5 flex items-center justify-between gap-4 text-start text-sm font-semibold text-slate-900 hover:text-[#1E40AF] transition-colors focus-visible:outline-2 focus-visible:outline-[#1E40AF]"
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    className={`w-4 h-4 shrink-0 text-slate-500 transition-transform duration-150 ${
                      isOpen ? 'rotate-180 text-[#1E40AF]' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <p className="pb-4 text-sm text-slate-600 leading-relaxed max-w-4xl">{faq.a}</p>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Transparent Disclaimer */}
      <aside
        aria-label={ed.disclaimerTitle}
        className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-1.5"
      >
        <h3 className="text-sm font-semibold text-slate-900">{ed.disclaimerTitle}</h3>
        <p className="text-xs text-slate-600 leading-relaxed">{ed.disclaimerText}</p>
      </aside>
    </section>
  );
};
