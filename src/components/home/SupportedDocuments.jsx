import { Globe, ChevronRight } from 'lucide-react';
import SectionHeader from '../ui/SectionHeader';
import Button from '../ui/Button';
import { useTranslation } from '../../i18n/useTranslation';
import { useLangPrefix } from '../../hooks/useLangPrefix';
import { documentCategories, quickDocuments } from '../../data/documents';

export default function SupportedDocuments() {
  const { t } = useTranslation();
  const prefix = useLangPrefix();

  return (
    <section id="documents" className="py-20 sm:py-28 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={t('documents.eyebrow')}
          title={t('documents.title')}
          description={t('documents.description')}
        />

        <div className="mt-16 grid md:grid-cols-3 gap-8">
          {documentCategories.map((category) => (
            <div key={category.id} className="bg-warm-50 rounded-xl p-6 sm:p-8 border border-warm-200">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-white border border-warm-200 flex items-center justify-center text-copper-600">
                  <Globe size={20} />
                </div>
                <h3 className="font-serif text-xl text-warm-900">
                  {t(`documents.categories.${category.id === 'passports' ? 'passports' : category.id === 'visas' ? 'visas' : 'idCards'}`)}
                </h3>
              </div>
              <ul className="space-y-3">
                {category.countries.slice(0, 6).map((country) => (
                  <li key={country.name} className="flex items-center justify-between text-sm">
                    <span className="text-warm-700 font-medium">{country.name}</span>
                    <span className="text-warm-400 text-xs tabular-nums">{country.size}</span>
                  </li>
                ))}
                {category.countries.length > 6 && (
                  <li className="text-xs text-copper-600 font-medium pt-1">
                    +{category.countries.length - 6} more
                  </li>
                )}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12">
          <div className="bg-warm-50 rounded-xl p-6 sm:p-8 border border-warm-200">
            <h4 className="text-sm font-semibold tracking-[0.1em] uppercase text-warm-500 mb-4">
              {t('documents.quickSelect')}
            </h4>
            <div className="flex flex-wrap gap-2">
              {quickDocuments.map((doc) => (
                <button
                  key={doc}
                  className="px-4 py-2 text-sm font-medium text-warm-700 bg-white rounded-full border border-warm-200 hover:border-copper-300 hover:text-copper-700 hover:bg-copper-50 transition-all duration-200"
                >
                  {doc}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 text-center">
          <Button to={`${prefix}/editor`} variant="outline" size="sm" className="group">
            {t('documents.viewAll')}
            <ChevronRight size={16} className="ml-1 transition-transform duration-200 group-hover:translate-x-0.5" />
          </Button>
        </div>
      </div>
    </section>
  );
}
