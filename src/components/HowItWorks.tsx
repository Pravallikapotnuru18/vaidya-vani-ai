import { Language, translations, getFontClass } from '@/lib/translations';
import { Upload, Languages, FileCheck } from 'lucide-react';

interface HowItWorksProps {
  language: Language;
}

const HowItWorks = ({ language }: HowItWorksProps) => {
  const t = translations[language];
  const fontClass = getFontClass(language);

  const steps = [
    { icon: Upload, num: '1', title: t.step1, desc: t.step1Desc },
    { icon: Languages, num: '2', title: t.step2, desc: t.step2Desc },
    { icon: FileCheck, num: '3', title: t.step3, desc: t.step3Desc },
  ];

  return (
    <section className="bg-secondary/50 py-16">
      <div className="container mx-auto px-4">
        <h2 className={`mb-10 text-center text-2xl font-bold text-foreground md:text-3xl ${fontClass}`}>
          {t.howItWorks}
        </h2>
        <div className="grid gap-8 md:grid-cols-3">
          {steps.map((s, i) => (
            <div key={i} className="relative text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full gradient-primary text-2xl font-bold text-primary-foreground shadow-elevated">
                {s.num}
              </div>
              <h3 className={`mb-2 text-lg font-bold text-foreground ${fontClass}`}>{s.title}</h3>
              <p className={`text-sm text-muted-foreground ${fontClass}`}>{s.desc}</p>
              {i < steps.length - 1 && (
                <div className="absolute right-0 top-8 hidden h-0.5 w-[calc(100%-4rem)] translate-x-1/2 bg-border md:block" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
