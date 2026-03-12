import { useContext } from 'react';
import { LanguageContext } from '../../context/LanguageContext';

export default function LanguageToggle() {
  const { language, setLanguage } = useContext(LanguageContext);

  return (
    <div className="lang-toggle">
      <button
        className={`lang-btn${language === 'en' ? ' active' : ''}`}
        onClick={() => setLanguage('en')}
      >
        EN
      </button>
      <button
        className={`lang-btn${language === 'fr' ? ' active' : ''}`}
        onClick={() => setLanguage('fr')}
      >
        FR
      </button>
    </div>
  );
}
