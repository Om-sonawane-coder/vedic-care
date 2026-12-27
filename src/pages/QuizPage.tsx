import { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, RotateCcw } from 'lucide-react';
import { PRODUCTS, QUIZ_QUESTIONS } from '../data/storeData';
import { SmallLeafIcon } from '../components/Icons';
import { ProductCard } from '../components/ProductCard';

export function QuizPage() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [completed, setCompleted] = useState(false);

  const currentQuestion = QUIZ_QUESTIONS[step];
  const selected = currentQuestion ? answers[currentQuestion.id] : undefined;
  const progress = completed
    ? 100
    : ((step + 1) / QUIZ_QUESTIONS.length) * 100;

  const recommended = useMemo(() => {
    const concern = answers.concern;
    const hairType = answers.hairType;
    const ritual = answers.ritual;

    const scored = PRODUCTS.map((p) => {
      let score = 0;
      if (concern && p.concerns.includes(concern as never)) score += 3;
      if (hairType && p.hairTypes.includes(hairType as never)) score += 2;
      if (ritual === 'Quick & Simple' && p.type === 'Cleanser') score += 2;
      if (ritual === 'Balanced Ritual' && (p.type === 'Oil' || p.type === 'Cleanser'))
        score += 2;
      if (ritual === 'Full Slow Ritual' && p.type === 'Mask') score += 2;
      if (ritual === 'On-the-Go Polish' && p.type === 'Serum') score += 2;
      return { product: p, score };
    });

    return scored
      .sort((a, b) => b.score - a.score)
      .slice(0, 3)
      .map((s) => s.product);
  }, [answers]);

  const handleSelect = (optionLabel: string) => {
    setAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: optionLabel,
    }));
  };

  const handleNext = () => {
    if (!selected) return;
    if (step < QUIZ_QUESTIONS.length - 1) {
      setStep((s) => s + 1);
    } else {
      setCompleted(true);
    }
  };

  const handleBack = () => {
    if (completed) {
      setCompleted(false);
    } else if (step > 0) {
      setStep((s) => s - 1);
    }
  };

  const handleRestart = () => {
    setAnswers({});
    setStep(0);
    setCompleted(false);
  };

  return (
    <div>
      {/* Hero Band */}
      <section className="bg-[#f8f5ee] border-b border-[#dfd8ca] py-16 text-center px-6">
        <span className="eyebrow">
          <SmallLeafIcon className="w-3.5 h-3.5 text-[#c6a66a]" />
          A Ritual Made for You
        </span>
        <h1 className="mt-3 font-serif text-4xl sm:text-5xl text-[#1f3d2b]">
          The Vedic Hair Quiz
        </h1>
        <p className="mt-3 text-sm sm:text-base text-[#5c635c] max-w-md mx-auto">
          Four small questions to find a routine that feels right.
        </p>
      </section>

      <section className="max-w-4xl mx-auto px-6 py-16">
        {!completed ? (
          <div className="bg-[#f8f5ee] border border-[#e3dccf] p-8 sm:p-12">
            {/* Progress */}
            <div className="flex items-center justify-between text-xs uppercase tracking-[0.14em] text-[#4e604b] mb-3">
              <span>
                Step {step + 1} of {QUIZ_QUESTIONS.length}
              </span>
              <span>{Math.round(progress)}%</span>
            </div>
            <div className="w-full h-1.5 bg-[#e5dfd2] overflow-hidden mb-10">
              <div
                className="h-full bg-[#1f3d2b] transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>

            {/* Question */}
            <h2 className="font-serif text-2xl sm:text-3xl text-[#1f3d2b] text-center">
              {currentQuestion.question}
            </h2>

            {/* 2x2 Radio Card Grid */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {currentQuestion.options.map((opt) => {
                const isActive = selected === opt.label;
                return (
                  <button
                    key={opt.label}
                    type="button"
                    role="radio"
                    aria-checked={isActive}
                    onClick={() => handleSelect(opt.label)}
                    className={`p-6 text-left border transition-colors ${
                      isActive
                        ? 'bg-[#1f3d2b] text-[#f8f5ee] border-[#1f3d2b]'
                        : 'bg-[#fcfaf6] text-[#1f3d2b] border-[#d6cfc0] hover:border-[#1f3d2b]'
                    }`}
                  >
                    <div className="font-serif text-xl">{opt.label}</div>
                    <p
                      className={`mt-1.5 text-sm ${
                        isActive ? 'text-[#d8dfd3]' : 'text-[#5c635c]'
                      }`}
                    >
                      {opt.description}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Navigation */}
            <div className="mt-10 flex items-center justify-between gap-4">
              <button
                type="button"
                onClick={handleBack}
                disabled={step === 0}
                className="inline-flex items-center gap-2 text-sm font-medium text-[#1f3d2b] disabled:text-[#a29e95] disabled:cursor-not-allowed"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back</span>
              </button>

              <button
                type="button"
                onClick={handleNext}
                disabled={!selected}
                className="btn-forest px-7 py-3"
              >
                <span>
                  {step === QUIZ_QUESTIONS.length - 1
                    ? 'View My Ritual'
                    : 'Next'}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        ) : (
          <div>
            <div className="text-center max-w-xl mx-auto mb-12">
              <span className="eyebrow">
                <SmallLeafIcon className="w-3.5 h-3.5 text-[#c6a66a]" />
                Your Personalized Ritual
              </span>
              <h2 className="mt-3 font-serif text-3xl sm:text-4xl text-[#1f3d2b]">
                Thoughtfully paired for your hair
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#5c635c]">
                Based on your {answers.hairType?.toLowerCase()} hair, focus on{' '}
                {answers.concern?.toLowerCase()}, and preference for a{' '}
                {answers.ritual?.toLowerCase()} routine.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-7">
              {recommended.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>

            <div className="mt-12 text-center">
              <button
                type="button"
                onClick={handleRestart}
                className="inline-flex items-center gap-2 text-sm font-medium text-[#1f3d2b] underline underline-offset-4 hover:text-[#4e604b]"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Retake the quiz</span>
              </button>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
