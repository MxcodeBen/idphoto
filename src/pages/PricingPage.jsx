import { useEffect } from 'react';
import { Check, X, ArrowRight, HelpCircle } from 'lucide-react';
import SectionHeader from '../components/ui/SectionHeader';
import Button from '../components/ui/Button';
import { useTranslation } from '../i18n/useTranslation';
import { useLangPrefix } from '../hooks/useLangPrefix';

export default function PricingPage() {
  const { t } = useTranslation();
  const prefix = useLangPrefix();

  useEffect(() => {
    document.title = `${t('pricingPage.eyebrow')} — PassportMaker`;
  }, [t]);

  const plans = ['free', 'single', 'bundle'];
  const isPopular = (id) => id === 'single';

  const pricingFaqs = [
    { q: t('pricingPage.question1'), a: t('pricingPage.answer1') },
    { q: t('pricingPage.question2'), a: t('pricingPage.answer2') },
    { q: t('pricingPage.question3'), a: t('pricingPage.answer3') },
    { q: t('pricingPage.question4'), a: t('pricingPage.answer4') },
  ];

  return (
    <>
      <section className="py-20 sm:py-24 lg:py-28 bg-white border-b border-warm-200">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <SectionHeader eyebrow={t('pricingPage.eyebrow')} title={t('pricingPage.title')} description={t('pricingPage.description')} />
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="max-w-5xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-8 items-start">
            {plans.map((planId) => {
              const plan = t(`pricingPage.plans.${planId}`);
              const planFeatures = Array.isArray(plan?.features) ? plan.features : [];
              const popular = isPopular(planId);
              const prices = planId === 'free' ? t('pricingPage.plans.free.price') : planId === 'single' ? '$9.99' : '$14.99';

              return (
                <div key={planId} className={`relative rounded-2xl border-2 p-6 sm:p-8 ${popular ? 'border-copper-500 bg-white shadow-elevated scale-[1.02] lg:scale-105' : 'border-warm-200 bg-white shadow-subtle'}`}>
                  {popular && <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-copper-600 text-white text-xs font-bold px-4 py-1.5 rounded-full tracking-wide">{t('pricingPage.mostPopular')}</div>}
                  <div className="text-center">
                    <h3 className="text-xl font-serif text-warm-900">{plan?.name || ''}</h3>
                    <p className="mt-1 text-sm text-warm-500">{plan?.description || ''}</p>
                    <div className="mt-6">
                      <span className="text-5xl font-serif text-warm-900">{prices}</span>
                      {planId !== 'free' && <span className="text-sm text-warm-500 ml-1">/one-time</span>}
                    </div>
                  </div>
                  <ul className="mt-8 space-y-3">
                    {planFeatures.map((feature, i) => (
                      <li key={i} className="flex items-start gap-3 text-sm">
                        <Check size={16} className="text-sage-600 flex-shrink-0 mt-0.5" />
                        <span className="text-warm-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8">
                    <Button to={`${prefix}/editor`} variant={popular ? 'copper' : 'outline'} size="lg" className="w-full">
                      {plan?.cta || ''}
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-28 bg-white">
        <div className="max-w-3xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-10">
            <HelpCircle size={24} className="text-copper-600" />
            <h2 className="text-2xl font-serif text-warm-900">{t('pricingPage.faqTitle')}</h2>
          </div>
          <div className="space-y-6">
            {pricingFaqs.map((item) => (
              <div key={item.q}>
                <h3 className="text-sm font-semibold text-warm-800">{item.q}</h3>
                <p className="mt-1.5 text-sm text-warm-600 leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl font-serif text-warm-900">{t('pricingPage.stillQuestions')}</h2>
          <p className="mt-3 text-warm-600">{t('pricingPage.stillQuestionsDesc')}</p>
          <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Button to={`${prefix}/faq`} variant="outline" size="lg">{t('pricingPage.viewFAQ')}</Button>
            <Button to={`${prefix}/editor`} variant="copper" size="lg" className="group">
              {t('pricingPage.tryFree')}
              <ArrowRight size={18} className="ml-2 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
