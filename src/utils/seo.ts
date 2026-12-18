import {LangCode, SUPPORTED_LANGUAGES, TRANSLATIONS} from '../i18n/translations';

export const CANONICAL_URL = 'https://bastelar.com/uk/ukapril5cue/';
export const MATRIX_URL = 'https://bastelar.com/';
export const PRIVACY_URL = 'https://bastelar.com/privacy/';
export const CONTACT_EMAIL = 'contacto@bastelar.com';

export function getCanonicalUrl(): string {
  return CANONICAL_URL;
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
  setMeta('meta[property="og:url"]', 'property', 'og:url', CANONICAL_URL);
  setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', bundle.meta.title);
  setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', bundle.meta.description);

  // Canonical link always remains fixed on the clean canonical URL without query parameters
  let canonicalEl = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!canonicalEl) {
    canonicalEl = document.createElement('link');
    canonicalEl.rel = 'canonical';
    document.head.appendChild(canonicalEl);
  }
  canonicalEl.href = CANONICAL_URL;

  // Hreflang alternate links fixed on the clean canonical URL (zero query params)
  document.querySelectorAll('link[rel="alternate"][data-ukapril5cue-hreflang="true"]').forEach((n) => n.remove());

  const addAlternate = (hreflang: string) => {
    const link = document.createElement('link');
    link.rel = 'alternate';
    link.hreflang = hreflang;
    link.href = CANONICAL_URL;
    link.setAttribute('data-ukapril5cue-hreflang', 'true');
    document.head.appendChild(link);
  };

  addAlternate('x-default');
  for (const l of SUPPORTED_LANGUAGES) {
    addAlternate(l.code);
  }

  // Dynamic JSON-LD (WebApplication + HowTo + FAQPage) with fixed canonical URL
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebApplication',
        '@id': `${CANONICAL_URL}#webapp`,
        name: 'UkApril5Cue',
        url: CANONICAL_URL,
        mainEntityOfPage: CANONICAL_URL,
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
        '@id': `${CANONICAL_URL}#howto`,
        name: bundle.editorial.sec1Title,
        mainEntityOfPage: CANONICAL_URL,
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
        '@id': `${CANONICAL_URL}#faq`,
        mainEntityOfPage: CANONICAL_URL,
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
