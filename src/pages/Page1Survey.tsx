import { useState } from 'react';
import { AlertCircle, ArrowRight, Check } from 'lucide-react';
import { BearIllustration } from '../components/BearIllustration';
import { SURVEY_QUESTIONS, SurveyAnswers } from '../data/aiKnowledgeData';
import { validateSurveyAnswers } from '../utils/recommendationEngine';

interface Page1SurveyProps {
  answers: SurveyAnswers;
  onSelectAnswer: <K extends keyof SurveyAnswers>(
    questionId: K,
    value: NonNullable<SurveyAnswers[K]>
  ) => void;
  onSubmitSurvey: () => void;
}

export function Page1Survey({
  answers,
  onSelectAnswer,
  onSubmitSurvey
}: Page1SurveyProps) {
  const [showValidationError, setShowValidationError] = useState(false);

  const validation = validateSurveyAnswers(answers);
  const progressPercent = Math.round(
    (validation.answeredCount / validation.totalCount) * 100
  );

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const check = validateSurveyAnswers(answers);
    if (!check.valid) {
      setShowValidationError(true);
      const firstMissing = check.missingIds[0];
      const target = document.getElementById(`survey-question-${firstMissing}`);
      target?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }
    setShowValidationError(false);
    onSubmitSurvey();
  };

  return (
    <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Hero section */}
      <section className="bg-white border border-[#E4D5C7] rounded-3xl p-6 sm:p-8 lg:p-10 mb-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="text-sm font-medium text-[#7C4A24] mb-2">
              หน้าที่ 1 จาก 3 · แบบสอบถามความสนใจด้านปัญญาประดิษฐ์ (AI)
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#2D1B0E] leading-tight mb-4">
              บอกน้องหมีโกโก้ว่าคุณอยากใช้ AI ทำอะไร?
            </h1>
            <p className="text-base sm:text-lg text-[#4E3524] leading-relaxed mb-6">
              ตอบคำถามสั้นๆ <strong>7 ข้อ</strong> (ไม่มีถูกหรือผิด) เพื่อให้ระบบใช้
              JavaScript ค้นหาข้อมูลความรู้ วิธีใช้งาน และแนะนำ AI ยอดนิยมที่ตรงกับความสนใจและอุปกรณ์ของคุณมากที่สุดในหน้าที่ 2
            </p>

            {/* Progress bar */}
            <div className="bg-[#FDF8F2] border border-[#E4D5C7] rounded-2xl p-4">
              <div className="flex items-center justify-between gap-2 text-xs sm:text-sm font-semibold text-[#3E2411] mb-2">
                <span className="whitespace-nowrap">ความคืบหน้า</span>
                <span className="tabular-nums whitespace-nowrap">
                  ตอบแล้ว {validation.answeredCount} / {validation.totalCount} ข้อ ({progressPercent}%)
                </span>
              </div>
              <div className="w-full h-3 bg-[#E9DACB] rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#7C4A24] transition-all duration-200 rounded-full"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 flex">
            <BearIllustration
              variant="welcome"
              className="w-full h-64 sm:h-72 lg:h-full"
            />
          </div>
        </div>
      </section>

      {/* Validation error alert */}
      {showValidationError && !validation.valid && (
        <div
          role="alert"
          className="mb-8 bg-[#FEF2F2] border border-[#FECACA] rounded-2xl p-5 flex items-start gap-3 text-[#991B1B]"
        >
          <AlertCircle className="w-6 h-6 shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <p className="font-display font-semibold text-base mb-1">
              กรุณาตอบแบบสอบถามให้ครบทั้ง 7 ข้อก่อนส่งครับ
            </p>
            <p className="text-sm">
              ยังขาดอีก {validation.missingIds.length} ข้อ (ข้อที่{' '}
              {validation.missingIds
                .map((id) => SURVEY_QUESTIONS.find((q) => q.id === id)?.number)
                .join(', ')}
              ) เพื่อให้น้องหมีคัดเลือกข้อมูลได้แม่นยำที่สุด
            </p>
          </div>
        </div>
      )}

      {/* 7 Survey Questions Form */}
      <form onSubmit={handleSubmit} noValidate className="space-y-6">
        {SURVEY_QUESTIONS.map((question) => {
          const selectedValue = answers[question.id];
          const isMissing =
            showValidationError && validation.missingIds.includes(question.id);

          return (
            <fieldset
              key={question.id}
              id={`survey-question-${question.id}`}
              className={`bg-white rounded-3xl p-6 sm:p-8 border transition-colors ${
                isMissing
                  ? 'border-[#DC2626] ring-2 ring-[#FEE2E2]'
                  : selectedValue
                  ? 'border-[#B8987A]'
                  : 'border-[#E4D5C7]'
              }`}
            >
              <legend className="sr-only">
                ข้อที่ {question.number}: {question.title}
              </legend>

              <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
                <span className="text-sm font-semibold text-[#7C4A24] tabular-nums">
                  ข้อที่ {question.number} จาก {SURVEY_QUESTIONS.length}
                </span>
                {selectedValue ? (
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#15803D]">
                    <Check className="w-4 h-4" aria-hidden="true" />
                    เลือกคำตอบแล้ว
                  </span>
                ) : isMissing ? (
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#B91C1C]">
                    <AlertCircle className="w-4 h-4" aria-hidden="true" />
                    กรุณาเลือก 1 ข้อ
                  </span>
                ) : (
                  <span className="text-xs text-[#6B4F3B]">ไม่มีถูกผิด</span>
                )}
              </div>

              <h2 className="font-display text-xl sm:text-2xl font-bold text-[#2D1B0E] mb-1.5">
                {question.number}. {question.title}
              </h2>
              <p className="text-sm sm:text-base text-[#6B4F3B] mb-5">
                {question.subtitle}
              </p>

              <div className="grid grid-cols-1 gap-3">
                {question.options.map((option) => {
                  const isChecked = selectedValue === option.value;
                  const inputId = `q-${question.id}-${option.value}`;

                  return (
                    <label
                      key={option.value}
                      htmlFor={inputId}
                      className={`flex items-start gap-4 p-4 sm:p-5 rounded-2xl border cursor-pointer transition-colors min-h-[56px] ${
                        isChecked
                          ? 'bg-[#FDF4E7] border-[#7C4A24] ring-1 ring-[#7C4A24]'
                          : 'bg-[#FFFDF9] border-[#E4D5C7] hover:bg-[#FAF1E6] hover:border-[#CBB39B]'
                      }`}
                    >
                      <input
                        id={inputId}
                        type="radio"
                        name={`question-${question.id}`}
                        value={option.value}
                        checked={isChecked}
                        onChange={() => {
                          onSelectAnswer(
                            question.id,
                            option.value as NonNullable<SurveyAnswers[typeof question.id]>
                          );
                        }}
                        className="mt-1 w-5 h-5 accent-[#7C4A24] shrink-0 cursor-pointer"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="text-base sm:text-lg font-semibold text-[#2D1B0E]">
                          {option.label}
                        </div>
                        <div className="text-sm text-[#5E4331] mt-0.5">
                          {option.description}
                        </div>
                      </div>
                    </label>
                  );
                })}
              </div>
            </fieldset>
          );
        })}

        {/* Submit Section */}
        <div className="bg-[#F4EAE0] border border-[#E4D5C7] rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <p className="font-display text-lg font-bold text-[#2D1B0E]">
              {validation.valid
                ? 'ตอบครบทั้ง 7 ข้อเรียบร้อยแล้ว!'
                : `ตอบไปแล้ว ${validation.answeredCount} จาก 7 ข้อ`}
            </p>
            <p className="text-sm text-[#5E4331]">
              กดปุ่มส่งเพื่อเข้าสู่หน้าที่ 2 ให้ JavaScript จัดเตรียมข้อมูลและ AI ที่เหมาะกับคุณ
            </p>
          </div>

          <button
            type="submit"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 text-base font-bold text-white bg-[#7C4A24] hover:bg-[#5C3A21] rounded-2xl transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7C4A24]"
          >
            <span>ส่งแบบสอบถามและดูความรู้ AI</span>
            <ArrowRight className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>
      </form>
    </main>
  );
}
