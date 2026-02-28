import { Language, translations, getFontClass } from '@/lib/translations';
import { Brain, Languages, HeartPulse, Volume2 } from 'lucide-react';

interface FeaturesSectionProps {
  language: Language;
}

const FeaturesSection = ({ language }: FeaturesSectionProps) => {
  const t = translations[language];
  const fontClass = getFontClass(language);

  const features = [
    { icon: Brain, title: t.feature1Title, desc: t.feature1Desc },
    { icon: Languages, title: t.feature2Title, desc: t.feature2Desc },
    { icon: HeartPulse, title: t.feature3Title, desc: t.feature3Desc },
    { icon: Volume2, title: t.feature4Title, desc: t.feature4Desc },
  ];

  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f, i) => (
            <div
              key={i}
              className="group rounded-xl border border-border bg-card p-6 shadow-soft transition-all hover:shadow-elevated hover:-translate-y-1"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-secondary">
                <f.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className={`mb-2 text-lg font-bold text-card-foreground ${fontClass}`}>{f.title}</h3>
              <p className={`text-sm text-muted-foreground ${fontClass}`}>{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
