import { useEffect } from 'react';
import { Check, ArrowRight, Shield, Zap, Sparkles, ScanFace, Crop, Eraser, Shirt, Eye, FileImage } from 'lucide-react';
import SectionHeader from '../components/ui/SectionHeader';
import Button from '../components/ui/Button';
import { useTranslation } from '../i18n/useTranslation';
import { useLangPrefix } from '../hooks/useLangPrefix';

const iconMap = { ShieldCheck: Shield, Eraser: Eraser, Crop: Crop, Shirt: Shirt, Sparkles: Sparkles, ScanFace: ScanFace, FileImage: FileImage, Eye: Eye };
const featureIcons = ['ShieldCheck', 'Eraser', 'Crop', 'Shirt', 'Sparkles', 'ScanFace', 'FileImage', 'Eye'];
const featureColors = ['sage', 'copper', 'sage', 'copper', 'sage', 'copper', 'sage', 'copper'];

const comparisonRows = [
  ['processingTime', 'row1val1', 'row1val2', 'row1val3'],
  ['cost', 'row2val1', 'row2val2', 'row2val3'],
  ['aiCompliance', 'row3val1', 'row3val2', 'row3val3'],
  ['availability', 'row4val1', 'row4val2', 'row4val3'],
  ['multipleFormats', 'row5val1', 'row5val2', 'row5val3'],
  ['backgroundRemoval', 'row6val1', 'row6val2', 'row6val3'],
  ['clothingChange', 'row7val1', 'row7val2', 'row7val3'],
  ['reDownload', 'row8val1', 'row8val2', 'row8val3'],
];

export default function FeaturesPage() {
  const { t } = useTranslation();
  const prefix = useLangPrefix();

  useEffect(() => {
    document.title = `${t('featuresPage.eyebrow')} — PassportMaker`;
  }, [t]);

  return (
    <>
      <section className="py-20 sm:py-24 lg:py-28 bg-white border-b border-warm-200">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <SectionHeader eyebrow={t('featuresPage.eyebrow')} title={t('featuresPage.title')} description={t('featuresPage.description')} />
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="space-y-16 sm:space-y-24">
            {[0, 1, 2, 3, 4, 5, 6, 7].map((index) => {
              const ft = t(`features.${Math.min(index, 5)}`);
              const feature = typeof ft === 'object' ? ft : {};
              const LucideIcon = iconMap[featureIcons[index]] || Zap;
              const fc = featureColors[index];
              const ftPageFeatures = t('featuresPage.featureItems');
              const featureItems = Array.isArray(ftPageFeatures) ? ftPageFeatures : [];

              return (
                <div key={index} className={`grid lg:grid-cols-2 gap-10 lg:gap-16 items-center`}>
                  <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                    <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 ${fc === 'copper' ? 'bg-copper-50 text-copper-600' : 'bg-sage-50 text-sage-600'}`}>
                      <LucideIcon size={28} />
                    </div>
                    <span className="text-xs font-semibold tracking-[0.1em] uppercase text-warm-400">{feature.subtitle || ''}</span>
                    <h2 className="mt-2 text-3xl sm:text-4xl font-serif text-warm-900 leading-tight">{feature.title || ''}</h2>
                    <p className="mt-4 text-base text-warm-600 leading-relaxed max-w-lg">{feature.description || ''}</p>
                    <ul className="mt-6 space-y-3">
                      {featureItems.map((item) => (
                        <li key={item} className="flex items-center gap-3 text-sm text-warm-700">
                          <Check size={16} className="text-sage-600 flex-shrink-0" />{item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
                    <div className="bg-warm-50 rounded-2xl border border-warm-200 p-6 sm:p-8 shadow-card">
                      <div className="aspect-video bg-gradient-to-br from-warm-100 to-warm-50 rounded-xl flex items-center justify-center">
                        <LucideIcon size={64} className={fc === 'copper' ? 'text-copper-300' : 'text-sage-300'} />
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <SectionHeader title={t('featuresPage.comparisonTitle')} description={t('featuresPage.comparisonSubtitle')} />
          <div className="mt-14 overflow-x-auto">
            <table className="w-full min-w-[600px]">
              <thead>
                <tr className="border-b border-warm-200">
                  <th className="text-left py-4 pr-6 text-sm font-semibold text-warm-500">{t('comparison.feature')}</th>
                  <th className="text-center py-4 px-6 text-sm font-semibold text-copper-700 bg-copper-50 rounded-t-lg">{t('featuresPage.tableHeader1')}</th>
                  <th className="text-center py-4 px-6 text-sm font-semibold text-warm-500">{t('featuresPage.tableHeader2')}</th>
                  <th className="text-center py-4 px-6 text-sm font-semibold text-warm-500">{t('featuresPage.tableHeader3')}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-warm-100">
                {comparisonRows.map(([labelKey, val1, val2, val3], i) => (
                  <tr key={i} className="hover:bg-warm-50/50 transition-colors">
                    <td className="py-4 pr-6 text-sm text-warm-700 font-medium">{t(`comparison.${labelKey}`)}</td>
                    <td className="py-4 px-6 text-sm text-sage-700 font-semibold bg-copper-50/30 text-center">{t(`comparison.${val1}`)}</td>
                    <td className="py-4 px-6 text-sm text-warm-500 text-center">{t(`comparison.${val2}`)}</td>
                    <td className="py-4 px-6 text-sm text-warm-500 text-center">{t(`comparison.${val3}`)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl font-serif text-warm-900">{t('featuresPage.ctaTitle')}</h2>
          <p className="mt-3 text-warm-600">{t('featuresPage.ctaSubtitle')}</p>
          <div className="mt-6">
            <Button to={`${prefix}/editor`} variant="copper" size="lg" className="group">
              {t('featuresPage.cta')}
              <ArrowRight size={18} className="ml-2 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
