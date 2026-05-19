import { useEffect } from 'react';
import { Outlet, useParams } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import { useTranslation } from '../../i18n/useTranslation';
import useScrollToTop from '../../hooks/useScrollToTop';

export default function Layout() {
  useScrollToTop();
  const { lang } = useTranslation();
  const { lang: urlLang } = useParams();

  // Sync HTML lang attribute with URL language
  useEffect(() => {
    document.documentElement.lang = urlLang || lang;
  }, [urlLang, lang]);

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1 pt-16 sm:pt-20">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
