import {
  AiTool,
  AiUseCaseComparison,
  AI_CONS,
  AI_PROS,
  AI_REAL_WORLD_USE_CASES,
  BUDGET_LABELS,
  BudgetType,
  CONCERN_LABELS,
  ConcernType,
  DEVICE_GUIDES,
  DEVICE_LABELS,
  DeviceType,
  EXPERIENCE_LABELS,
  INTEREST_LABELS,
  InterestArea,
  POPULAR_AI_TOOLS,
  ProsConsItem,
  SURVEY_QUESTIONS,
  SurveyAnswers
} from '../data/aiKnowledgeData';
import { QuizQuestion, QUIZ_QUESTIONS } from '../data/quizData';

export interface SurveyValidationResult {
  valid: boolean;
  missingIds: (keyof SurveyAnswers)[];
  answeredCount: number;
  totalCount: number;
}

export function validateSurveyAnswers(answers: SurveyAnswers): SurveyValidationResult {
  const missingIds: (keyof SurveyAnswers)[] = [];
  for (const question of SURVEY_QUESTIONS) {
    if (!answers[question.id]) {
      missingIds.push(question.id);
    }
  }
  return {
    valid: missingIds.length === 0,
    missingIds,
    answeredCount: SURVEY_QUESTIONS.length - missingIds.length,
    totalCount: SURVEY_QUESTIONS.length
  };
}

export interface ScoredAiTool {
  tool: AiTool;
  score: number;
  matchReasons: string[];
  recommendedPrompt: string;
  deviceTip: string;
}

export interface RecommendationFilter {
  searchQuery?: string;
  categoryFilter?: InterestArea | 'all';
  deviceFilter?: DeviceType | 'all';
}

export function recommendAiTools(
  answers: SurveyAnswers,
  filter: RecommendationFilter = {}
): ScoredAiTool[] {
  const interest: InterestArea = answers.interest ?? 'study';
  const device: DeviceType = answers.device ?? 'both';
  const budget: BudgetType = answers.budget ?? 'free_only';
  const concern: ConcernType = answers.concern ?? 'accuracy';
  const experience = answers.experience ?? 'beginner';

  const normalizedSearch = (filter.searchQuery ?? '').trim().toLowerCase();

  const scored = POPULAR_AI_TOOLS.map((tool) => {
    let score = 0;
    const matchReasons: string[] = [];

    const categoryIndex = tool.categories.indexOf(interest);
    if (categoryIndex === 0) {
      score += 45;
      matchReasons.push(`ตรงกับด้าน${INTEREST_LABELS[interest]}โดยตรง`);
    } else if (categoryIndex > 0) {
      score += 30;
      matchReasons.push(`รองรับงานด้าน${INTEREST_LABELS[interest]}ได้ดี`);
    }

    if (device === 'mobile') {
      if (tool.devices.includes('mobile')) {
        score += tool.id === 'midjourney' ? 5 : 22;
        if (tool.id !== 'midjourney') {
          matchReasons.push('ใช้งานผ่านแอปมือถือได้สะดวก');
        }
      } else {
        score -= 35;
      }
    } else if (device === 'desktop') {
      if (tool.devices.includes('desktop')) {
        score += 22;
        matchReasons.push('ใช้งานเต็มรูปแบบบนจอคอมพิวเตอร์');
      }
    } else {
      if (tool.devices.includes('mobile') && tool.devices.includes('desktop')) {
        score += 24;
        matchReasons.push('ซิงค์ใช้งานได้ทั้งมือถือและคอมพิวเตอร์');
      }
    }

    if (budget === 'free_only') {
      if (tool.pricingTier === 'free_friendly') {
        score += 20;
        matchReasons.push('มีเวอร์ชันฟรีให้ใช้งานได้จริง');
      } else if (tool.pricingTier === 'freemium') {
        score += 8;
      } else {
        score -= 30;
      }
    } else if (budget === 'freemium') {
      if (tool.pricingTier === 'free_friendly' || tool.pricingTier === 'freemium') {
        score += 15;
      }
    } else {
      score += 10;
    }

    if (concern === 'accuracy' && (tool.id === 'perplexity' || tool.id === 'notebooklm')) {
      score += 18;
      matchReasons.push(
        tool.id === 'perplexity'
          ? 'แนบลิงก์แหล่งอ้างอิงให้ตรวจสอบความถูกต้องได้'
          : 'ตอบอ้างอิงตรงจากเอกสารที่คุณอัปโหลด ลดการแต่งข้อมูลผิด'
      );
    }
    if (concern === 'difficulty' && tool.thaiSupport === 'ดีมาก') {
      score += 14;
      matchReasons.push('รองรับภาษาไทยดีเยี่ยม มือใหม่เข้าใจง่าย');
    }
    if (experience === 'beginner' && tool.thaiSupport === 'ดีมาก') {
      score += 8;
    }

    const deviceTip =
      device === 'mobile'
        ? tool.mobileAppInfo
        : device === 'desktop'
        ? tool.desktopWebInfo
        : `${tool.mobileAppInfo} · ${tool.desktopWebInfo}`;

    return {
      tool,
      score,
      matchReasons: matchReasons.length > 0 ? matchReasons : ['เป็นเครื่องมือยอดนิยมที่เรียนรู้ต่อยอดได้ง่าย'],
      recommendedPrompt: tool.samplePrompts[interest],
      deviceTip
    };
  });

  return scored
    .filter(({ tool }) => {
      if (filter.categoryFilter && filter.categoryFilter !== 'all') {
        if (!tool.categories.includes(filter.categoryFilter)) {
          return false;
        }
      }
      if (filter.deviceFilter && filter.deviceFilter !== 'all') {
        if (filter.deviceFilter === 'both') {
          if (!(tool.devices.includes('mobile') && tool.devices.includes('desktop'))) {
            return false;
          }
        } else if (!tool.devices.includes(filter.deviceFilter)) {
          return false;
        }
      }
      if (normalizedSearch.length > 0) {
        const haystack = [
          tool.name,
          tool.provider,
          tool.tagline,
          tool.description,
          ...tool.strengths,
          tool.pricingLabel
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(normalizedSearch)) {
          return false;
        }
      }
      return true;
    })
    .sort((a, b) => b.score - a.score);
}

