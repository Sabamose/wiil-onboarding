import { useContext } from 'react';
import { LanguageContext } from '../context/LanguageContext';
import en from './en';
import fr from './fr';

const translations = { en, fr };

export function useTranslation() {
  const { language } = useContext(LanguageContext);
  const t = (key) => translations[language]?.[key] || translations.en[key] || key;
  return { t, language };
}
