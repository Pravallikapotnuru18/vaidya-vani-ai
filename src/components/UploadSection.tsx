import { useState, useRef, useCallback } from 'react';
import { Language, translations, getFontClass } from '@/lib/translations';
import { Upload, FileText, X, ImageIcon, AlertTriangle, Loader2 } from 'lucide-react';
import ResultsSection from './ResultsSection';

interface UploadSectionProps {
  language: Language;
}

const UploadSection = ({ language }: UploadSectionProps) => {
  const t = translations[language];
  const fontClass = getFontClass(language);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [showReupload, setShowReupload] = useState(false);

  const handleFile = useCallback((f: File) => {
    setFile(f);
    setShowResults(false);
    setShowReupload(false);
    if (f.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (e) => setPreview(e.target?.result as string);
      reader.readAsDataURL(f);
    } else {
      setPreview(null);
    }
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const f = e.dataTransfer.files[0];
    if (f) handleFile(f);
  }, [handleFile]);

  const handleAnalyze = () => {
    if (!file) return;
    setIsAnalyzing(true);
    // Simulate analysis with random reupload suggestion
    const shouldSuggestReupload = Math.random() < 0.15;
    setTimeout(() => {
      setIsAnalyzing(false);
      if (shouldSuggestReupload) {
        setShowReupload(true);
      } else {
        setShowResults(true);
      }
    }, 2500);
  };

  const clearFile = () => {
    setFile(null);
    setPreview(null);
    setShowResults(false);
    setShowReupload(false);
  };

  return (
    <>
      <section id="upload" className="py-16">
        <div className="container mx-auto max-w-2xl px-4">
          <h2 className={`mb-2 text-center text-2xl font-bold text-foreground md:text-3xl ${fontClass}`}>
            {t.uploadTitle}
          </h2>
          <p className={`mb-8 text-center text-muted-foreground ${fontClass}`}>
            {t.uploadDesc}
          </p>

          {!file ? (
            <div
              onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              className={`cursor-pointer rounded-2xl border-2 border-dashed p-12 text-center transition-all ${
                isDragging
                  ? 'border-primary bg-secondary shadow-elevated'
                  : 'border-border bg-card hover:border-primary hover:bg-secondary'
              }`}
            >
              <Upload className="mx-auto mb-4 h-12 w-12 text-primary" />
              <p className={`mb-2 text-lg font-semibold text-foreground ${fontClass}`}>{t.uploadButton}</p>
              <p className={`text-sm text-muted-foreground ${fontClass}`}>{t.supportedFormats}</p>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*,.pdf"
                className="hidden"
                onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
              />
            </div>
          ) : (
            <div className="rounded-2xl border border-border bg-card p-6 shadow-card">
              <div className="mb-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {preview ? (
                    <ImageIcon className="h-8 w-8 text-primary" />
                  ) : (
                    <FileText className="h-8 w-8 text-primary" />
                  )}
                  <div>
                    <p className="font-medium text-card-foreground">{file.name}</p>
                    <p className="text-xs text-muted-foreground">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                  </div>
                </div>
                <button onClick={clearFile} className="rounded-full p-1 hover:bg-secondary">
                  <X className="h-5 w-5 text-muted-foreground" />
                </button>
              </div>

              {preview && (
                <img src={preview} alt="Report preview" className="mb-4 max-h-64 w-full rounded-lg object-contain bg-muted" />
              )}

              {showReupload && (
                <div className="mb-4 flex items-start gap-3 rounded-lg border border-warning bg-warning/10 p-4">
                  <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-warning" />
                  <div>
                    <p className={`text-sm text-foreground ${fontClass}`}>{t.reuploadSuggestion}</p>
                    <button
                      onClick={clearFile}
                      className={`mt-2 text-sm font-semibold text-primary hover:underline ${fontClass}`}
                    >
                      {t.reuploadButton}
                    </button>
                  </div>
                </div>
              )}

              {!showResults && !showReupload && (
                <button
                  onClick={handleAnalyze}
                  disabled={isAnalyzing}
                  className={`w-full rounded-lg gradient-primary py-3 font-semibold text-primary-foreground shadow-soft transition-transform hover:scale-[1.02] disabled:opacity-70 disabled:hover:scale-100 ${fontClass}`}
                >
                  {isAnalyzing ? (
                    <span className="inline-flex items-center gap-2">
                      <Loader2 className="h-4 w-4 animate-spin" />
                      {t.analyzing}
                    </span>
                  ) : (
                    t.analyzeButton
                  )}
                </button>
              )}
            </div>
          )}
        </div>
      </section>

      {showResults && <ResultsSection language={language} />}
    </>
  );
};

export default UploadSection;