export interface DynamicLearningPlan {
  headline: string;
  summaryText: string;
  profileItems: { label: string; value: string }[];
  highlightedCons: ProsConsItem[];
  highlightedPros: ProsConsItem[];
  prioritizedUseCases: AiUseCaseComparison[];
  deviceGuide: typeof DEVICE_GUIDES['mobile'];
  recommendedTools: ScoredAiTool[];
  learningFocusTip: string;
}

export function buildDynamicLearningPlan(
  answers: SurveyAnswers,
  filter: RecommendationFilter = {}
): DynamicLearningPlan {
  const interest = answers.interest ?? 'study';
  const device = answers.device ?? 'both';
  const experience = answers.experience ?? 'beginner';
  const concern = answers.concern ?? 'accuracy';
  const budget = answers.budget ?? 'free_only';
  const learningStyle = answers.learningStyle ?? 'step_by_step';

  const recommendedTools = recommendAiTools(answers, filter);
  const topToolName = recommendedTools[0]?.tool.name ?? 'ChatGPT / Google Gemini';

  const learningFocusMap = {
    step_by_step: 'คู่มือนี้จัดเรียงแบบไล่ทีละขั้น เริ่มตั้งแต่ความหมายพื้นฐาน วิวัฒนาการ คำศัพท์ ข้อดี-ข้อเสีย ไปจนถึงวิธีเริ่มต้นกดใช้งานจริง',
    real_examples: 'เน้นเปรียบเทียบความสามารถจริงของ AI แต่ละตัว พร้อมดูตัวอย่างก่อนใช้ vs หลังใช้ในงานที่ตรงกับความสนใจของคุณ',
    prompt_practice: 'เตรียมตัวอย่างประโยคคำสั่ง (Prompt) ที่ตรงกับสายงานของคุณไว้ให้ในทุกเครื่องมือ เพื่อคัดลอกไปลองพิมพ์จริง'
  };

  const prioritizedCons = [...AI_CONS].sort((a, b) => {
    const aMatch = a.relatedConcern === concern ? 1 : 0;
    const bMatch = b.relatedConcern === concern ? 1 : 0;
    return bMatch - aMatch;
  });

  const prioritizedUseCases = [...AI_REAL_WORLD_USE_CASES].sort((a, b) => {
    const aMatch = a.interest === interest ? 1 : 0;
    const bMatch = b.interest === interest ? 1 : 0;
    return bMatch - aMatch;
  });

  return {
    headline: `คู่มือ AI เฉพาะคุณ: ด้าน${INTEREST_LABELS[interest]}`,
    summaryText: `ระบบประมวลผลจากแบบสอบถามทั้ง 7 ข้อของคุณแล้ว แนะนำให้เริ่มต้นด้วย ${topToolName} บน${DEVICE_LABELS[device]} พร้อมเน้นข้อควรระวังเรื่อง${CONCERN_LABELS[concern]}`,
    profileItems: [
      { label: 'ความสนใจหลัก', value: INTEREST_LABELS[interest] },
      { label: 'อุปกรณ์ที่ใช้', value: DEVICE_LABELS[device] },
      { label: 'ระดับพื้นฐาน', value: EXPERIENCE_LABELS[experience] },
      { label: 'งบประมาณ', value: BUDGET_LABELS[budget] }
    ],
    highlightedCons: prioritizedCons,
    highlightedPros: AI_PROS,
    prioritizedUseCases,
    deviceGuide: DEVICE_GUIDES[device],
    recommendedTools,
    learningFocusTip: learningFocusMap[learningStyle]
  };
}

