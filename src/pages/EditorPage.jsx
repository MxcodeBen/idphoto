import { useState } from 'react';
import DocumentSelector from '../components/editor/DocumentSelector';
import PhotoUploader from '../components/editor/PhotoUploader';
import PhotoPreview from '../components/editor/PhotoPreview';
import { useTranslation } from '../i18n/useTranslation';

export default function EditorPage() {
  const { t } = useTranslation();
  const [step, setStep] = useState(1);
  const [selectedDoc, setSelectedDoc] = useState(null);
  const [photoUrl, setPhotoUrl] = useState(null);

  const handleDocSelect = (doc) => {
    setSelectedDoc(doc);
    if (photoUrl) setStep(3);
  };

  const handleUpload = (file, url) => {
    setPhotoUrl(url);
    if (url && selectedDoc) setStep(3);
    else if (url) setStep(2);
  };

  const canProceed = selectedDoc && photoUrl;
  const steps = [
    { num: 1, label: t('editor.steps.step1') },
    { num: 2, label: t('editor.steps.step2') },
    { num: 3, label: t('editor.steps.step3') },
  ];

  return (
    <div className="min-h-screen bg-warm-50">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        <div className="text-center mb-12">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-warm-900 leading-tight">{t('editor.title')}</h1>
          <p className="mt-3 text-warm-600">{t('editor.description')}</p>
        </div>

        <div className="flex items-center justify-center gap-2 mb-12">
          {steps.map((s, i) => (
            <div key={s.num} className="flex items-center gap-2">
              <button
                onClick={() => { if (s.num === 1) setStep(1); if (s.num === 2 && photoUrl) setStep(2); if (s.num === 3 && canProceed) setStep(3); }}
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${step === s.num ? 'bg-warm-900 text-white' : step > s.num ? 'bg-sage-100 text-sage-700 cursor-pointer' : 'bg-warm-100 text-warm-400'}`}
              >
                <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${step === s.num ? 'bg-white/20' : step > s.num ? 'bg-sage-200' : 'bg-warm-200'}`}>
                  {step > s.num ? '✓' : s.num}
                </span>
                <span className="hidden sm:inline">{s.label}</span>
              </button>
              {i < 2 && <div className={`w-8 h-px ${step > i + 1 ? 'bg-sage-300' : 'bg-warm-200'}`} />}
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-14">
          <div className="space-y-10">
            <DocumentSelector selected={selectedDoc} onSelect={handleDocSelect} />
            <PhotoUploader onUpload={handleUpload} />
          </div>
          <div>
            <PhotoPreview preview={photoUrl} documentType={selectedDoc} onRetry={() => setStep(2)} />
          </div>
        </div>
      </div>
    </div>
  );
}
