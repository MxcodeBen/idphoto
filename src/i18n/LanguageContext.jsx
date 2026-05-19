import { createContext, useState, useCallback, useMemo, useEffect } from 'react';
import en from './translations/en';
import fr from './translations/fr';
import es from './translations/es';
import de from './translations/de';
import ja from './translations/ja';
import zh from './translations/zh';

export const supportedLangs = ['en', 'fr', 'es', 'de', 'ja', 'zh'];

const translations = { en, fr, es, de, ja, zh };

const defaultLang = 'en';

function detectBrowserLang() {
  if (typeof window === 'undefined') return defaultLang;
  const browserLang = (navigator.language || navigator.userLanguage || '').split('-')[0];
  if (supportedLangs.includes(browserLang)) return browserLang;
  return defaultLang;
}

function getInitialLang() {
  if (typeof window === 'undefined') return defaultLang;

  // Check static prerender data (most reliable for SSG)
  if (window.__PASSPORTMAKER__?.lang && supportedLangs.includes(window.__PASSPORTMAKER__.lang)) {
    return window.__PASSPORTMAKER__.lang;
  }

  // Check root element data attribute
  const rootEl = document.getElementById('root');
  if (rootEl) {
    const dataLang = rootEl.getAttribute('data-language');
    if (dataLang && supportedLangs.includes(dataLang)) return dataLang;
  }

  // Check URL path for language prefix (handles both /zh/... and /idphoto/zh/...)
  const pathMatch = window.location.pathname.match(/(?:\/[^/]+)?\/(en|fr|es|de|ja|zh)(\/|$)/);
  if (pathMatch) return pathMatch[1];

  // Check localStorage
  try {
    const stored = localStorage.getItem('passportmaker_lang');
    if (stored && supportedLangs.includes(stored)) return stored;
  } catch {}

  // Fall back to browser language
  return detectBrowserLang();
}

export const LanguageContext = createContext({
  lang: defaultLang,
  setLang: () => {},
  t: () => '',
  supportedLangs: [],
});

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(getInitialLang);

  // Persist language preference to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('passportmaker_lang', lang);
    } catch {}
  }, [lang]);

  const setLang = useCallback((newLang) => {
    if (supportedLangs.includes(newLang)) {
      setLangState(newLang);
    }
  }, []);

  const t = useCallback((path) => {
    // Support dot-notation path like 'hero.title' or 'featuresSection.eyebrow'
    const keys = path.split('.');
    let value = translations[lang];
    for (const key of keys) {
      if (value && typeof value === 'object') {
        value = value[key];
      } else {
        // Fallback to English
        let fallback = translations.en;
        for (const k of keys) {
          if (fallback && typeof fallback === 'object') {
            fallback = fallback[k];
          } else {
            return path; // Return the path itself as last resort
          }
        }
        return typeof fallback === 'string' ? fallback : path;
      }
    }
    return typeof value === 'string' ? value : path;
  }, [lang]);

  const value = useMemo(() => ({
    lang,
    setLang,
    t,
    supportedLangs,
  }), [lang, setLang, t]);

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}
