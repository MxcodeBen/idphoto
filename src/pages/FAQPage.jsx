import { useState } from 'react';
import { ChevronDown, Search, ArrowRight, HelpCircle } from 'lucide-react';
import SectionHeader from '../components/ui/SectionHeader';
import Button from '../components/ui/Button';
import { useTranslation } from '../i18n/useTranslation';
import { useLangPrefix } from '../hooks/useLangPrefix';
import { faqItems } from '../data/faq';

export default function FAQPage() {
  const { t } = useTranslation();
  const prefix = useLangPrefix();
  const [openId, setOpenId] = useState(null);
  const [activeCategory, setActiveCategory] = useState('all');
  const [search, setSearch] = useState('');

  const toggle = (id) => setOpenId((prev) => (prev === id ? null : id));

  const categories = [
    { name: t('faqPage.categories.all'), value: 'all' },
    { name: t('faqPage.categories.gettingStarted'), value: 'gettingStarted' },
    { name: t('faqPage.categories.compliance'), value: 'compliance' },
    { name: t('faqPage.categories.privacy'), value: 'privacy' },
    { name: t('faqPage.categories.pricing'), value: 'pricing' },
    { name: t('faqPage.categories.troubleshooting'), value: 'troubleshooting' },
  ];

  const categorizedFAQ = {
    gettingStarted: [1, 3, 4, 8],
    compliance: [1, 2, 3, 7],
    privacy: [5, 8],
    pricing: [6, 7, 9, 10],
    troubleshooting: [3, 4, 9, 10],
  };

  const filteredFAQs = faqItems.filter((item) => {
    const matchesCategory = activeCategory === 'all' || categorizedFAQ[activeCategory]?.includes(item.id);
    const matchesSearch = !search || item.question.toLowerCase().includes(search.toLowerCase()) || item.answer.toLowerCase().includes(search.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <>
      <section className="py-20 sm:py-24 lg:py-28 bg-white border-b border-warm-200">
        <div className="max-w-3xl mx-auto px-5 sm:px-6 lg:px-8">
          <SectionHeader eyebrow={t('faqPage.eyebrow')} title={t('faqPage.title')} description={t('faqPage.description')} />
          <div className="mt-10 relative">
            <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-warm-400" />
            <input type="text" placeholder={t('faqPage.search')} value={search} onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-11 pr-4 py-3.5 text-sm bg-warm-50 border border-warm-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-copper-200 focus:border-copper-400 transition-all placeholder:text-warm-400" />
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="max-w-3xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2 mb-10">
            {categories.map((cat) => (
              <button key={cat.value} onClick={() => setActiveCategory(cat.value)}
                className={`px-4 py-2 text-xs font-semibold tracking-wide rounded-full transition-all duration-200 ${activeCategory === cat.value ? 'bg-warm-900 text-white' : 'bg-warm-100 text-warm-600 hover:bg-warm-200 hover:text-warm-800'}`}>
                {cat.name}
              </button>
            ))}
          </div>

          {filteredFAQs.length > 0 ? (
            <div className="space-y-3">
              {filteredFAQs.map((item) => {
                const isOpen = openId === item.id;
                return (
                  <div key={item.id} className="border border-warm-200 rounded-lg overflow-hidden transition-all duration-200 hover:border-warm-300">
                    <button onClick={() => toggle(item.id)} className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left">
                      <span className="text-sm font-semibold text-warm-800 pr-4">{item.question}</span>
                      <ChevronDown size={18} className={`text-warm-400 flex-shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
                    </button>
                    <div className={`overflow-hidden transition-all duration-300 ${isOpen ? 'max-h-[30rem] pb-5 px-6' : 'max-h-0'}`}>
                      <p className="text-sm text-warm-600 leading-relaxed">{item.answer}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-16">
              <HelpCircle size={48} className="text-warm-300 mx-auto mb-4" />
              <h3 className="text-lg font-serif text-warm-700">{t('faqPage.noResults')}</h3>
              <p className="mt-1 text-sm text-warm-500">{t('faqPage.noResultsHint')}</p>
            </div>
          )}
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-warm-900">
        <div className="max-w-3xl mx-auto px-5 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl font-serif text-white">{t('faqPage.stillNeedHelp')}</h2>
          <p className="mt-3 text-warm-400">{t('faqPage.stillNeedHelpDesc')}</p>
          <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Button to={`${prefix}/editor`} variant="copper" size="lg" className="group">
              {t('faqPage.tryEditor')}
              <ArrowRight size={18} className="ml-2 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Button>
            <Button href="mailto:support@passportmaker.com" variant="white" size="lg">{t('faqPage.contactSupport')}</Button>
          </div>
        </div>
      </section>
    </>
  );
}
