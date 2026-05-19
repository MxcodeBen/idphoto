import { ArrowLeft } from 'lucide-react';
import Button from '../components/ui/Button';
import { useTranslation } from '../i18n/useTranslation';
import { useLangPrefix } from '../hooks/useLangPrefix';

export default function NotFoundPage() {
  const { t } = useTranslation();
  const prefix = useLangPrefix();

  return (
    <div className="min-h-[80vh] flex items-center justify-center">
      <div className="text-center px-5">
        <span className="text-8xl sm:text-9xl font-serif text-warm-200 leading-none select-none">404</span>
        <h1 className="mt-6 text-2xl sm:text-3xl font-serif text-warm-900">{t('notFound.title')}</h1>
        <p className="mt-3 text-warm-600 max-w-sm mx-auto">{t('notFound.description')}</p>
        <div className="mt-8">
          <Button to={prefix} variant="copper" size="lg" className="group">
            <ArrowLeft size={18} className="mr-2 transition-transform duration-200 group-hover:-translate-x-0.5" />
            {t('notFound.cta')}
          </Button>
        </div>
      </div>
    </div>
  );
}
