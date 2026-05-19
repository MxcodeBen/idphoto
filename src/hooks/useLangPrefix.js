import { useParams } from 'react-router-dom';
import { useLang } from '../i18n/useTranslation';

export function useLangPrefix() {
  const { lang: urlLang } = useParams();
  const lang = useLang();
  return `/${urlLang || lang}`;
}
