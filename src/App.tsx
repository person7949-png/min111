import { useEffect, useState } from 'react';
import { CheeringBear2D } from './components/CheeringBear2D';
import { PageNumber, TopNav } from './components/TopNav';
import { SurveyAnswers } from './data/aiKnowledgeData';
import { QUIZ_QUESTIONS } from './data/quizData';
import { Page1Survey } from './pages/Page1Survey';
import { Page2Knowledge } from './pages/Page2Knowledge';
import { Page3Quiz } from './pages/Page3Quiz';
import { getBearCheerState } from './utils/bearCheerMessages';
import {
  QuizAnswersMap,
  gradeQuiz,
  validateQuizAnswers,
  validateSurveyAnswers
} from './utils/recommendationEngine';

const STORAGE_KEY = 'cocoa_bear_ai_state_v1';

interface PersistedState {
  activePage: PageNumber;
  surveyAnswers: SurveyAnswers;
  quizAnswers: QuizAnswersMap;
  quizSubmitted: boolean;
}

const DEFAULT_STATE: PersistedState = {
  activePage: 1,
  surveyAnswers: {},
  quizAnswers: {},
  quizSubmitted: false
};

function loadInitialState(): PersistedState {
  try {
    const params = new URLSearchParams(window.location.search);
    const autostart = params.get('autostart') === '1';
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<PersistedState>;
      const validPage: PageNumber =
        parsed.activePage === 2 || parsed.activePage === 3 ? parsed.activePage : 1;
      return {
        activePage: autostart ? 2 : validPage,
        surveyAnswers: parsed.surveyAnswers ?? {},
        quizAnswers: parsed.quizAnswers ?? {},
        quizSubmitted: Boolean(parsed.quizSubmitted)
      };
    }
    if (autostart) {
      return {
        ...DEFAULT_STATE,
        activePage: 2
      };
    }
  } catch {
    // Ignore storage read errors
  }
  return DEFAULT_STATE;
}

export default function App() {
  const [state, setState] = useState<PersistedState>(loadInitialState);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage write errors
    }
  }, [state]);

  const surveyCheck = validateSurveyAnswers(state.surveyAnswers);
  const quizCheck = validateQuizAnswers(state.quizAnswers, QUIZ_QUESTIONS);
  const quizGrade = state.quizSubmitted
    ? gradeQuiz(state.quizAnswers, QUIZ_QUESTIONS)
    : null;

  const cheerState = getBearCheerState({
    activePage: state.activePage,
    surveyAnsweredCount: surveyCheck.answeredCount,
    surveyTotalCount: surveyCheck.totalCount,
    surveyAnswers: state.surveyAnswers,
    quizAnsweredCount: quizCheck.answeredCount,
    quizTotalCount: quizCheck.totalCount,
    quizSubmitted: state.quizSubmitted,
    quizScore: quizGrade?.score,
    quizPassed: quizGrade?.passed
  });

  const navigateTo = (page: PageNumber) => {
    setState((prev) => ({ ...prev, activePage: page }));
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleSelectSurveyAnswer = <K extends keyof SurveyAnswers>(
    questionId: K,
    value: NonNullable<SurveyAnswers[K]>
  ) => {
    setState((prev) => ({
      ...prev,
      surveyAnswers: {
        ...prev.surveyAnswers,
        [questionId]: value
      }
    }));
  };

  const handleSubmitSurvey = () => {
    navigateTo(2);
  };

  const handleSelectQuizAnswer = (questionId: number, optionIndex: number) => {
    setState((prev) => ({
      ...prev,
      quizAnswers: {
        ...prev.quizAnswers,
        [questionId]: optionIndex
      }
    }));
  };

  const handleSubmitQuiz = () => {
    setState((prev) => ({
      ...prev,
      quizSubmitted: true
    }));
  };

  const handleRetakeQuiz = () => {
    setState((prev) => ({
      ...prev,
      quizAnswers: {},
      quizSubmitted: false
    }));
  };

  const handleResetAll = () => {
    setState(DEFAULT_STATE);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  return (
    <div
      className="min-h-screen flex flex-col bg-[#FDF8F2] text-[#2D1B0E]"
      data-active-page={state.activePage}
    >
      <TopNav
        activePage={state.activePage}
        onNavigate={navigateTo}
        onResetAll={handleResetAll}
        surveyCompleted={surveyCheck.valid}
      />

      <CheeringBear2D
        mood={cheerState.mood}
        title={cheerState.title}
        message={cheerState.message}
      />

      <div className="flex-1">
        {state.activePage === 1 && (
          <Page1Survey
            answers={state.surveyAnswers}
            onSelectAnswer={handleSelectSurveyAnswer}
            onSubmitSurvey={handleSubmitSurvey}
          />
        )}

        {state.activePage === 2 && (
          <Page2Knowledge
            surveyAnswers={state.surveyAnswers}
            onGoToSurvey={() => navigateTo(1)}
            onGoToQuiz={() => navigateTo(3)}
          />
        )}

        {state.activePage === 3 && (
          <Page3Quiz
            quizAnswers={state.quizAnswers}
            submitted={state.quizSubmitted}
            onSelectAnswer={handleSelectQuizAnswer}
            onSubmitQuiz={handleSubmitQuiz}
            onRetakeQuiz={handleRetakeQuiz}
            onBackToKnowledge={() => navigateTo(2)}
          />
        )}
      </div>

      <footer className="border-t border-[#E4D5C7] bg-[#FFFDF9] py-6 mt-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-[#6B4F3B]">
          <p>หมีโกโก้ AI · เว็บไซต์ความรู้พื้นฐานปัญญาประดิษฐ์แบบ Dynamic Content (3 หน้า)</p>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => navigateTo(1)}
              className="hover:text-[#2D1B0E] hover:underline cursor-pointer"
            >
              หน้า 1 แบบสอบถาม
            </button>
            <button
              type="button"
              onClick={() => navigateTo(2)}
              className="hover:text-[#2D1B0E] hover:underline cursor-pointer"
            >
              หน้า 2 คลังความรู้ AI
            </button>
            <button
              type="button"
              onClick={() => navigateTo(3)}
              className="hover:text-[#2D1B0E] hover:underline cursor-pointer"
            >
              หน้า 3 ข้อสอบ 15 ข้อ
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
