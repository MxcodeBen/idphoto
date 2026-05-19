import { useEffect, useRef } from 'react';
import { Routes, Route, Navigate, useLocation, useNavigate } from 'react-router-dom';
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

  useEffect(() => {
    // Extract language from URL path (works with or without base path prefix)
    const match = location.pathname.match(/(?:\/[^/]+)?\/(en|fr|es|de|ja|zh)(\/|$)/);
    const urlLang = match ? match[1] : null;

    if (urlLang && urlLang !== lang) {
      // URL has a different language — sync context to URL
      // This handles: direct URL access, browser back/forward, manual URL changes
      setLang(urlLang);
    }
  }, [location.pathname]);

  return null;
}

function SessionRedirect() {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    // GitHub Pages 404 fallback: 404.html stores the attempted path
    // in sessionStorage, then redirects to the root.
    // Here we restore the path and navigate to it.
    try {
      const redirect = sessionStorage.getItem('redirect');
      if (redirect) {
        sessionStorage.removeItem('redirect');

        // Parse the stored path and extract the part after BASE_PATH
        const url = new URL(redirect);
        const pathname = url.pathname;

        // Remove the base path prefix to get the React Router path
        // e.g., /idphoto/zh/features → /zh/features
        const baseUrl = import.meta.env.BASE_URL;
        const normalizedBase = baseUrl === '/' ? '/' : baseUrl.replace(/\/$/, '');
        const routerPath = normalizedBase !== '/'
          ? pathname.replace(new RegExp('^' + normalizedBase), '') || '/'
          : pathname;

        if (routerPath && routerPath !== '/' && routerPath !== location.pathname) {
          navigate(routerPath, { replace: true });
        }
      }
    } catch {}
  }, []);

  return null;
}

export default function App() {
  return (
    <>
      <SessionRedirect />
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
