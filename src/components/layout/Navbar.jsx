import { useState, useEffect, useCallback } from 'react';
import { Link, NavLink, useParams } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import Button from '../ui/Button';
import LanguageSwitcher from './LanguageSwitcher';
import { useTranslation } from '../../i18n/useTranslation';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { lang: urlLang } = useParams();
  const { t, lang } = useTranslation();

  const langPrefix = `/${urlLang || lang}`;

  const navLinks = [
    { label: t('nav.home'), path: `${langPrefix}/` },
    { label: t('nav.features'), path: `${langPrefix}/features` },
    { label: t('nav.pricing'), path: `${langPrefix}/pricing` },
    { label: t('nav.editor'), path: `${langPrefix}/editor` },
    { label: t('nav.faq'), path: `${langPrefix}/faq` },
  ];

  const onScroll = useCallback(() => {
    setScrolled(window.scrollY > 20);
  }, []);

  useEffect(() => {
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [onScroll]);

  useEffect(() => {
    setOpen(false);
  }, [urlLang]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  const linkClass = ({ isActive }) =>
    `relative text-sm font-medium tracking-tight transition-colors duration-200 py-2 ${
      isActive ? 'text-copper-600' : 'text-warm-700 hover:text-warm-900'
    }`;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-warm-50/90 backdrop-blur-xl border-b border-warm-200 shadow-subtle'
          : 'bg-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          <Link to={langPrefix} className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-sm bg-copper-600 flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
              <span className="text-white font-serif text-lg leading-none mt-0.5">P</span>
            </div>
            <span className="font-serif text-xl tracking-tight text-warm-900 hidden sm:block">
              PassportMaker
            </span>
          </Link>

          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <NavLink key={link.path} to={link.path} className={linkClass} end={link.path === langPrefix}>
                {({ isActive }) => (
                  <span className="relative px-3 py-2 rounded-sm transition-colors hover:bg-warm-100">
                    {link.label}
                    {isActive && (
                      <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-copper-500 rounded-full" />
                    )}
                  </span>
                )}
              </NavLink>
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-3">
            <LanguageSwitcher />
            <Button to={`${langPrefix}/editor`} variant="copper" size="sm">
              {t('nav.startEditing')}
            </Button>
          </div>

          <button
            className="lg:hidden p-2 -mr-2 rounded-sm text-warm-700 hover:bg-warm-100 transition-colors"
            onClick={() => setOpen(!open)}
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        className={`lg:hidden fixed inset-0 top-16 bg-warm-50 z-40 transition-all duration-300 ${
          open ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4 pointer-events-none'
        }`}
      >
        <div className="flex flex-col p-6 gap-1">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === langPrefix}
              className={({ isActive }) =>
                `text-lg font-medium tracking-tight py-3 px-4 rounded-sm transition-colors ${
                  isActive
                    ? 'text-copper-600 bg-copper-50'
                    : 'text-warm-700 hover:text-warm-900 hover:bg-warm-100'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
          <div className="mt-4 flex items-center gap-2 px-4">
            <LanguageSwitcher />
          </div>
          <div className="mt-4 pt-4 border-t border-warm-200">
            <Button to={`${langPrefix}/editor`} variant="copper" size="lg" className="w-full">
              {t('nav.startEditing')}
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
