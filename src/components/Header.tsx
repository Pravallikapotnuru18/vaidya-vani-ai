import { Language, translations, getFontClass } from '@/lib/translations';
import { Stethoscope } from 'lucide-react';

interface HeaderProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
}

const Header = ({ language, onLanguageChange }: HeaderProps) => {
  const t = translations[language];
  const fontClass = getFontClass(language);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
      <div className="container mx-auto flex items-center justify-between px-4 py-3">
        <div className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg gradient-primary">
            <Stethoscope className="h-5 w-5 text-primary-foreground" />
          </div>
          <div>
            <h1 className={`text-xl font-bold text-foreground ${fontClass}`}>{t.brand}</h1>
            <p className={`text-xs text-muted-foreground ${fontClass}`}>{t.tagline}</p>
          </div>
        </div>

        <div className="flex items-center gap-1 rounded-lg bg-secondary p-1">
          {(['en', 'te', 'hi'] as Language[]).map((lang) => (
            <button
              key={lang}
              onClick={() => onLanguageChange(lang)}
              className={`rounded-md px-3 py-1.5 text-sm font-medium transition-all ${
                language === lang
                  ? 'bg-primary text-primary-foreground shadow-soft'
                  : 'text-secondary-foreground hover:bg-muted'
              } ${getFontClass(lang)}`}
            >
              {translations[lang][lang === 'en' ? 'english' : lang === 'te' ? 'telugu' : 'hindi']}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
};

export default Header;
