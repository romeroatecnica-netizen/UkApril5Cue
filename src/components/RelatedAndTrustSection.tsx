import React from 'react';
import {ArrowUpRight, Mail} from 'lucide-react';
import {TranslationBundle} from '../i18n/translations';
import {CONTACT_EMAIL, MATRIX_URL, PRIVACY_URL} from '../utils/seo';

interface RelatedAndTrustSectionProps {
  bundle: TranslationBundle;
}

export const RelatedAndTrustSection: React.FC<RelatedAndTrustSectionProps> = ({bundle}) => {
  const {related, legal} = bundle;

  return (
    <div className="no-print mt-12 space-y-10">
      {/* Related UK Tools on bastelar.com (4 verified canonical URLs, visible in initial DOM) */}
      <section
        id="related-tools"
        aria-labelledby="related-tools-heading"
        className="pt-8 border-t border-slate-200 space-y-4"
      >
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h2 id="related-tools-heading" className="text-lg font-bold text-slate-900">
              {related.title}
            </h2>
            <p className="text-xs text-slate-600 mt-0.5">{related.subtitle}</p>
          </div>
          <a
            href={MATRIX_URL}
            className="text-xs font-semibold text-[#1E40AF] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
          >
            {related.viewCatalog}
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {related.items.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="group bg-white border border-slate-200 rounded-xl p-4 flex flex-col justify-between gap-3 hover:border-[#1E40AF] transition-colors"
            >
              <div className="space-y-1.5">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-sm font-bold text-slate-900 group-hover:text-[#1E40AF] transition-colors">
                    {item.name}
                  </h3>
                  <ArrowUpRight className="w-4 h-4 shrink-0 text-slate-400 group-hover:text-[#1E40AF] transition-colors" />
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">{item.description}</p>
              </div>
              <span className="text-[11px] font-medium text-[#1E40AF] group-hover:underline underline-offset-2">
                {related.openLabel}
              </span>
            </a>
          ))}
        </div>
      </section>

      {/* About Us + Privacy, Cookies/Local Storage, Legal Notice & Contact (visible in initial DOM) */}
      <section
        aria-label={legal.trustSectionLabel}
        className="pt-8 border-t border-slate-200 space-y-6"
      >
        {/* About Us */}
        <article
          id="about"
          className="bg-white border border-slate-200 rounded-xl p-6 space-y-3"
        >
          <h2 className="text-lg font-bold text-slate-900">{legal.aboutTitle}</h2>
          <p className="text-sm text-slate-600 leading-relaxed max-w-4xl">{legal.aboutP1}</p>
          <p className="text-sm text-slate-600 leading-relaxed max-w-4xl">{legal.aboutP2}</p>
          <p className="text-xs text-slate-500 leading-relaxed max-w-4xl pt-2 border-t border-slate-100">
            {legal.aboutMethodNote}
          </p>
        </article>

        {/* 4 Legal & Trust Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Privacy */}
          <article
            id="privacy-local"
            className="bg-white border border-slate-200 rounded-xl p-5 space-y-2"
          >
            <h3 className="text-sm font-bold text-slate-900">{legal.privacyTitle}</h3>
            <p className="text-xs text-slate-600 leading-relaxed">{legal.privacyBody}</p>
            <a
              href={PRIVACY_URL}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#1E40AF] hover:underline underline-offset-2"
            >
              <span>{legal.privacyLinkLabel}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </article>

          {/* Cookies & Local Storage */}
          <article
            id="cookies-storage"
            className="bg-white border border-slate-200 rounded-xl p-5 space-y-2"
          >
            <h3 className="text-sm font-bold text-slate-900">{legal.cookiesTitle}</h3>
            <p className="text-xs text-slate-600 leading-relaxed">{legal.cookiesBody}</p>
          </article>

          {/* Legal Notice */}
          <article
            id="legal-notice"
            className="bg-white border border-slate-200 rounded-xl p-5 space-y-2"
          >
            <h3 className="text-sm font-bold text-slate-900">{legal.legalNoticeTitle}</h3>
            <p className="text-xs text-slate-600 leading-relaxed">{legal.legalNoticeBody}</p>
          </article>

          {/* Contact */}
          <article
            id="contact"
            className="bg-white border border-slate-200 rounded-xl p-5 space-y-2"
          >
            <h3 className="text-sm font-bold text-slate-900">{legal.contactTitle}</h3>
            <p className="text-xs text-slate-600 leading-relaxed">{legal.contactBody}</p>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1E40AF] hover:underline underline-offset-2"
            >
              <Mail className="w-3.5 h-3.5 shrink-0" />
              <span>{CONTACT_EMAIL}</span>
            </a>
          </article>
        </div>
      </section>
    </div>
  );
};
