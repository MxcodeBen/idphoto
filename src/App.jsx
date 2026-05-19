import { useEffect, useRef } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { supportedLangs } from './i18n/LanguageContext';
import { useTranslation } from './i18n/useTranslation';
import Layout from './components/layout/Layout';
import HomePage from './pages/HomePage';
import FeaturesPage from './pages/FeaturesPage';
import PricingPage from './pages/PricingPage';
import EditorPage from './pages/EditorPage';
import FAQPage from './pages/FAQPage';
import PrivacyPage from './pages/PrivacyPage';
import NotFoundPage from './pages/NotFoundPage';

function LangRedirect() {
  const { lang } = useTranslation();
  const location = useLocation();
  return <Navigate to={`/${lang}${location.pathname}`} replace />;
}

function LangSync() {
  const { lang, setLang } = useTranslation();
  const location = useLocation();
  const prevPathRef = useRef(location.pathname);

  useEffect(() => {
    // Extract language from URL path
    const match = location.pathname.match(/^\/(en|fr|es|de|ja|zh)(\/|$)/);
    const urlLang = match ? match[1] : null;

    if (urlLang && urlLang !== lang) {
      // URL has a different language than context — sync context to URL
      // This handles: direct URL access, browser back/forward, manual URL changes
      setLang(urlLang);
    }

    prevPathRef.current = location.pathname;
  }, [location.pathname]);

  return null;
}

export default function App() {
  return (
    <>
      <LangSync />
      <Routes>
        {/* Redirect root to language-prefixed path */}
        <Route path="/" element={<LangRedirect />} />

        {/* Language-prefixed routes */}
        <Route path="/:lang" element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="features" element={<FeaturesPage />} />
          <Route path="pricing" element={<PricingPage />} />
          <Route path="editor" element={<EditorPage />} />
          <Route path="faq" element={<FAQPage />} />
          <Route path="privacy" element={<PrivacyPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </>
  );
}
