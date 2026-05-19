import { Star } from 'lucide-react';
import SectionHeader from '../ui/SectionHeader';
import { useTranslation } from '../../i18n/useTranslation';
import { testimonials } from '../../data/testimonials';

export default function Testimonials() {
  const { t } = useTranslation();

  return (
    <section className="py-20 sm:py-28 lg:py-32">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={t('testimonials.eyebrow')}
          title={t('testimonials.title')}
          description={t('testimonials.description')}
        />

        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((tItem) => (
            <div key={tItem.id} className="bg-white rounded-xl p-6 sm:p-7 border border-warm-200 shadow-subtle hover:shadow-card transition-all duration-300 flex flex-col">
              <div className="flex items-center gap-1 mb-4">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={14} className={i < tItem.rating ? 'text-copper-500 fill-copper-500' : 'text-warm-300'} />
                ))}
              </div>
              <blockquote className="text-sm text-warm-700 leading-relaxed flex-1">
                &ldquo;{tItem.text}&rdquo;
              </blockquote>
              <div className="mt-5 pt-4 border-t border-warm-100 flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-sage-100 text-sage-700 flex items-center justify-center text-xs font-bold">
                  {tItem.avatar}
                </div>
                <div>
                  <div className="text-sm font-semibold text-warm-800 leading-tight">{tItem.name}</div>
                  <div className="text-xs text-warm-500">{tItem.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
