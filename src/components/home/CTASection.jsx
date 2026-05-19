import { ArrowRight, Shield, Zap, CreditCard } from 'lucide-react';
import Button from '../ui/Button';
import { useTranslation } from '../../i18n/useTranslation';
import { useLangPrefix } from '../../hooks/useLangPrefix';

export default function CTASection() {
  const { t } = useTranslation();
  const prefix = useLangPrefix();

  return (
    <section className="py-20 sm:py-28 lg:py-32 bg-warm-900 relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-copper-500 blur-3xl translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-sage-500 blur-3xl -translate-x-1/2 translate-y-1/2" />
      </div>

      <div className="relative max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-white text-balance leading-tight">
          {t('cta.title')}
        </h2>
        <p className="mt-4 text-base sm:text-lg text-warm-400 max-w-lg mx-auto">
          {t('cta.description')}
        </p>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button to={`${prefix}/editor`} variant="copper" size="lg" className="group">
            {t('cta.cta1')}
            <ArrowRight size={18} className="ml-2 transition-transform duration-200 group-hover:translate-x-0.5" />
          </Button>
          <Button to={`${prefix}/pricing`} variant="white" size="lg">
            {t('cta.cta2')}
          </Button>
        </div>

        <div className="mt-12 grid sm:grid-cols-3 gap-6 max-w-2xl mx-auto text-left">
          {[
            { icon: Shield, title: t('cta.feature1Title'), desc: t('cta.feature1Desc') },
            { icon: Zap, title: t('cta.feature2Title'), desc: t('cta.feature2Desc') },
            { icon: CreditCard, title: t('cta.feature3Title'), desc: t('cta.feature3Desc') },
          ].map((item) => (
            <div key={item.title} className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-lg bg-warm-800 flex items-center justify-center flex-shrink-0">
                <item.icon size={18} className="text-copper-400" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-white">{item.title}</h4>
                <p className="mt-0.5 text-xs text-warm-500 leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
