import { ArrowRight } from 'lucide-react';
import SectionHeader from '../ui/SectionHeader';
import Card from '../ui/Card';
import Icon from '../ui/Icon';
import Button from '../ui/Button';
import { useTranslation } from '../../i18n/useTranslation';
import { useLangPrefix } from '../../hooks/useLangPrefix';

const featureIcons = ['ShieldCheck', 'Eraser', 'Crop', 'Shirt', 'Sparkles', 'ScanFace'];
const featureColors = ['sage', 'copper', 'sage', 'copper', 'sage', 'copper'];

export default function FeaturesShowcase() {
  const { t } = useTranslation();
  const prefix = useLangPrefix();

  return (
    <section className="py-20 sm:py-28 lg:py-32">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={t('featuresSection.eyebrow')}
          title={t('featuresSection.title')}
          description={t('featuresSection.description')}
        />

        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[0, 1, 2, 3, 4, 5].map((index) => {
            const ft = t(`features.${index}`);
            const feature = typeof ft === 'object' ? ft : {};
            return (
              <Card key={index} hover className="group">
                <div
                  className={`w-12 h-12 rounded-lg flex items-center justify-center mb-5 transition-colors duration-300 ${
                    featureColors[index] === 'copper'
                      ? 'bg-copper-50 text-copper-600 group-hover:bg-copper-100'
                      : 'bg-sage-50 text-sage-600 group-hover:bg-sage-100'
                  }`}
                >
                  <Icon name={featureIcons[index]} size={24} />
                </div>
                <span className="text-xs font-semibold tracking-[0.1em] uppercase text-warm-400">
                  {feature.subtitle || ''}
                </span>
                <h3 className="mt-1.5 text-xl font-serif text-warm-900">{feature.title || ''}</h3>
                <p className="mt-3 text-sm text-warm-600 leading-relaxed">{feature.description || ''}</p>
              </Card>
            );
          })}
        </div>

        <div className="mt-10 text-center">
          <Button to={`${prefix}/features`} variant="ghost" size="sm" className="group">
            {t('featuresSection.exploreAll')}
            <ArrowRight size={16} className="ml-1.5 transition-transform duration-200 group-hover:translate-x-0.5" />
          </Button>
        </div>
      </div>
    </section>
  );
}
