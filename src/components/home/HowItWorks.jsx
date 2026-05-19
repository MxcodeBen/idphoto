import { Upload, Wand2, Download } from 'lucide-react';
import SectionHeader from '../ui/SectionHeader';
import { useTranslation } from '../../i18n/useTranslation';

export default function HowItWorks() {
  const { t } = useTranslation();

  const steps = [
    { number: '01', icon: Upload, title: t('howItWorks.step1Title'), description: t('howItWorks.step1Desc') },
    { number: '02', icon: Wand2, title: t('howItWorks.step2Title'), description: t('howItWorks.step2Desc') },
    { number: '03', icon: Download, title: t('howItWorks.step3Title'), description: t('howItWorks.step3Desc') },
  ];

  return (
    <section className="py-20 sm:py-28 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={t('howItWorks.eyebrow')}
          title={t('howItWorks.title')}
          description={t('howItWorks.description')}
        />

        <div className="mt-16 grid sm:grid-cols-3 gap-8 lg:gap-12">
          {steps.map((step, index) => (
            <div key={step.number} className="relative group">
              {index < steps.length - 1 && (
                <div className="hidden sm:block absolute top-12 left-[calc(50%+2rem)] w-[calc(100%-4rem)] h-px">
                  <div className="h-full bg-gradient-to-r from-warm-200 to-transparent" />
                </div>
              )}
              <div className="text-center sm:text-left">
                <span className="text-6xl sm:text-7xl font-serif text-warm-100 group-hover:text-copper-50 transition-colors duration-500 leading-none select-none">
                  {step.number}
                </span>
                <div className="mt-4 sm:mt-6">
                  <div className="w-12 h-12 rounded-lg bg-copper-50 text-copper-600 flex items-center justify-center mb-4 group-hover:bg-copper-100 transition-colors duration-300">
                    <step.icon size={24} />
                  </div>
                  <h3 className="text-xl font-serif text-warm-900">{step.title}</h3>
                  <p className="mt-2 text-sm text-warm-600 leading-relaxed max-w-xs">{step.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
