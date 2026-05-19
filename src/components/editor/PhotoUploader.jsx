import { useState, useRef } from 'react';
import { Upload, AlertCircle, Check } from 'lucide-react';
import { useTranslation } from '../../i18n/useTranslation';

export default function PhotoUploader({ onUpload }) {
  const { t } = useTranslation();
  const [dragOver, setDragOver] = useState(false);
  const [error, setError] = useState(null);
  const [preview, setPreview] = useState(null);
  const inputRef = useRef(null);

  const validateFile = (file) => {
    if (!file.type.startsWith('image/')) {
      setError(t('editor.upload.errorType'));
      return false;
    }
    if (file.size > 20 * 1024 * 1024) {
      setError(t('editor.upload.errorSize'));
      return false;
    }
    setError(null);
    return true;
  };

  const handleFile = (file) => {
    if (!validateFile(file)) return;
    const url = URL.createObjectURL(file);
    setPreview(url);
    onUpload?.(file, url);
  };

  const tips = [
    t('editor.upload.tip1'), t('editor.upload.tip2'), t('editor.upload.tip3'),
    t('editor.upload.tip4'), t('editor.upload.tip5'),
  ];

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-serif text-warm-900">{t('editor.upload.title')}</h3>
        <p className="text-sm text-warm-500 mt-1">{t('editor.upload.description')}</p>
      </div>

      <div
        onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(e) => { e.preventDefault(); setDragOver(false); const file = e.dataTransfer.files[0]; if (file) handleFile(file); }}
        onClick={() => inputRef.current?.click()}
        className={`relative border-2 border-dashed rounded-2xl p-10 sm:p-12 text-center cursor-pointer transition-all duration-200 ${dragOver ? 'border-copper-400 bg-copper-50/50' : 'border-warm-300 hover:border-copper-300 hover:bg-warm-50'} ${preview ? 'p-4' : ''}`}
      >
        {preview ? (
          <div className="relative">
            <img src={preview} alt="Preview" className="max-h-72 mx-auto rounded-xl object-contain" />
            <button onClick={(e) => { e.stopPropagation(); setPreview(null); onUpload?.(null, null); }}
              className="mt-4 text-xs text-copper-600 hover:text-copper-800 underline">{t('editor.upload.remove')}</button>
          </div>
        ) : (
          <>
            <div className="w-14 h-14 rounded-2xl bg-copper-50 text-copper-600 flex items-center justify-center mx-auto mb-4"><Upload size={24} /></div>
            <p className="text-base font-semibold text-warm-800">{t('editor.upload.dropText')}</p>
            <p className="mt-2 text-sm text-warm-500">{t('editor.upload.dropHint')}</p>
          </>
        )}
        <input ref={inputRef} type="file" accept="image/jpeg,image/png,image/webp,image/heic" onChange={(e) => { const file = e.target.files[0]; if (file) handleFile(file); }} className="hidden" />
      </div>

      {error && (
        <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded-lg text-sm text-red-700">
          <AlertCircle size={16} className="flex-shrink-0" />{error}
        </div>
      )}

      {!preview && (
        <div className="bg-sage-50 border border-sage-200 rounded-xl p-5">
          <h4 className="text-xs font-semibold tracking-[0.1em] uppercase text-sage-700 mb-3">{t('editor.upload.tipsTitle')}</h4>
          <ul className="space-y-2">
            {tips.map((tip) => (
              <li key={tip} className="flex items-start gap-2.5 text-sm text-sage-800">
                <Check size={14} className="text-sage-600 flex-shrink-0 mt-0.5" />{tip}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
