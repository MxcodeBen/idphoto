import { useState, useRef, useEffect } from 'react';
import { useNavigate, useLocation, useParams } from 'react-router-dom';
import { Globe, Check } from 'lucide-react';
import { useTranslation } from '../../i18n/useTranslation';

const langLabels = {
  en: 'English',
  fr: 'Français',
  es: 'Español',
  de: 'Deutsch',
  ja: '日本語',
  zh: '中文',
};

const langFlags = {
  en: 'EN',
  fr: 'FR',
  es: 'ES',
  de: 'DE',
  ja: '日',
  zh: '中',
};

export default function LanguageSwitcher() {
  const { lang, setLang, supportedLangs } = useTranslation();
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();
  const { lang: urlLang } = useParams();

  useEffect(() => {
    function handleClickOutside(e) {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLangChange = (code) => {
    if (code === lang) {
      setOpen(false);
      return;
    }

    // Update context first for instant UI response
    setLang(code);
    setOpen(false);

    // Then navigate to the new language-prefixed URL
    // This triggers React Router to re-render the route tree with the new :lang param
    const currentLang = urlLang || lang;
    const currentPath = location.pathname;

    let newPath;
    if (currentPath.match(/^\/(en|fr|es|de|ja|zh)(\/|$)/)) {
      // Replace the language prefix in the URL
      newPath = currentPath.replace(/^\/(en|fr|es|de|ja|zh)/, `/${code}`);
    } else {
      // No language prefix in URL (shouldn't happen, but handle gracefully)
      newPath = `/${code}${currentPath}`;
    }

    navigate(newPath, { replace: true });
  };

  return (
    <div ref={containerRef} className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-1.5 px-2.5 py-2 text-sm font-medium text-warm-600 hover:text-warm-900 hover:bg-warm-100 rounded-sm transition-colors duration-200"
        aria-label="Switch language"
      >
        <Globe size={16} />
        <span className="hidden sm:inline">{langFlags[lang] || 'EN'}</span>
      </button>

      {open && (
        <div className="absolute right-0 top-full mt-2 w-48 bg-white rounded-lg border border-warm-200 shadow-elevated py-1 z-50 animate-scale-in origin-top-right">
          {supportedLangs.map((code) => (
            <button
              key={code}
              onClick={() => handleLangChange(code)}
              className={`w-full flex items-center justify-between px-4 py-2.5 text-sm transition-colors duration-150 hover:bg-warm-50 ${
                lang === code ? 'text-copper-700 font-semibold bg-copper-50/50' : 'text-warm-700'
              }`}
            >
              <span>{langLabels[code]}</span>
              {lang === code && <Check size={16} className="text-copper-600" />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export { langLabels };
