import { Link, useParams } from 'react-router-dom';
import { useTranslation } from '../../i18n/useTranslation';

export default function Footer() {
  const { t, lang } = useTranslation();
  const { lang: urlLang } = useParams();
  const langPrefix = `/${urlLang || lang}`;

  const footerLinks = {
    [t('footer.product')]: [
      { label: t('footer.features'), path: `${langPrefix}/features` },
      { label: t('footer.pricing'), path: `${langPrefix}/pricing` },
      { label: t('footer.photoEditor'), path: `${langPrefix}/editor` },
      { label: t('footer.supportedDocuments'), path: `${langPrefix}/features#documents` },
    ],
    [t('footer.support')]: [
      { label: t('footer.faq'), path: `${langPrefix}/faq` },
      { label: t('footer.photoRequirements'), path: `${langPrefix}/faq` },
      { label: t('footer.refundPolicy'), path: `${langPrefix}/faq` },
    ],
    [t('footer.legal')]: [
      { label: t('footer.privacyPolicy'), path: `${langPrefix}/privacy` },
      { label: t('footer.termsOfService'), path: `${langPrefix}/privacy` },
    ],
  };

  return (
    <footer className="bg-warm-900 text-warm-300">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
          <div className="col-span-2 md:col-span-1">
            <Link to={langPrefix} className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-sm bg-copper-500 flex items-center justify-center">
                <span className="text-white font-serif text-lg leading-none mt-0.5">P</span>
              </div>
              <span className="font-serif text-xl tracking-tight text-white">PassportMaker</span>
            </Link>
            <p className="text-sm text-warm-400 leading-relaxed mt-3 max-w-xs">
              {t('footer.tagline')}
            </p>
          </div>

          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-xs font-semibold tracking-[0.15em] uppercase text-warm-100 mb-4">
                {title}
              </h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.path}
                      className="text-sm text-warm-400 hover:text-warm-100 transition-colors duration-200"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 pt-8 border-t border-warm-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-warm-500">
          <p>&copy; {new Date().getFullYear()} PassportMaker. All rights reserved.</p>
          <p className="text-xs text-warm-600">{t('footer.privacyNote')}</p>
        </div>
      </div>
    </footer>
  );
}
