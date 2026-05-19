import { ArrowRight, Check, Star } from 'lucide-react';
import Button from '../ui/Button';
import { useTranslation } from '../../i18n/useTranslation';
import { useLangPrefix } from '../../hooks/useLangPrefix';

export default function HeroSection() {
  const { t } = useTranslation();
  const prefix = useLangPrefix();

  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,#f5f1ec_0%,#faf8f5_70%)]" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-warm-200 to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 pt-20 sm:pt-28 lg:pt-36 pb-20 sm:pb-24 lg:pb-32">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-white/80 rounded-full border border-warm-200 shadow-subtle mb-8 animate-fade-in">
              <Star size={14} className="text-copper-500 fill-copper-500" />
              <span className="text-xs font-medium text-warm-700 tracking-wide">
                {t('hero.badge')}
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-serif text-warm-900 leading-[1.08] text-balance animate-fade-up">
              {t('hero.titlePart1')}{' '}
              <span className="text-copper-600">{t('hero.titleHighlight')}</span>{' '}
              {t('hero.titlePart2')}
            </h1>

            <p className="mt-6 text-base sm:text-lg text-warm-600 leading-relaxed max-w-lg animate-fade-up" style={{ animationDelay: '0.1s' }}>
              {t('hero.description')}
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-4 animate-fade-up" style={{ animationDelay: '0.2s' }}>
              <Button to={`${prefix}/editor`} variant="copper" size="lg" className="group">
                {t('hero.cta1')}
                <ArrowRight size={18} className="ml-2 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Button>
              <Button to={`${prefix}/features`} variant="outline" size="lg">
                {t('hero.cta2')}
              </Button>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-warm-500 animate-fade-up" style={{ animationDelay: '0.3s' }}>
              {[t('hero.trust1'), t('hero.trust2'), t('hero.trust3')].map((text) => (
                <span key={text} className="inline-flex items-center gap-1.5">
                  <Check size={14} className="text-sage-600" />
                  {text}
                </span>
              ))}
            </div>
          </div>

          <div className="relative animate-scale-in" style={{ animationDelay: '0.2s' }}>
            <div className="relative mx-auto max-w-sm lg:max-w-none">
              <div className="absolute -top-6 -left-6 w-24 h-24 rounded-full bg-sage-100/60 -z-10" />
              <div className="absolute -bottom-8 -right-8 w-32 h-32 rounded-full bg-copper-50 -z-10" />

              <div className="bg-white rounded-xl shadow-elevated border border-warm-200 overflow-hidden">
                <div className="bg-warm-900 px-6 py-4 flex items-center gap-3">
                  <div className="w-8 h-8 rounded-sm bg-copper-500 flex items-center justify-center">
                    <span className="text-white font-serif text-sm">P</span>
                  </div>
                  <div>
                    <div className="text-white text-sm font-medium leading-none">Passport Photo</div>
                    <div className="text-warm-400 text-xs mt-0.5">US Passport · 2×2 in</div>
                  </div>
                </div>

                <div className="p-6">
                  <div className="aspect-[3.5/4.5] bg-warm-100 rounded-lg border-2 border-dashed border-warm-300 flex items-center justify-center relative overflow-hidden">
                    <div className="absolute inset-2 rounded-md bg-gradient-to-b from-warm-200 to-warm-100 flex flex-col items-center justify-center">
                      <div className="w-16 h-20 bg-white rounded-[40%_40%_35%_35%] shadow-subtle relative">
                        <div className="absolute top-2 left-2 w-3 h-2 bg-warm-200 rounded-full" />
                        <div className="absolute top-2 right-2 w-3 h-2 bg-warm-200 rounded-full" />
                        <div className="absolute bottom-3 left-4 w-3 h-1.5 bg-copper-200 rounded-full" />
                      </div>
                      <div className="w-24 h-6 bg-white rounded-t-full mt-1 shadow-subtle" />
                    </div>
                    <div className="absolute top-3 right-3 bg-sage-600 text-white text-xs font-medium px-2.5 py-1 rounded-full shadow-subtle">
                      {t('editor.preview.compliant')}
                    </div>
                  </div>

                  <div className="mt-4 grid grid-cols-3 gap-3 text-center">
                    {[
                      { label: 'Size', value: '2×2"' },
                      { label: 'DPI', value: '300' },
                      { label: 'Format', value: 'JPEG' },
                    ].map((spec) => (
                      <div key={spec.label} className="bg-warm-50 rounded-md py-2 px-1">
                        <div className="text-xs text-warm-500">{spec.label}</div>
                        <div className="text-sm font-semibold text-warm-800">{spec.value}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="absolute -left-8 top-1/3 bg-white rounded-lg shadow-elevated border border-warm-200 px-4 py-3 hidden lg:block animate-fade-up" style={{ animationDelay: '0.5s' }}>
                <div className="flex items-center gap-2">
                  <Check size={16} className="text-sage-600" />
                  <span className="text-xs font-semibold text-warm-800 whitespace-nowrap">99.2% acceptance rate</span>
                </div>
              </div>

              <div className="absolute -right-6 bottom-1/3 bg-white rounded-lg shadow-elevated border border-warm-200 px-4 py-3 hidden lg:block animate-fade-up" style={{ animationDelay: '0.6s' }}>
                <div className="flex items-center gap-2">
                  <div className="flex -space-x-1.5">
                    {['US', 'GB', 'CA'].map((cc) => (
                      <div key={cc} className="w-5 h-5 rounded-full bg-warm-100 border border-white flex items-center justify-center text-[9px] font-bold text-warm-600">{cc}</div>
                    ))}
                  </div>
                  <span className="text-xs font-semibold text-warm-800 whitespace-nowrap">130+ countries</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
