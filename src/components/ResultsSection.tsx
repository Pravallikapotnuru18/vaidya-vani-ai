import { useState, useRef, useCallback } from 'react';
import { Language, translations, getFontClass, getVoiceLang } from '@/lib/translations';
import { Volume2, VolumeX, AlertTriangle, Apple, Ban, Salad } from 'lucide-react';

interface ResultsSectionProps {
  language: Language;
}

const sampleResults: Record<Language, {
  summary: string;
  isUrgent: boolean;
  intake: string[];
}> = {
  en: {
    summary: "Your blood report shows slightly elevated cholesterol (LDL: 145 mg/dL, normal < 100) and fasting blood sugar at 118 mg/dL (pre-diabetic range). Hemoglobin is 12.8 g/dL which is normal. Liver and kidney function tests are within normal limits. Vitamin D is low at 18 ng/mL (normal > 30). Overall, your health needs attention in cholesterol and sugar management.",
    isUrgent: false,
    intake: [
      "Increase fiber intake — oats, whole grains, leafy greens",
      "Eat more omega-3 rich foods — fish, walnuts, flaxseeds",
      "Take Vitamin D supplements (consult doctor for dosage)",
      "Include more fruits like berries, pomegranate, and citrus",
      "Drink plenty of water — at least 8 glasses daily",
      "Add turmeric and garlic to your daily diet",
    ],
  },
  te: {
    summary: "మీ రక్త నివేదిక కొంచెం పెరిగిన కొలెస్ట్రాల్ (LDL: 145 mg/dL, సాధారణం < 100) మరియు ఉపవాస రక్త చక్కెర 118 mg/dL (ప్రీ-డయాబెటిక్ పరిధి) చూపిస్తోంది. హీమోగ్లోబిన్ 12.8 g/dL సాధారణంగా ఉంది. కాలేయం మరియు మూత్రపిండ పనితీరు పరీక్షలు సాధారణ పరిధిలో ఉన్నాయి. విటమిన్ D 18 ng/mL వద్ద తక్కువగా ఉంది (సాధారణం > 30). మొత్తం మీద, మీ ఆరోగ్యానికి కొలెస్ట్రాల్ మరియు చక్కెర నిర్వహణలో శ్రద్ధ అవసరం.",
    isUrgent: false,
    intake: [
      "ఫైబర్ తీసుకోవడం పెంచండి — ఓట్స్, తృణధాన్యాలు, ఆకు కూరలు",
      "ఒమేగా-3 అధికంగా ఉన్న ఆహారం తీసుకోండి — చేపలు, అక్రోట్లు, అవిసె గింజలు",
      "విటమిన్ D సప్లిమెంట్లు తీసుకోండి (మోతాదు కోసం వైద్యుడిని సంప్రదించండి)",
      "బెర్రీలు, దానిమ్మ మరియు సిట్రస్ పండ్లు ఎక్కువగా తినండి",
      "పుష్కలంగా నీరు తాగండి — రోజుకు కనీసం 8 గ్లాసులు",
      "మీ రోజువారీ ఆహారంలో పసుపు మరియు వెల్లుల్లి చేర్చండి",
    ],
  },
  hi: {
    summary: "आपकी रक्त रिपोर्ट में कोलेस्ट्रॉल थोड़ा बढ़ा हुआ है (LDL: 145 mg/dL, सामान्य < 100) और उपवास रक्त शर्करा 118 mg/dL (प्री-डायबिटिक रेंज) है। हीमोग्लोबिन 12.8 g/dL सामान्य है। लिवर और किडनी फंक्शन टेस्ट सामान्य सीमा में हैं। विटामिन D 18 ng/mL पर कम है (सामान्य > 30)। कुल मिलाकर, आपके स्वास्थ्य को कोलेस्ट्रॉल और शर्करा प्रबंधन में ध्यान देने की जरूरत है।",
    isUrgent: false,
    intake: [
      "फाइबर का सेवन बढ़ाएं — ओट्स, साबुत अनाज, हरी पत्तेदार सब्जियां",
      "ओमेगा-3 से भरपूर खाद्य पदार्थ खाएं — मछली, अखरोट, अलसी के बीज",
      "विटामिन D सप्लीमेंट लें (खुराक के लिए डॉक्टर से परामर्श करें)",
      "बेरी, अनार और खट्टे फल अधिक खाएं",
      "खूब पानी पिएं — रोजाना कम से कम 8 गिलास",
      "अपने दैनिक आहार में हल्दी और लहसुन शामिल करें",
    ],
  },
};

