import { useState } from 'react';
import { ChevronDown, ArrowRight } from 'lucide-react';
import SectionHeader from '../ui/SectionHeader';
import Button from '../ui/Button';
import { useTranslation } from '../../i18n/useTranslation';
import { useLangPrefix } from '../../hooks/useLangPrefix';
import { faqItems } from '../../data/faq';

export default function FAQ() {
  const { t } = useTranslation();
  const prefix = useLangPrefix();
  const [openId, setOpenId] = useState(null);
  const toggle = (id) => setOpenId((prev) => (prev === id ? null : id));

  return (
    <section className="py-20 sm:py-28 lg:py-32 bg-white">
      <div className="max-w-3xl mx-auto px-5 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={t('faqSection.eyebrow')}
          title={t('faqSection.title')}
          description={t('faqSection.description')}
        />

        <div className="mt-14 space-y-3">
          {faqItems.slice(0, 6).map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id} className="border border-warm-200 rounded-lg overflow-hidden transition-all duration-200 hover:border-warm-300">
                <button onClick={() => toggle(item.id)} className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left">
                  <span className="text-sm font-semibold text-warm-800 pr-4">{item.question}</span>
                  <ChevronDown size={18} className={`text-warm-400 flex-shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
                </button>
                <div className={`overflow-hidden transition-all duration-300 ${isOpen ? 'max-h-96 pb-5 px-6' : 'max-h-0'}`}>
                  <p className="text-sm text-warm-600 leading-relaxed">{item.answer}</p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-8 text-center">
          <Button to={`${prefix}/faq`} variant="ghost" size="sm" className="group">
            {t('faqSection.viewAll')}
            <ArrowRight size={16} className="ml-1.5 transition-transform duration-200 group-hover:translate-x-0.5" />
          </Button>
        </div>
      </div>
    </section>
  );
}
