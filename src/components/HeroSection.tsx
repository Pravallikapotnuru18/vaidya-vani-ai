import { Language, translations, getFontClass } from '@/lib/translations';
import heroImage from '@/assets/hero-illustration.png';
import { ArrowDown } from 'lucide-react';

interface HeroSectionProps {
  language: Language;
}

const HeroSection = ({ language }: HeroSectionProps) => {
  const t = translations[language];
  const fontClass = getFontClass(language);

  return (
    <section className="gradient-hero relative overflow-hidden">
      <div className="container mx-auto px-4 py-16 md:py-24">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <div className="animate-slide-up">
            <h2 className={`mb-4 text-3xl font-extrabold leading-tight text-foreground md:text-5xl ${fontClass}`}>
              {t.heroTitle}
            </h2>
            <p className={`mb-8 text-lg text-muted-foreground ${fontClass}`}>
              {t.heroSubtitle}
            </p>
            <a
              href="#upload"
              className="inline-flex items-center gap-2 rounded-lg gradient-primary px-6 py-3 font-semibold text-primary-foreground shadow-elevated transition-transform hover:scale-105"
            >
              {t.uploadTitle}
              <ArrowDown className="h-4 w-4 animate-float" />
            </a>
          </div>
          <div className="animate-fade-in">
            <img
              src={heroImage}
              alt="AI Medical Report Analysis"
              className="w-full rounded-2xl shadow-card"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
