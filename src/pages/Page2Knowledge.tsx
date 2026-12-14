import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  ExternalLink,
  Laptop,
  RotateCcw,
  Search,
  ShieldCheck,
  Smartphone
} from 'lucide-react';
import { BearIllustration } from '../components/BearIllustration';
import {
  AI_BASICS_CONTENT,
  AI_GLOSSARY,
  AI_SAFETY_CHECKLIST,
  AI_TIMELINE,
  DeviceType,
  INTEREST_LABELS,
  InterestArea,
  PROMPT_FORMULA,
  SurveyAnswers
} from '../data/aiKnowledgeData';
import {
  buildDynamicLearningPlan,
  validateSurveyAnswers
} from '../utils/recommendationEngine';

interface Page2KnowledgeProps {
  surveyAnswers: SurveyAnswers;
  onGoToSurvey: () => void;
  onGoToQuiz: () => void;
}

export function Page2Knowledge({
  surveyAnswers,
  onGoToSurvey,
  onGoToQuiz
}: Page2KnowledgeProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<InterestArea | 'all'>('all');
  const [deviceFilter, setDeviceFilter] = useState<DeviceType | 'all'>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const surveyCheck = validateSurveyAnswers(surveyAnswers);

  const plan = useMemo(
    () =>
      buildDynamicLearningPlan(surveyAnswers, {
        searchQuery,
        categoryFilter,
        deviceFilter
      }),
    [surveyAnswers, searchQuery, categoryFilter, deviceFilter]
  );

  const handleCopyPrompt = async (toolId: string, promptText: string) => {
    try {
      await navigator.clipboard.writeText(promptText);
      setCopiedId(toolId);
      setTimeout(() => {
        setCopiedId((prev) => (prev === toolId ? null : prev));
      }, 2000);
    } catch {
      setCopiedId(toolId);
    }
  };

  const handleClearFilters = () => {
    setSearchQuery('');
    setCategoryFilter('all');
    setDeviceFilter('all');
  };

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-10">
      {/* Notice if survey was skipped */}
      {!surveyCheck.valid && (
        <div className="bg-[#FFF8EB] border border-[#F59E0B] rounded-2xl p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-6 h-6 text-[#B45309] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="font-display font-bold text-base text-[#78350F]">
                คุณยังตอบแบบสอบถามหน้าแรกไม่ครบ ({surveyCheck.answeredCount}/7 ข้อ)
              </p>
              <p className="text-sm text-[#92400E]">
                ตอนนี้ระบบแสดงคำแนะนำเริ่มต้นให้ก่อน สามารถกลับไปทำแบบสอบถาม 7 ข้อเพื่อให้ JavaScript คัดเลือกเนื้อหาเฉพาะคุณได้ครับ
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onGoToSurvey}
            className="px-4 py-2.5 text-sm font-semibold text-white bg-[#7C4A24] hover:bg-[#5C3A21] rounded-xl whitespace-nowrap shrink-0 cursor-pointer"
          >
            กลับไปทำแบบสอบถามหน้า 1
          </button>
        </div>
      )}

      {/* Personalized Hero Summary */}
      <section className="bg-white border border-[#E4D5C7] rounded-3xl p-6 sm:p-8 lg:p-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="text-sm font-medium text-[#7C4A24] mb-2">
              หน้าที่ 2 จาก 3 · คลังความรู้ AI ที่จัดเรียงด้วย JavaScript จากคำตอบของคุณ
            </p>
            <h1 className="font-display text-2xl sm:text-4xl font-bold text-[#2D1B0E] leading-tight mb-3">
              {plan.headline}
            </h1>
            <p className="text-base sm:text-lg text-[#4E3524] leading-relaxed mb-5">
              {plan.summaryText}
            </p>

            <div className="bg-[#FDF8F2] border border-[#E4D5C7] rounded-2xl p-4 sm:p-5 space-y-2">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-sm">
                {plan.profileItems.map((item) => (
                  <div key={item.label} className="flex items-baseline gap-2">
                    <span className="text-[#6B4F3B] shrink-0">{item.label}:</span>
                    <span className="font-semibold text-[#2D1B0E]">{item.value}</span>
                  </div>
                ))}
              </div>
              <p className="text-sm text-[#5C3A21] pt-2 border-t border-[#E9DACB]">
                <strong>แนวทางการอ่านสำหรับคุณ:</strong> {plan.learningFocusTip}
              </p>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onGoToQuiz}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm sm:text-base font-bold text-white bg-[#7C4A24] hover:bg-[#5C3A21] rounded-xl transition-colors cursor-pointer"
              >
                <span>อ่านจบแล้ว ไปทำข้อสอบ 15 ข้อ</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={onGoToSurvey}
                className="inline-flex items-center gap-2 px-4 py-3 text-sm font-semibold text-[#5C3A21] bg-[#F4EAE0] hover:bg-[#EBDAC8] rounded-xl transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                <span>แก้ไขคำตอบแบบสอบถาม</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 flex">
            <BearIllustration
              variant="guide"
              className="w-full h-64 sm:h-72 lg:h-full"
            />
          </div>
        </div>
      </section>

      {/* Section 1: What is AI & How it works */}
      <section aria-labelledby="sec-what-is-ai" className="space-y-6">
        <div className="bg-white border border-[#E4D5C7] rounded-3xl p-6 sm:p-8">
          <h2 id="sec-what-is-ai" className="font-display text-2xl sm:text-3xl font-bold text-[#2D1B0E] mb-3">
            {AI_BASICS_CONTENT.definitionTitle}
          </h2>
          <p className="text-base sm:text-lg text-[#3E2411] leading-relaxed mb-6">
            {AI_BASICS_CONTENT.definitionLead}
          </p>

          <h3 className="font-display text-xl font-bold text-[#2D1B0E] mb-4">
            {AI_BASICS_CONTENT.howItWorksTitle}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            {AI_BASICS_CONTENT.howItWorksSteps.map((item) => (
              <div
                key={item.step}
                className="bg-[#FDF8F2] border border-[#E4D5C7] rounded-2xl p-5"
              >
                <h4 className="font-display text-base font-bold text-[#7C4A24] mb-2">
                  {item.step}
                </h4>
                <p className="text-sm sm:text-base text-[#3E2411] leading-relaxed">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>

          <h3 className="font-display text-xl font-bold text-[#2D1B0E] mb-3">
            เปรียบเทียบ: โปรแกรมคอมพิวเตอร์ทั่วไป vs ปัญญาประดิษฐ์ (AI)
          </h3>
          <div className="overflow-x-auto border border-[#E4D5C7] rounded-2xl">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#F4EAE0] text-[#2D1B0E] text-sm sm:text-base">
                  <th className="p-4 font-bold border-b border-[#E4D5C7]">หัวข้อเปรียบเทียบ</th>
                  <th className="p-4 font-bold border-b border-[#E4D5C7]">โปรแกรมทั่วไป (Rule-based)</th>
                  <th className="p-4 font-bold border-b border-[#E4D5C7]">ปัญญาประดิษฐ์ (AI)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EFE3D7] text-sm sm:text-base text-[#3E2411]">
                {AI_BASICS_CONTENT.comparisonRows.map((row) => (
                  <tr key={row.aspect} className="bg-white">
                    <td className="p-4 font-semibold text-[#2D1B0E]">{row.aspect}</td>
                    <td className="p-4 text-[#5E4331]">{row.traditional}</td>
                    <td className="p-4 font-medium text-[#2D1B0E]">{row.ai}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-8 pt-6 border-t border-[#EFE3D7]">
            <div className="flex items-center gap-2 text-[#7C4A24] mb-3">
              <Clock className="w-5 h-5 shrink-0" aria-hidden="true" />
              <h3 className="font-display text-xl font-bold text-[#2D1B0E]">
                วิวัฒนาการของ AI ตั้งแต่อดีตถึงปัจจุบัน (4 ยุคสำคัญ)
              </h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {AI_TIMELINE.map((milestone) => (
                <div
                  key={milestone.era}
                  className="bg-[#FDF8F2] border border-[#E4D5C7] rounded-2xl p-4 sm:p-5"
                >
                  <p className="text-xs font-bold text-[#7C4A24] mb-1">
                    {milestone.era}
                  </p>
                  <h4 className="font-display text-base font-bold text-[#2D1B0E] mb-2">
                    {milestone.title}
                  </h4>
                  <p className="text-sm text-[#3E2411] leading-relaxed">
                    {milestone.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Types of AI */}
      <section aria-labelledby="sec-ai-types" className="space-y-4">
        <h2 id="sec-ai-types" className="font-display text-2xl sm:text-3xl font-bold text-[#2D1B0E]">
          {AI_BASICS_CONTENT.typesTitle}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {AI_BASICS_CONTENT.types.map((typeItem) => (
            <article
              key={typeItem.id}
              className="bg-white border border-[#E4D5C7] rounded-3xl p-6 flex flex-col justify-between"
            >
              <div>
                <h3 className="font-display text-xl font-bold text-[#7C4A24] mb-2">
                  {typeItem.title}
                </h3>
                <p className="text-base text-[#2D1B0E] font-medium mb-3">
                  {typeItem.summary}
                </p>
                <ul className="space-y-2 text-sm sm:text-base text-[#4E3524] list-disc pl-5 mb-4">
                  {typeItem.keyPoints.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </div>
              <div className="pt-3 border-t border-[#EFE3D7] text-sm text-[#6B4F3B]">
                <strong>ตัวอย่าง:</strong> {typeItem.example}
              </div>
            </article>
          ))}
        </div>

        <div className="bg-white border border-[#E4D5C7] rounded-3xl p-6 sm:p-8 mt-6">
          <div className="flex items-center gap-2.5 mb-2">
            <BookOpen className="w-6 h-6 text-[#7C4A24] shrink-0" aria-hidden="true" />
            <h3 className="font-display text-xl sm:text-2xl font-bold text-[#2D1B0E]">
              คำศัพท์ AI น่ารู้ที่พบบ่อย (6 คำสำคัญ)
            </h3>
          </div>
          <p className="text-sm sm:text-base text-[#5E4331] mb-5">
            เข้าใจคำศัพท์พื้นฐานเหล่านี้จะช่วยให้คุณอ่านคู่มือและสื่อสารกับเครื่องมือ AI ได้คล่องขึ้นมาก
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {AI_GLOSSARY.map((item) => (
              <div
                key={item.term}
                className="bg-[#FDF8F2] border border-[#E4D5C7] rounded-2xl p-5 flex flex-col justify-between"
              >
                <div>
                  <h4 className="font-display text-base sm:text-lg font-bold text-[#7C4A24] mb-0.5">
                    {item.term}
                  </h4>
                  <p className="text-sm font-semibold text-[#2D1B0E] mb-2">
                    {item.thaiMeaning}
                  </p>
                  <p className="text-sm text-[#3E2411] leading-relaxed mb-3">
                    {item.explanation}
                  </p>
                </div>
                <p className="pt-2.5 border-t border-[#E9DACB] text-xs sm:text-sm text-[#6B4F3B]">
                  <strong>ตัวอย่าง:</strong> {item.example}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Pros and Cons */}
      <section aria-labelledby="sec-pros-cons" className="space-y-4">
        <h2 id="sec-pros-cons" className="font-display text-2xl sm:text-3xl font-bold text-[#2D1B0E]">
          3. ข้อดี และ ข้อเสีย / ข้อควรระวังของ AI
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white border border-[#BBF7D0] rounded-3xl p-6 sm:p-8">
            <div className="flex items-center gap-2.5 mb-5">
              <CheckCircle2 className="w-6 h-6 text-[#15803D] shrink-0" aria-hidden="true" />
              <h3 className="font-display text-xl font-bold text-[#14532D]">
                ข้อดีของปัญญาประดิษฐ์ (5 จุดเด่นสำคัญ)
              </h3>
            </div>
            <div className="space-y-4">
              {plan.highlightedPros.map((pro, idx) => (
                <div
                  key={pro.id}
                  className="bg-[#F0FDF4] border border-[#DCFCE7] rounded-2xl p-4"
                >
                  <h4 className="font-display font-bold text-base text-[#14532D] mb-1">
                    {idx + 1}. {pro.title}
                  </h4>
                  <p className="text-sm sm:text-base text-[#1E3A2A] mb-2">
                    {pro.description}
                  </p>
                  <p className="text-sm text-[#166534] font-medium">
                    คำแนะนำ: {pro.actionTip}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white border border-[#FECACA] rounded-3xl p-6 sm:p-8">
            <div className="flex items-center gap-2.5 mb-5">
              <AlertTriangle className="w-6 h-6 text-[#B91C1C] shrink-0" aria-hidden="true" />
              <h3 className="font-display text-xl font-bold text-[#7F1D1D]">
                ข้อเสียและข้อควรระวัง (เรียงตามข้อกังวลของคุณ)
              </h3>
            </div>
            <div className="space-y-4">
              {plan.highlightedCons.map((con, idx) => {
                const isPriority =
                  surveyAnswers.concern && con.relatedConcern === surveyAnswers.concern;
                return (
                  <div
                    key={con.id}
                    className={`rounded-2xl p-4 border ${
                      isPriority
                        ? 'bg-[#FEF2F2] border-[#F87171]'
                        : 'bg-[#FFF9F9] border-[#FEE2E2]'
                    }`}
                  >
                    {isPriority && (
                      <p className="text-xs font-bold text-[#B91C1C] mb-1">
                        เน้นพิเศษตามข้อกังวลที่คุณเลือกจากแบบสอบถาม
                      </p>
                    )}
                    <h4 className="font-display font-bold text-base text-[#7F1D1D] mb-1">
                      {idx + 1}. {con.title}
                    </h4>
                    <p className="text-sm sm:text-base text-[#451A1A] mb-2">
                      {con.description}
                    </p>
                    <p className="text-sm text-[#991B1B] font-medium">
                      วิธีป้องกัน: {con.actionTip}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Dynamic Popular AI Recommendations */}
      <section aria-labelledby="sec-popular-ai" className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h2 id="sec-popular-ai" className="font-display text-2xl sm:text-3xl font-bold text-[#2D1B0E] mb-1">
              4. แนะนำ AI ยอดนิยมที่คนนิยมใช้ และวิธีใช้งาน
            </h2>
            <p className="text-base text-[#5E4331]">
              จัดอันดับความเหมาะสมด้วย JavaScript จากแบบสอบถามของคุณ พร้อมค้นหาและกรองเพิ่มเติมได้ทันที
            </p>
          </div>
          <span className="text-sm font-semibold text-[#7C4A24] tabular-nums shrink-0">
            พบเครื่องมือที่ตรงเงื่อนไข {plan.recommendedTools.length} รายการ
          </span>
        </div>

        {/* Dynamic JavaScript Search & Filter Controls */}
        <div className="bg-white border border-[#E4D5C7] rounded-3xl p-5 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
            <div className="md:col-span-6 relative">
              <label htmlFor="ai-tool-search" className="sr-only">
                ค้นหาชื่อ AI หรือความสามารถที่ต้องการ
              </label>
              <Search
                className="w-5 h-5 text-[#7C4A24] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="ai-tool-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="ค้นหาชื่อ AI เช่น ChatGPT, Gemini, Canva, สรุปงาน, โค้ด..."
                className="w-full pl-11 pr-4 py-3 text-base bg-[#FDF8F2] border border-[#DFC9B4] rounded-xl text-[#2D1B0E] placeholder:text-[#8A6F5A] focus:outline-2 focus:outline-[#7C4A24]"
              />
            </div>

            <div className="md:col-span-6 flex flex-wrap items-center gap-2">
              <span className="text-sm font-semibold text-[#5E4331] mr-1">อุปกรณ์:</span>
              {(
                [
                  { id: 'all', label: 'ทั้งหมด' },
                  { id: 'mobile', label: 'มือถือ' },
                  { id: 'desktop', label: 'คอมพิวเตอร์' }
                ] as const
              ).map((d) => (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => setDeviceFilter(d.id)}
                  className={`px-3.5 py-2 text-sm font-medium rounded-xl transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    deviceFilter === d.id
                      ? 'bg-[#7C4A24] text-white font-semibold'
                      : 'bg-[#F4EAE0] text-[#4E3524] hover:bg-[#EBDAC8]'
                  }`}
                >
                  {d.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-[#EFE3D7]">
            <span className="text-sm font-semibold text-[#5E4331] mr-1">หมวดความสนใจ:</span>
            <button
              type="button"
              onClick={() => setCategoryFilter('all')}
              className={`px-3.5 py-2 text-sm font-medium rounded-xl transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                categoryFilter === 'all'
                  ? 'bg-[#2D1B0E] text-white font-semibold'
                  : 'bg-[#FDF8F2] border border-[#E4D5C7] text-[#4E3524] hover:bg-[#F4EAE0]'
              }`}
            >
              เรียงตามผลแบบสอบถาม
            </button>
            {(Object.keys(INTEREST_LABELS) as InterestArea[]).map((area) => (
              <button
                key={area}
                type="button"
                onClick={() => setCategoryFilter(area)}
                className={`px-3.5 py-2 text-sm font-medium rounded-xl transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  categoryFilter === area
                    ? 'bg-[#2D1B0E] text-white font-semibold'
                    : 'bg-[#FDF8F2] border border-[#E4D5C7] text-[#4E3524] hover:bg-[#F4EAE0]'
                }`}
              >
                {INTEREST_LABELS[area]}
              </button>
            ))}
          </div>
        </div>

        {plan.recommendedTools.length === 0 ? (
          <div className="bg-white border border-[#E4D5C7] rounded-3xl p-10 text-center space-y-3">
            <p className="font-display text-xl font-bold text-[#2D1B0E]">
              ไม่พบ AI ที่ตรงกับคำค้นหา "{searchQuery}"
            </p>
            <p className="text-base text-[#5E4331]">
              ลองล้างตัวกรองหรือค้นหาด้วยคำอื่น เช่น ChatGPT, Gemini, Canva, ฟรี หรือ มือถือ
            </p>
            <button
              type="button"
              onClick={handleClearFilters}
              className="mt-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#7C4A24] hover:bg-[#5C3A21] rounded-xl cursor-pointer"
            >
              แสดงรายการ AI ทั้งหมดอีกครั้ง
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {plan.recommendedTools.map(({ tool, matchReasons, recommendedPrompt, deviceTip }, idx) => (
              <article
                key={tool.id}
                className={`bg-white rounded-3xl p-6 sm:p-7 border flex flex-col justify-between ${
                  idx === 0
                    ? 'border-[#7C4A24] ring-1 ring-[#7C4A24]/30'
                    : 'border-[#E4D5C7]'
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm text-[#6B4F3B] mb-2">
                    <span>
                      อันดับที่ {idx + 1} · {tool.provider} · ภาษาไทย: {tool.thaiSupport}
                    </span>
                    <span className="font-semibold text-[#7C4A24]">
                      {tool.pricingLabel}
                    </span>
                  </div>

                  <h3 className="font-display text-2xl font-bold text-[#2D1B0E] mb-1">
                    {tool.name}
                  </h3>
                  <p className="text-base font-medium text-[#7C4A24] mb-3">
                    {tool.tagline}
                  </p>
                  <p className="text-sm sm:text-base text-[#3E2411] leading-relaxed mb-4">
                    {tool.description}
                  </p>

                  <div className="pt-4 mt-4 border-t border-[#EFE3D7] mb-4">
                    <p className="text-xs font-bold text-[#7C4A24] mb-1.5">
                      ทำไมเหมาะกับคำตอบของคุณ:
                    </p>
                    <ul className="space-y-1 text-sm text-[#2D1B0E]">
                      {matchReasons.map((reason) => (
                        <li key={reason} className="flex items-start gap-2">
                          <Check className="w-4 h-4 text-[#15803D] shrink-0 mt-0.5" aria-hidden="true" />
                          <span>{reason}</span>
                        </li>
                      ))}
                    </ul>
                    <p className="text-xs sm:text-sm text-[#5E4331] mt-2">
                      <strong>การเปิดใช้งาน:</strong> {deviceTip}
                    </p>
                  </div>

                  <div className="mb-4">
                    <h4 className="font-display text-base font-bold text-[#2D1B0E] mb-2">
                      วิธีเริ่มต้นใช้งาน {tool.name} (4 ขั้นตอน):
                    </h4>
                    <ol className="space-y-1.5 text-sm sm:text-base text-[#3E2411] list-decimal pl-5">
                      {tool.howToStartSteps.map((step) => (
                        <li key={step}>{step}</li>
                      ))}
                    </ol>
                  </div>

                  <div className="bg-[#F4EAE0] border border-[#DFC9B4] rounded-2xl p-4 mb-4">
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="text-xs font-bold text-[#3E2411]">
                        ตัวอย่างคำสั่ง (Prompt) ที่เหมาะกับคุณ:
                      </span>
                      <button
                        type="button"
                        onClick={() => handleCopyPrompt(tool.id, recommendedPrompt)}
                        className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold bg-white hover:bg-[#FFFDF9] text-[#3E2411] border border-[#CBB39B] rounded-lg cursor-pointer transition-colors"
                      >
                        {copiedId === tool.id ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-[#15803D]" aria-hidden="true" />
                            <span>คัดลอกแล้ว</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>คัดลอก Prompt</span>
                          </>
                        )}
                      </button>
                    </div>
                    <p className="text-sm text-[#2D1B0E] leading-relaxed">
                      "{recommendedPrompt}"
                    </p>
                  </div>
                </div>

                <div className="pt-3 border-t border-[#EFE3D7] flex items-center justify-between gap-4">
                  <span className="text-xs text-[#6B4F3B]">
                    รองรับ: {tool.devices.includes('mobile') ? 'มือถือ' : ''}{' '}
                    {tool.devices.length === 2 ? 'และ' : ''}{' '}
                    {tool.devices.includes('desktop') ? 'คอมพิวเตอร์' : ''}
                  </span>
                  <a
                    href={tool.officialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#7C4A24] hover:text-[#5C3A21] hover:underline"
                  >
                    <span>เว็บไซต์ทางการ</span>
                    <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Dynamic Real-World Use Cases (Before vs After AI) */}
      <section aria-labelledby="sec-real-use-cases" className="space-y-4">
        <div>
          <h2 id="sec-real-use-cases" className="font-display text-2xl sm:text-3xl font-bold text-[#2D1B0E] mb-1">
            ตัวอย่างการใช้งานจริงในชีวิตประจำวัน: ก่อนใช้ vs หลังใช้ AI
          </h2>
          <p className="text-base text-[#5E4331]">
            เรียงลำดับตามด้านที่คุณเลือกจากแบบสอบถาม เพื่อแสดงให้เห็นความแตกต่างของการนำ AI มาช่วยงานจริง
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4">
          {plan.prioritizedUseCases.map((useCase, idx) => {
            const isPrimary = idx === 0;
            return (
              <article
                key={useCase.interest}
                className={`bg-white rounded-3xl p-6 border ${
                  isPrimary
                    ? 'border-[#7C4A24] ring-1 ring-[#7C4A24]/25'
                    : 'border-[#E4D5C7]'
                }`}
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
                  <div>
                    <p className="text-xs sm:text-sm font-semibold text-[#7C4A24] mb-0.5">
                      {isPrimary ? 'เน้นตรงกับความสนใจของคุณ · ' : ''}
                      ด้าน{INTEREST_LABELS[useCase.interest]}
                    </p>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-[#2D1B0E]">
                      {useCase.title}
                    </h3>
                  </div>
                  <span className="text-xs sm:text-sm font-medium text-[#5E4331]">
                    เครื่องมือแนะนำ: <strong className="text-[#2D1B0E]">{useCase.recommendedTool}</strong>
                  </span>
                </div>

                <p className="text-sm sm:text-base text-[#4E3524] mb-4">
                  <strong>สถานการณ์:</strong> {useCase.scenario}
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-[#FDF8F2] border border-[#E4D5C7] rounded-2xl p-4">
                    <p className="text-xs font-bold text-[#6B4F3B] mb-1">
                      แบบดั้งเดิม (ก่อนใช้ AI)
                    </p>
                    <p className="text-sm sm:text-base text-[#3E2411] leading-relaxed">
                      {useCase.beforeAi}
                    </p>
                  </div>
                  <div className="bg-[#F0FDF4] border border-[#BBF7D0] rounded-2xl p-4">
                    <p className="text-xs font-bold text-[#166534] mb-1">
                      เมื่อนำ AI มาช่วยงาน
                    </p>
                    <p className="text-sm sm:text-base text-[#14532D] leading-relaxed">
                      {useCase.withAi}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Section 5: Device guide & 4-part Prompt formula */}
      <section aria-labelledby="sec-how-to-use" className="bg-white border border-[#E4D5C7] rounded-3xl p-6 sm:p-8 lg:p-10 space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-5 flex">
            <BearIllustration
              variant="device"
              className="w-full h-64 sm:h-72 lg:h-full"
            />
          </div>

          <div className="lg:col-span-7 flex flex-col justify-center">
            <div className="flex items-center gap-2 text-[#7C4A24] text-sm font-semibold mb-2">
              {surveyAnswers.device === 'mobile' ? (
                <Smartphone className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Laptop className="w-4 h-4" aria-hidden="true" />
              )}
              <span>5. วิธีใช้งานให้คล่องแคล่วบนอุปกรณ์ของคุณ</span>
            </div>
            <h2 id="sec-how-to-use" className="font-display text-2xl sm:text-3xl font-bold text-[#2D1B0E] mb-2">
              {plan.deviceGuide.title}
            </h2>
            <p className="text-base text-[#5E4331] mb-4">{plan.deviceGuide.subtitle}</p>
            <ol className="space-y-3 text-base text-[#2D1B0E] list-decimal pl-5 mb-4">
              {plan.deviceGuide.steps.map((step) => (
                <li key={step} className="leading-relaxed">
                  {step}
                </li>
              ))}
            </ol>
            <div className="bg-[#FDF8F2] border border-[#E4D5C7] rounded-2xl p-4 text-sm sm:text-base text-[#3E2411]">
              {plan.deviceGuide.bonusTip}
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-[#EFE3D7]">
          <h3 className="font-display text-xl sm:text-2xl font-bold text-[#2D1B0E] mb-2">
            สูตรเขียนคำสั่ง (Prompt) 4 องค์ประกอบให้ได้คำตอบแม่นยำ
          </h3>
          <p className="text-base text-[#5E4331] mb-5">
            หลักการสำคัญที่ใช้ได้กับ AI ทุกตัว ทั้ง ChatGPT, Gemini, Claude และ Copilot
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {PROMPT_FORMULA.map((item) => (
              <div
                key={item.part}
                className="bg-[#FDF8F2] border border-[#E4D5C7] rounded-2xl p-5"
              >
                <h4 className="font-display font-bold text-base text-[#7C4A24] mb-1.5">
                  {item.part}
                </h4>
                <p className="text-sm text-[#2D1B0E] mb-2">{item.meaning}</p>
                <p className="text-xs sm:text-sm text-[#6B4F3B] font-medium">
                  ตัวอย่าง: {item.example}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="pt-6 border-t border-[#EFE3D7]">
          <div className="flex items-center gap-2.5 mb-2">
            <ShieldCheck className="w-6 h-6 text-[#7C4A24] shrink-0" aria-hidden="true" />
            <h3 className="font-display text-xl sm:text-2xl font-bold text-[#2D1B0E]">
              แนวทางใช้งาน AI อย่างปลอดภัยและมีจริยธรรม (6 ข้อควรจำ)
            </h3>
          </div>
          <p className="text-base text-[#5E4331] mb-5">
            เช็กลิสต์สำคัญก่อนนำผลลัพธ์จาก AI ไปใช้งานจริง ทั้งด้านการเรียนและการทำงาน
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {AI_SAFETY_CHECKLIST.map((rule) => (
              <div
                key={rule.id}
                className="bg-[#FDF8F2] border border-[#E4D5C7] rounded-2xl p-5"
              >
                <h4 className="font-display font-bold text-base text-[#2D1B0E] mb-1.5">
                  {rule.title}
                </h4>
                <p className="text-sm sm:text-base text-[#3E2411] leading-relaxed">
                  {rule.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA to Page 3 Quiz */}
      <section className="bg-[#5C3A21] text-white rounded-3xl p-6 sm:p-8 lg:p-10 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#F5D7B2] mb-1">
            ขั้นตอนสุดท้าย · หน้าที่ 3
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold mb-2">
            พร้อมทดสอบความเข้าใจกับข้อสอบ 15 ข้อหรือยัง?
          </h2>
          <p className="text-base text-[#F7ECE1]">
            คำถามทั้ง 15 ข้อในหน้าถัดไปอ้างอิงจากความรู้ในหน้านี้ทั้งหมด มีตรวจคะแนนและเฉลยอธิบายละเอียดทุกข้อครับ
          </p>
        </div>
        <button
          type="button"
          onClick={onGoToQuiz}
          className="w-full md:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 text-base font-bold text-[#2D1B0E] bg-[#FCD34D] hover:bg-[#FBBF24] rounded-2xl transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          <span>ไปทำข้อสอบ 15 ข้อ (หน้าที่ 3)</span>
          <ArrowRight className="w-5 h-5" aria-hidden="true" />
        </button>
      </section>
    </main>
  );
}