export type QuizAnswersMap = Record<number, number>;

export interface QuizValidationResult {
  valid: boolean;
  unansweredIds: number[];
  answeredCount: number;
  totalCount: number;
}

export function validateQuizAnswers(
  answers: QuizAnswersMap,
  questions: QuizQuestion[] = QUIZ_QUESTIONS
): QuizValidationResult {
  const unansweredIds: number[] = [];
  for (const q of questions) {
    if (answers[q.id] === undefined || answers[q.id] === null) {
      unansweredIds.push(q.id);
    }
  }
  return {
    valid: unansweredIds.length === 0,
    unansweredIds,
    answeredCount: questions.length - unansweredIds.length,
    totalCount: questions.length
  };
}

export interface GradedQuestionItem {
  question: QuizQuestion;
  selectedIndex: number | null;
  isCorrect: boolean;
}

export interface QuizGradeResult {
  score: number;
  total: number;
  percentage: number;
  passed: boolean;
  tierTitle: string;
  tierMessage: string;
  items: GradedQuestionItem[];
}

export function gradeQuiz(
  answers: QuizAnswersMap,
  questions: QuizQuestion[] = QUIZ_QUESTIONS
): QuizGradeResult {
  let score = 0;
  const items: GradedQuestionItem[] = questions.map((question) => {
    const selected = answers[question.id] ?? null;
    const isCorrect = selected === question.correctIndex;
    if (isCorrect) {
      score += 1;
    }
    return {
      question,
      selectedIndex: selected,
      isCorrect
    };
  });

  const total = questions.length;
  const percentage = total > 0 ? Math.round((score / total) * 100) : 0;
  const passed = score >= 10;

  let tierTitle = 'ลองทบทวนกับน้องหมีโกโก้อีกนิดนะ!';
  let tierMessage = 'แนะนำให้อ่านทบทวนหน้าที่ 2 อีกครั้ง แล้วกลับมาทำแบบทดสอบใหม่ได้เลยครับ';

  if (score >= 13) {
    tierTitle = 'สุดยอดปรมาจารย์หมีรอบรู้ AI!';
    tierMessage = 'คุณเข้าใจพื้นฐาน AI ข้อดี-ข้อเสีย การเลือกเครื่องมือ และวิธีเขียน Prompt ได้อย่างแม่นยำมากครับ';
  } else if (score >= 10) {
    tierTitle = 'ผ่านเกณฑ์! เข้าใจพื้นฐาน AI ดีเยี่ยม';
    tierMessage = 'คุณมีความรู้พื้นฐานพร้อมใช้งาน AI อย่างมีประสิทธิภาพและปลอดภัยแล้ว ลองดูเฉลยข้อที่พลาดเพิ่มเติมด้านล่างนะครับ';
  } else if (score >= 6) {
    tierTitle = 'เริ่มต้นได้ดี กำลังเก่งขึ้นเรื่อยๆ!';
    tierMessage = 'คุณเข้าใจหลายส่วนแล้ว ลองดูคำอธิบายเฉลยที่เชื่อมโยงกับหน้าที่ 2 ด้านล่างเพื่อเก็บคะแนนเต็มในรอบต่อไปนะครับ';
  }

  return {
    score,
    total,
    percentage,
    passed,
    tierTitle,
    tierMessage,
    items
  };
}
