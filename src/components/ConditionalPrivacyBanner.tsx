import React, {useEffect, useState} from 'react';
import {TranslationBundle} from '../i18n/translations';
import {PRIVACY_URL} from '../utils/seo';

declare global {
  interface Window {
    googlefc?: unknown;
    __tcfapi?: unknown;
  }
}

const CONSENT_STORAGE_KEY = 'ukapril5cue_privacy_consent_v1';
const CMP_DETECTION_DELAY_MS = 1350;

// Strictly false while this static app has no ads, no analytics, and no non-technical tracking cookies.
export const HAS_NON_TECHNICAL_TRACKING = false;

interface ConditionalPrivacyBannerProps {
  bundle: TranslationBundle;
}

export const ConditionalPrivacyBanner: React.FC<ConditionalPrivacyBannerProps> = ({bundle}) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    // If no non-technical analytics or tracking scripts exist, never display a banner.
    if (!HAS_NON_TECHNICAL_TRACKING) {
      setVisible(false);
      return;
    }

    try {
      const existingConsent = window.localStorage.getItem(CONSENT_STORAGE_KEY);
      if (existingConsent === 'essential' || existingConsent === 'all') {
        setVisible(false);
        return;
      }
    } catch {
      // ignore storage errors
    }

    const timer = window.setTimeout(() => {
      // Yield control to external CMP if present; never duplicate banners.
      const hasExternalCmp =
        typeof window.googlefc !== 'undefined' || typeof window.__tcfapi === 'function';
      if (hasExternalCmp) {
        setVisible(false);
        return;
      }
      setVisible(true);
    }, CMP_DETECTION_DELAY_MS);

    return () => window.clearTimeout(timer);
  }, []);

  if (!visible) return null;

  const saveChoice = (choice: 'essential' | 'all') => {
    try {
      window.localStorage.setItem(CONSENT_STORAGE_KEY, choice);
    } catch {
      // ignore
    }
    setVisible(false);
  };

  return (
    <aside
      role="dialog"
      aria-label={bundle.legal.cookiesTitle}
      className="no-print fixed bottom-4 inset-x-4 sm:inset-x-auto sm:end-4 sm:max-w-md z-40 bg-white border border-slate-300 rounded-xl p-4 shadow-lg space-y-3"
    >
      <div className="space-y-1">
        <p className="text-xs font-bold text-slate-900">{bundle.legal.cookiesTitle}</p>
        <p className="text-xs text-slate-600 leading-relaxed">
          {bundle.legal.cookiesBody}{' '}
          <a
            href={PRIVACY_URL}
            className="text-[#1E40AF] underline underline-offset-2 hover:text-[#1E3A8A]"
          >
            {bundle.legal.privacyLinkLabel}
          </a>
        </p>
      </div>
      <div className="flex items-center justify-end gap-2">
        <button
          type="button"
          onClick={() => saveChoice('essential')}
          className="px-3 py-1.5 text-xs font-semibold rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-50"
        >
          {bundle.legal.bannerEssentialOnly}
        </button>
        <button
          type="button"
          onClick={() => saveChoice('all')}
          className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-[#1E40AF] text-white hover:bg-[#1E3A8A]"
        >
          {bundle.legal.bannerAccept}
        </button>
      </div>
    </aside>
  );
};
