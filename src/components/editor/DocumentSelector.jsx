import { useState } from 'react';
import { Search, ChevronDown, Globe } from 'lucide-react';
import { useTranslation } from '../../i18n/useTranslation';
import { documentCategories, quickDocuments } from '../../data/documents';

export default function DocumentSelector({ selected, onSelect }) {
  const { t } = useTranslation();
  const [search, setSearch] = useState('');
  const [expandedCategory, setExpandedCategory] = useState('passports');

  const filteredCategories = documentCategories.map((cat) => ({
    ...cat,
    countries: cat.countries.filter((c) => c.name.toLowerCase().includes(search.toLowerCase())),
  })).filter((cat) => cat.countries.length > 0);

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-serif text-warm-900">{t('editor.selectDoc.title')}</h3>
        <p className="text-sm text-warm-500 mt-1">{t('editor.selectDoc.description')}</p>
      </div>

      <div className="relative">
        <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-warm-400" />
        <input type="text" placeholder={t('editor.selectDoc.search')} value={search} onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-10 pr-4 py-3 text-sm bg-white border border-warm-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-copper-200 focus:border-copper-400 transition-all placeholder:text-warm-400" />
      </div>

      {!search && (
        <div>
          <h4 className="text-xs font-semibold tracking-[0.1em] uppercase text-warm-500 mb-3">{t('editor.selectDoc.popular')}</h4>
          <div className="flex flex-wrap gap-2">
            {quickDocuments.slice(0, 8).map((doc) => (
              <button key={doc} onClick={() => onSelect({ name: doc, type: 'quick', size: '' })}
                className={`px-3.5 py-2 text-xs font-medium rounded-full border transition-all duration-200 ${selected?.name === doc ? 'bg-copper-600 text-white border-copper-600' : 'bg-white text-warm-700 border-warm-200 hover:border-copper-300 hover:text-copper-700'}`}>
                {doc}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="space-y-2">
        {filteredCategories.map((category) => (
          <div key={category.id} className="border border-warm-200 rounded-lg overflow-hidden">
            <button onClick={() => setExpandedCategory(expandedCategory === category.id ? null : category.id)}
              className="w-full flex items-center justify-between px-4 py-3 hover:bg-warm-50 transition-colors">
              <div className="flex items-center gap-3">
                <Globe size={16} className="text-copper-600" />
                <span className="text-sm font-semibold text-warm-800">
                  {t(`documents.categories.${category.id === 'passports' ? 'passports' : category.id === 'visas' ? 'visas' : 'idCards'}`)}
                </span>
                <span className="text-xs text-warm-400">({category.countries.length})</span>
              </div>
              <ChevronDown size={16} className={`text-warm-400 transition-transform duration-200 ${expandedCategory === category.id ? 'rotate-180' : ''}`} />
            </button>
            {expandedCategory === category.id && (
              <div className="border-t border-warm-100 divide-y divide-warm-100">
                {category.countries.map((country) => (
                  <button key={country.name} onClick={() => onSelect({ ...country, category: category.id })}
                    className={`w-full flex items-center justify-between px-4 py-3 text-left hover:bg-warm-50 transition-colors ${selected?.name === country.name ? 'bg-copper-50' : ''}`}>
                    <span className={`text-sm font-medium ${selected?.name === country.name ? 'text-copper-700' : 'text-warm-700'}`}>{country.name}</span>
                    <span className="text-xs text-warm-400 tabular-nums">{country.size}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
