import { useEffect } from 'react';
import { Shield, Lock, Eye, Trash2 } from 'lucide-react';
import { useTranslation } from '../i18n/useTranslation';

const sectionIcons = [Shield, Eye, Lock, Trash2];

export default function PrivacyPage() {
  const { t } = useTranslation();

  useEffect(() => {
    document.title = `${t('privacy.title')} — PassportMaker`;
  }, [t]);

  const sections = t('privacy.sections');
  const sectionArray = Array.isArray(sections) ? sections : [];
  const principles = t('privacy.principles');
  const principlesArray = Array.isArray(principles) ? principles : [];
  const termsText = t('privacy.termsText');
  const termsArray = Array.isArray(termsText) ? termsText : [];

  return (
    <>
      <section className="py-20 sm:py-24 lg:py-28 bg-white border-b border-warm-200">
        <div className="max-w-3xl mx-auto px-5 sm:px-6 lg:px-8">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-warm-900 leading-tight">{t('privacy.title')}</h1>
          <p className="mt-4 text-base text-warm-600 leading-relaxed">{t('privacy.lastUpdated')}</p>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="max-w-3xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="bg-sage-50 border border-sage-200 rounded-2xl p-6 sm:p-8 mb-14">
            <h2 className="text-lg font-serif text-sage-800 mb-4">{t('privacy.keyTitle')}</h2>
            <ul className="space-y-2.5">
              {principlesArray.map((principle) => (
                <li key={principle} className="flex items-center gap-3 text-sm text-sage-700">
                  <Shield size={14} className="text-sage-600 flex-shrink-0" />{principle}
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-12">
            {sectionArray.map((section, idx) => {
              const IconComponent = sectionIcons[idx] || Shield;
              const content = Array.isArray(section?.content) ? section.content : [];
              return (
                <div key={section?.title || idx}>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-lg bg-copper-50 text-copper-600 flex items-center justify-center">
                      <IconComponent size={20} />
                    </div>
                    <h2 className="text-xl font-serif text-warm-900">{section?.title || ''}</h2>
                  </div>
                  <div className="space-y-3">
                    {content.map((paragraph, i) => (
                      <p key={i} className="text-sm text-warm-600 leading-relaxed">{paragraph}</p>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-14 pt-8 border-t border-warm-200">
            <h2 className="text-xl font-serif text-warm-900 mb-3">{t('privacy.contact')}</h2>
            <p className="text-sm text-warm-600 leading-relaxed">
              {t('privacy.contactText')}{' '}
              <a href="mailto:privacy@passportmaker.com" className="text-copper-600 hover:text-copper-800 underline">privacy@passportmaker.com</a>.
            </p>
          </div>

          <div className="mt-8 pt-8 border-t border-warm-200">
            <h2 className="text-xl font-serif text-warm-900 mb-3">{t('privacy.terms')}</h2>
            <div className="space-y-3 text-sm text-warm-600 leading-relaxed">
              {termsArray.map((text, i) => <p key={i}>{text}</p>)}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
