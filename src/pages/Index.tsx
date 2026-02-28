import { useState } from 'react';
import { Language, translations, getFontClass } from '@/lib/translations';
import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import FeaturesSection from '@/components/FeaturesSection';
import HowItWorks from '@/components/HowItWorks';
import UploadSection from '@/components/UploadSection';

const Index = () => {
  const [language, setLanguage] = useState<Language>('en');
  const t = translations[language];
  const fontClass = getFontClass(language);

  return (
    <div className={`min-h-screen bg-background ${fontClass}`}>
      <Header language={language} onLanguageChange={setLanguage} />
      <HeroSection language={language} />
      <FeaturesSection language={language} />
      <HowItWorks language={language} />
      <UploadSection language={language} />
      <footer className="border-t border-border bg-card py-8">
        <p className={`text-center text-sm text-muted-foreground ${fontClass}`}>
          {t.footer}
        </p>
      </footer>
    </div>
  );
};

export default Index;
