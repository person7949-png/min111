import { useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  Award,
  BookOpen,
  CheckCircle2,
  RotateCcw,
  XCircle
} from 'lucide-react';
import { BearIllustration } from '../components/BearIllustration';
import { QUIZ_QUESTIONS } from '../data/quizData';
import {
  QuizAnswersMap,
  gradeQuiz,
  validateQuizAnswers
} from '../utils/recommendationEngine';

interface Page3QuizProps {
  quizAnswers: QuizAnswersMap;
  submitted: boolean;
  onSelectAnswer: (questionId: number, optionIndex: number) => void;
  onSubmitQuiz: () => void;
  onRetakeQuiz: () => void;
  onBackToKnowledge: () => void;
}

const OPTION_LETTERS = ['ก', 'ข', 'ค', 'ง'];

export function Page3Quiz({
  quizAnswers,
  submitted,
  onSelectAnswer,
  onSubmitQuiz,
  onRetakeQuiz,
  onBackToKnowledge
}: Page3QuizProps) {
  const [showIncompleteAlert, setShowIncompleteAlert] = useState(false);

  const validation = validateQuizAnswers(quizAnswers, QUIZ_QUESTIONS);
  const gradeResult = submitted ? gradeQuiz(quizAnswers, QUIZ_QUESTIONS) : null;
  const progressPercent = Math.round(
    (validation.answeredCount / validation.totalCount) * 100
  );

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const check = validateQuizAnswers(quizAnswers, QUIZ_QUESTIONS);
    if (!check.valid) {
      setShowIncompleteAlert(true);
      const firstMissing = check.unansweredIds[0];
      const target = document.getElementById(`quiz-question-${firstMissing}`);
      target?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }
    setShowIncompleteAlert(false);
    onSubmitQuiz();
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleRetake = () => {
    setShowIncompleteAlert(false);
    onRetakeQuiz();
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  return (
    <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Header / Score Card */}
      <section className="bg-white border border-[#E4D5C7] rounded-3xl p-6 sm:p-8 lg:p-10 mb-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-4 flex justify-center">
            <BearIllustration
              variant="quiz"
              className="w-56 h-56 sm:w-64 sm:h-64"
            />
          </div>

          <div className="lg:col-span-8">
            <p className="text-sm font-medium text-[#7C4A24] mb-2">
              หน้าที่ 3 จาก 3 · แบบทดสอบวัดความรู้ AI (อ้างอิงจากหน้าที่ 2)
            </p>

            {gradeResult ? (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-3">
                  <span
                    className={`inline-flex items-center gap-2 text-sm font-bold px-3.5 py-1.5 rounded-xl border ${
                      gradeResult.passed
                        ? 'bg-[#ECFDF5] text-[#15803D] border-[#A7F3D0]'
                        : 'bg-[#FFFBEB] text-[#B45309] border-[#FDE68A]'
                    }`}
                  >
                    <Award className="w-4 h-4" aria-hidden="true" />
                    {gradeResult.passed ? 'ผ่านเกณฑ์ (10 ข้อขึ้นไป)' : 'แนะนำให้ทบทวนเพิ่มเติม'}
                  </span>
                  <span className="text-sm text-[#6B4F3B] tabular-nums">
                    คะแนนรวม {gradeResult.score} / {gradeResult.total} ข้อ ({gradeResult.percentage}%)
                  </span>
                </div>

                <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#2D1B0E]">
                  {gradeResult.tierTitle}
                </h1>
                <p className="text-base sm:text-lg text-[#4E3524] leading-relaxed">
                  {gradeResult.tierMessage}
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={handleRetake}
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm sm:text-base font-bold text-white bg-[#7C4A24] hover:bg-[#5C3A21] rounded-xl cursor-pointer transition-colors"
                  >
                    <RotateCcw className="w-4 h-4" aria-hidden="true" />
                    <span>ทำข้อสอบใหม่อีกครั้ง</span>
                  </button>
                  <button
                    type="button"
                    onClick={onBackToKnowledge}
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm sm:text-base font-semibold text-[#3E2411] bg-[#F4EAE0] hover:bg-[#EBDAC8] rounded-xl cursor-pointer transition-colors"
                  >
                    <BookOpen className="w-4 h-4" aria-hidden="true" />
                    <span>กลับไปทบทวนความรู้หน้าที่ 2</span>
                  </button>
                </div>
              </div>
            ) : (
              <div>
                <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#2D1B0E] mb-3">
                  ข้อสอบความรู้พื้นฐาน AI จำนวน 15 ข้อ
                </h1>
                <p className="text-base sm:text-lg text-[#4E3524] leading-relaxed mb-5">
                  คำถามทั้งหมดอ้างอิงจากเนื้อหาในหน้าที่ 2 (ความหมาย AI, ข้อดี-ข้อเสีย, AI ยอดนิยม และวิธีเขียน Prompt) มีคำตอบถูก-ผิดชัดเจน เกณฑ์ผ่านคือ 10 ข้อขึ้นไปครับ
                </p>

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
            )}
          </div>
        </div>
      </section>

      {!submitted && showIncompleteAlert && !validation.valid && (
        <div
          role="alert"
          className="mb-8 bg-[#FEF2F2] border border-[#FECACA] rounded-2xl p-5 flex items-start gap-3 text-[#991B1B]"
        >
          <AlertCircle className="w-6 h-6 shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <p className="font-display font-bold text-base mb-1">
              กรุณาทำข้อสอบให้ครบทั้ง 15 ข้อก่อนตรวจคะแนนครับ
            </p>
            <p className="text-sm">
              ยังเหลืออีก {validation.unansweredIds.length} ข้อที่ยังไม่ได้เลือกคำตอบ (ข้อที่{' '}
              {validation.unansweredIds.join(', ')})
            </p>
          </div>
        </div>
      )}

      {submitted && gradeResult ? (
        <div className="space-y-6">
          <h2 className="font-display text-2xl font-bold text-[#2D1B0E]">
            เฉลยและคำอธิบายรายข้อ (ทั้ง 15 ข้อ)
          </h2>

          {gradeResult.items.map(({ question, selectedIndex, isCorrect }) => (
            <article
              key={question.id}
              className={`bg-white rounded-3xl p-6 sm:p-7 border ${
                isCorrect ? 'border-[#86EFAC]' : 'border-[#FCA5A5]'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <span className="text-sm font-semibold text-[#6B4F3B] tabular-nums">
                  ข้อที่ {question.id} / 15 · อ้างอิง: {question.referenceSection}
                </span>
                {isCorrect ? (
                  <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#15803D]">
                    <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                    ถูกต้อง (+1 คะแนน)
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#B91C1C]">
                    <XCircle className="w-5 h-5" aria-hidden="true" />
                    ยังไม่ถูก (0 คะแนน)
                  </span>
                )}
              </div>

              <h3 className="font-display text-lg sm:text-xl font-bold text-[#2D1B0E] mb-4">
                {question.id}. {question.question}
              </h3>

              <div className="space-y-2.5 mb-4">
                {question.options.map((optionText, optIdx) => {
                  const isCorrectOption = optIdx === question.correctIndex;
                  const isUserPick = optIdx === selectedIndex;

                  let styleClass = 'bg-[#FFFDF9] border-[#E4D5C7] text-[#4E3524]';
                  if (isCorrectOption) {
                    styleClass = 'bg-[#ECFDF5] border-[#22C55E] text-[#14532D] font-semibold';
                  } else if (isUserPick && !isCorrectOption) {
                    styleClass = 'bg-[#FEF2F2] border-[#EF4444] text-[#7F1D1D] font-medium';
                  }

                  return (
                    <div
                      key={optionText}
                      className={`p-3.5 rounded-xl border flex items-center justify-between gap-3 text-sm sm:text-base ${styleClass}`}
                    >
                      <span>
                        <strong>{OPTION_LETTERS[optIdx]}.</strong> {optionText}
                      </span>
                      {isCorrectOption && (
                        <span className="text-xs font-bold text-[#15803D] whitespace-nowrap shrink-0">
                          คำตอบที่ถูก
                        </span>
                      )}
                      {isUserPick && !isCorrectOption && (
                        <span className="text-xs font-bold text-[#B91C1C] whitespace-nowrap shrink-0">
                          คำตอบที่คุณเลือก
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="bg-[#FDF8F2] border border-[#E4D5C7] rounded-2xl p-4 text-sm sm:text-base text-[#3E2411]">
                <strong>คำอธิบาย:</strong> {question.explanation}
              </div>
            </article>
          ))}
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-6">
          {QUIZ_QUESTIONS.map((question) => {
            const selectedOption = quizAnswers[question.id];
            const isMissing =
              showIncompleteAlert && validation.unansweredIds.includes(question.id);

            return (
              <fieldset
                key={question.id}
                id={`quiz-question-${question.id}`}
                className={`bg-white rounded-3xl p-6 sm:p-7 border transition-colors ${
                  isMissing
                    ? 'border-[#DC2626] ring-2 ring-[#FEE2E2]'
                    : selectedOption !== undefined
                    ? 'border-[#B8987A]'
                    : 'border-[#E4D5C7]'
                }`}
              >
                <legend className="sr-only">
                  ข้อที่ {question.id}: {question.question}
                </legend>

                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <span className="text-xs sm:text-sm font-semibold text-[#7C4A24] tabular-nums">
                    ข้อที่ {question.id} จาก 15 · อ้างอิง: {question.referenceSection}
                  </span>
                  {selectedOption !== undefined ? (
                    <span className="text-xs font-semibold text-[#15803D]">
                      เลือกคำตอบแล้ว
                    </span>
                  ) : isMissing ? (
                    <span className="text-xs font-semibold text-[#B91C1C]">
                      ยังไม่ได้เลือกคำตอบ
                    </span>
                  ) : null}
                </div>

                <h2 className="font-display text-lg sm:text-xl font-bold text-[#2D1B0E] mb-4">
                  {question.id}. {question.question}
                </h2>

                <div className="grid grid-cols-1 gap-2.5">
                  {question.options.map((optionText, optIdx) => {
                    const isChecked = selectedOption === optIdx;
                    const inputId = `quiz-${question.id}-opt-${optIdx}`;

                    return (
                      <label
                        key={optionText}
                        htmlFor={inputId}
                        className={`flex items-start gap-3.5 p-4 rounded-2xl border cursor-pointer transition-colors min-h-[52px] ${
                          isChecked
                            ? 'bg-[#FDF4E7] border-[#7C4A24] ring-1 ring-[#7C4A24]'
                            : 'bg-[#FFFDF9] border-[#E4D5C7] hover:bg-[#FAF1E6] hover:border-[#CBB39B]'
                        }`}
                      >
                        <input
                          id={inputId}
                          type="radio"
                          name={`quiz-question-${question.id}`}
                          value={optIdx}
                          checked={isChecked}
                          onChange={() => onSelectAnswer(question.id, optIdx)}
                          className="mt-1 w-5 h-5 accent-[#7C4A24] shrink-0 cursor-pointer"
                        />
                        <span className="text-base text-[#2D1B0E] font-medium">
                          <strong className="text-[#7C4A24] mr-1.5">
                            {OPTION_LETTERS[optIdx]}.
                          </strong>
                          {optionText}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </fieldset>
            );
          })}

          <div className="bg-[#F4EAE0] border border-[#E4D5C7] rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={onBackToKnowledge}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#5C3A21] hover:underline cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                <span>กลับไปทบทวนหน้าที่ 2</span>
              </button>
              <span className="text-[#B8987A]" aria-hidden="true">·</span>
              <span className="text-sm font-medium text-[#3E2411] tabular-nums">
                ตอบแล้ว {validation.answeredCount}/15 ข้อ
              </span>
            </div>

            <button
              type="submit"
              className="w-full sm:w-auto px-8 py-4 text-base font-bold text-white bg-[#7C4A24] hover:bg-[#5C3A21] rounded-2xl transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              ส่งคำตอบและตรวจคะแนน (15 ข้อ)
            </button>
          </div>
        </form>
      )}
    </main>
  );
}
