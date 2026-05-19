import { useContext } from 'react';
import { LanguageContext } from './LanguageContext';

export function useTranslation() {
  return useContext(LanguageContext);
}

export function useT() {
  const { t } = useContext(LanguageContext);
  return t;
}

export function useLang() {
  const { lang } = useContext(LanguageContext);
  return lang;
}
