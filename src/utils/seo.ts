import {LangCode, SUPPORTED_LANGUAGES, TRANSLATIONS} from '../i18n/translations';

export const CANONICAL_ORIGIN = 'https://bastelar.com/uk/ukapril5cue';

export function getCanonicalUrlForLang(lang: LangCode): string {
  return lang === 'en' ? `${CANONICAL_ORIGIN}/` : `${CANONICAL_ORIGIN}/?lang=${lang}`;
}

export function syncHeadSeoAndJsonLd(lang: LangCode): void {
  if (typeof document === 'undefined') return;
  const bundle = TRANSLATIONS[lang];
  const langMeta = SUPPORTED_LANGUAGES.find((l) => l.code === lang) ?? SUPPORTED_LANGUAGES[0];

  document.documentElement.lang = lang;
  document.documentElement.dir = langMeta.dir;
  document.title = bundle.meta.title;

  const setMeta = (selector: string, attr: 'name' | 'property', key: string, content: string) => {
    let el = document.querySelector<HTMLMetaElement>(selector);
    if (!el) {
      el = document.createElement('meta');
      el.setAttribute(attr, key);
      document.head.appendChild(el);
    }
    el.setAttribute('content', content);
  };

  setMeta('meta[name="description"]', 'name', 'description', bundle.meta.description);
  setMeta('meta[property="og:title"]', 'property', 'og:title', bundle.meta.title);
  setMeta('meta[property="og:description"]', 'property', 'og:description', bundle.meta.description);
  setMeta('meta[property="og:url"]', 'property', 'og:url', getCanonicalUrlForLang(lang));
  setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', bundle.meta.title);
  setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', bundle.meta.description);

  // Canonical link
  let canonicalEl = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!canonicalEl) {
    canonicalEl = document.createElement('link');
    canonicalEl.rel = 'canonical';
    document.head.appendChild(canonicalEl);
  }
  canonicalEl.href = getCanonicalUrlForLang(lang);

  // Hreflang alternate links (always grounded strictly in CANONICAL_ORIGIN)
  document.querySelectorAll('link[rel="alternate"][data-ukapril5cue-hreflang="true"]').forEach((n) => n.remove());

  const addAlternate = (hreflang: string, href: string) => {
    const link = document.createElement('link');
    link.rel = 'alternate';
    link.hreflang = hreflang;
    link.href = href;
    link.setAttribute('data-ukapril5cue-hreflang', 'true');
    document.head.appendChild(link);
  };

  addAlternate('x-default', `${CANONICAL_ORIGIN}/`);
  for (const l of SUPPORTED_LANGUAGES) {
    addAlternate(l.code, getCanonicalUrlForLang(l.code));
  }

  // Dynamic JSON-LD (WebApplication + HowTo + FAQPage)
  const canonicalUrl = getCanonicalUrlForLang(lang);
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebApplication',
        '@id': `${canonicalUrl}#webapp`,
        name: 'UkApril5Cue',
        url: canonicalUrl,
        mainEntityOfPage: canonicalUrl,
        inLanguage: lang,
        applicationCategory: 'FinanceApplication',
        operatingSystem: 'All',
        browserRequirements: 'Requires JavaScript',
        description: bundle.meta.description,
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'GBP',
        },
      },
      {
        '@type': 'HowTo',
        name: bundle.editorial.sec1Title,
        inLanguage: lang,
        step: [
          {
            '@type': 'HowToStep',
            position: 1,
            name: bundle.inputs.incomeLabel,
            text: bundle.inputs.incomeHint,
          },
          {
            '@type': 'HowToStep',
            position: 2,
            name: bundle.inputs.pensionTopUpLabel,
            text: bundle.inputs.pensionTopUpHint,
          },
          {
            '@type': 'HowToStep',
            position: 3,
            name: bundle.tables.allowancesTitle,
            text: bundle.editorial.sec2Body1,
          },
        ],
      },
      {
        '@type': 'FAQPage',
        inLanguage: lang,
        mainEntity: bundle.editorial.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.a,
          },
        })),
      },
    ],
  };

  let ldScript = document.querySelector<HTMLScriptElement>('script[data-ukapril5cue-jsonld="true"]');
  if (!ldScript) {
    ldScript = document.createElement('script');
    ldScript.type = 'application/ld+json';
    ldScript.setAttribute('data-ukapril5cue-jsonld', 'true');
    document.head.appendChild(ldScript);
  }
  ldScript.textContent = JSON.stringify(jsonLd);
}