const ResultsSection = ({ language }: ResultsSectionProps) => {
  const t = translations[language];
  const fontClass = getFontClass(language);
  const result = sampleResults[language];
  const [isSpeaking, setIsSpeaking] = useState(false);
  const speechRef = useRef<SpeechSynthesisUtterance | null>(null);

  const handleSpeak = useCallback(() => {
    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }

    const utterance = new SpeechSynthesisUtterance(result.summary);
    utterance.lang = getVoiceLang(language);
    utterance.rate = 0.9;
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    speechRef.current = utterance;
    window.speechSynthesis.speak(utterance);
    setIsSpeaking(true);
  }, [isSpeaking, result.summary, language]);

  return (
    <section className="animate-slide-up pb-16">
      <div className="container mx-auto max-w-2xl px-4">
        <h2 className={`mb-6 text-center text-2xl font-bold text-foreground ${fontClass}`}>
          {t.resultsTitle}
        </h2>

        {/* Summary Card */}
        <div className="mb-6 rounded-2xl border border-border bg-card p-6 shadow-card">
          <div className="mb-4 flex items-center justify-between">
            <h3 className={`text-lg font-bold text-card-foreground ${fontClass}`}>
              {t.resultsTitle}
            </h3>
            <button
              onClick={handleSpeak}
              className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-all ${
                isSpeaking
                  ? 'bg-destructive text-destructive-foreground'
                  : 'bg-secondary text-secondary-foreground hover:bg-primary hover:text-primary-foreground'
              } ${fontClass}`}
            >
              {isSpeaking ? (
                <>
                  <VolumeX className="h-4 w-4" />
                  {t.stopListening}
                </>
              ) : (
                <>
                  <Volume2 className="h-4 w-4" />
                  {t.listenButton}
                </>
              )}
            </button>
          </div>
          <p className={`leading-relaxed text-muted-foreground ${fontClass}`}>
            {result.summary}
          </p>
        </div>

        {/* Urgent Warning */}
        {result.isUrgent && (
          <div className="mb-6 flex items-start gap-3 rounded-2xl border-2 border-destructive bg-destructive/10 p-5">
            <AlertTriangle className="mt-0.5 h-6 w-6 shrink-0 text-destructive" />
            <p className={`text-lg font-bold text-destructive ${fontClass}`}>
              {t.consultDoctor}
            </p>
          </div>
        )}

        {/* Avoid Section */}
        <div className="mb-6 rounded-2xl border border-border bg-card p-6 shadow-card">
          <div className="mb-4 flex items-center gap-2">
            <Ban className="h-5 w-5 text-destructive" />
            <h3 className={`text-lg font-bold text-card-foreground ${fontClass}`}>
              {t.avoidTitle}
            </h3>
          </div>
          <ul className="space-y-3">
            {[t.avoidFastFood, t.avoidSmoking, t.avoidAlcohol].map((item, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-destructive/15 text-xs text-destructive">✕</span>
                <span className={`text-muted-foreground ${fontClass}`}>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Intake Section */}
        <div className="rounded-2xl border border-border bg-card p-6 shadow-card">
          <div className="mb-4 flex items-center gap-2">
            <Salad className="h-5 w-5 text-success" />
            <h3 className={`text-lg font-bold text-card-foreground ${fontClass}`}>
              {t.intakeTitle}
            </h3>
          </div>
          <ul className="space-y-3">
            {result.intake.map((item, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-success/15 text-xs text-success">✓</span>
                <span className={`text-muted-foreground ${fontClass}`}>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Disclaimer */}
        <p className={`mt-6 text-center text-xs text-muted-foreground ${fontClass}`}>
          {t.disclaimer}
        </p>
      </div>
    </section>
  );
};

export default ResultsSection;
