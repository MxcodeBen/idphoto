import { Check, Download, RefreshCw } from 'lucide-react';
import Button from '../ui/Button';
import { useTranslation } from '../../i18n/useTranslation';
import { useLangPrefix } from '../../hooks/useLangPrefix';

export default function PhotoPreview({ preview, documentType, onRetry }) {
  const { t } = useTranslation();
  const prefix = useLangPrefix();

  if (!preview) return null;

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-serif text-warm-900">{t('editor.preview.title')}</h3>
        <p className="text-sm text-warm-500 mt-1">{documentType?.name || 'US Passport'} &middot; {documentType?.size || '2×2 in (51×51 mm)'}</p>
      </div>

      <div className="bg-warm-50 rounded-2xl border border-warm-200 p-4 sm:p-6">
        <div className="relative max-w-xs mx-auto">
          <img src={preview} alt="Passport photo preview" className="w-full rounded-xl shadow-card" />
          <div className="absolute top-3 right-3 bg-sage-600 text-white text-xs font-semibold px-3 py-1.5 rounded-full flex items-center gap-1.5 shadow-subtle">
            <Check size={12} />{t('editor.preview.compliant')}
          </div>
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <span className="text-white/30 text-2xl font-serif rotate-[-25deg] select-none">PREVIEW</span>
          </div>
        </div>
      </div>

      <div className="bg-white border border-warm-200 rounded-xl p-5">
        <h4 className="text-xs font-semibold tracking-[0.1em] uppercase text-warm-500 mb-4">{t('editor.preview.complianceTitle')}</h4>
        <div className="grid grid-cols-2 gap-3">
          {[
            t('compliance.faceCentered'), t('compliance.background'), t('compliance.lighting'),
            t('compliance.headSize'), t('compliance.eyeLevel'), t('compliance.expression'),
          ].map((item) => (
            <div key={item} className="flex items-center gap-2 text-sm">
              <Check size={14} className="text-sage-600 flex-shrink-0" />
              <span className="text-warm-700">{item}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <Button to={`${prefix}/pricing`} variant="copper" size="lg" className="flex-1 group">
          <Download size={18} className="mr-2" />{t('editor.preview.download')}
        </Button>
        <Button variant="outline" size="lg" onClick={onRetry} className="flex-1">
          <RefreshCw size={18} className="mr-2" />{t('editor.preview.retry')}
        </Button>
      </div>
    </div>
  );
}
