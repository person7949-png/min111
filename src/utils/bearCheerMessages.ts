import { INTEREST_LABELS, SurveyAnswers } from '../data/aiKnowledgeData';
import { PageNumber } from '../components/TopNav';

export type BearMood = 'cheer' | 'study' | 'excited' | 'celebrate';

export interface BearCheerState {
  mood: BearMood;
  title: string;
  message: string;
}

export const EXTRA_CHEER_QUOTES: string[] = [
  'ค่อยๆ อ่านไปทีละนิดนะ น้องหมีเป็นกำลังใจให้เสมอ!',
  'เก่งมากเลยที่เปิดใจเรียนรู้เรื่อง AI ในวันนี้!',
  'พักจิบน้ำสักนิด แล้วลุยต่อกับน้องหมีนะครับ!',
  'ทุกคำถามที่สงสัย คือก้าวแรกสู่ความเก่งด้าน AI นะ!',
  'น้องหมีเชื่อมั่นในตัวคุณ สู้ๆ ครับ!'
];

export function getBearCheerState(params: {
  activePage: PageNumber;
  surveyAnsweredCount: number;
  surveyTotalCount: number;
  surveyAnswers: SurveyAnswers;
  quizAnsweredCount: number;
  quizTotalCount: number;
  quizSubmitted: boolean;
  quizScore?: number;
  quizPassed?: boolean;
}): BearCheerState {
  const {
    activePage,
    surveyAnsweredCount,
    surveyTotalCount,
    surveyAnswers,
    quizAnsweredCount,
    quizTotalCount,
    quizSubmitted,
    quizScore = 0,
    quizPassed = false
  } = params;

  if (activePage === 1) {
    if (surveyAnsweredCount === 0) {
      return {
        mood: 'cheer',
        title: 'น้องหมีน้อยเชียร์อยู่!',
        message: 'มาเริ่มตอบแบบสอบถาม 7 ข้อกันเถอะ ไม่มีถูกหรือผิดนะ!'
      };
    }
    if (surveyAnsweredCount < surveyTotalCount) {
      const remaining = surveyTotalCount - surveyAnsweredCount;
      return {
        mood: 'cheer',
        title: `เยี่ยมเลย (${surveyAnsweredCount}/${surveyTotalCount} ข้อ)`,
        message: `อีกแค่ ${remaining} ข้อก็จะรู้ผลแนะนำ AI เฉพาะคุณแล้ว สู้ๆ!`
      };
    }
    return {
      mood: 'excited',
      title: 'ตอบครบ 7 ข้อแล้ว!',
      message: 'เก่งมาก! กดปุ่มส่งด้านล่างเพื่อน้องหมีพาไปดูความรู้ AI กันเลย!'
    };
  }

  if (activePage === 2) {
    const interest = surveyAnswers.interest;
    if (interest) {
      return {
        mood: 'study',
        title: 'อ่านคู่มือไปพร้อมกันนะ!',
        message: `น้องหมีคัดข้อมูลด้าน${INTEREST_LABELS[interest]}มาให้แล้ว ลองคัดลอก Prompt ไปเล่นดูได้นะ!`
      };
    }
    return {
      mood: 'study',
      title: 'ค่อยๆ อ่านทำความเข้าใจนะ!',
      message: 'อ่านจบแล้วอย่าลืมไปลองทำข้อสอบ 15 ข้อในหน้าที่ 3 เพื่อวัดความรู้กัน!'
    };
  }

  // Page 3
  if (quizSubmitted) {
    if (quizPassed) {
      return {
        mood: 'celebrate',
        title: `ไชโย! ได้ ${quizScore}/${quizTotalCount} คะแนน`,
        message: 'สุดยอดเลย! คุณเข้าใจพื้นฐาน AI อย่างแม่นยำ น้องหมีภูมิใจมาก!'
      };
    }
    return {
      mood: 'cheer',
      title: `ได้ ${quizScore}/${quizTotalCount} คะแนน`,
      message: 'ไม่เป็นไรนะ! ลองดูเฉลยด้านล่างหรือทบทวนหน้าที่ 2 แล้วมาลุยใหม่ได้เสมอ!'
    };
  }

  if (quizAnsweredCount === 0) {
    return {
      mood: 'cheer',
      title: 'สู้ๆ กับข้อสอบ 15 ข้อ!',
      message: 'คำถามอ้างอิงจากหน้าที่ 2 ทั้งหมดเลย ค่อยๆ คิดนะ น้องหมีเอาใจช่วย!'
    };
  }

  if (quizAnsweredCount < quizTotalCount) {
    const remaining = quizTotalCount - quizAnsweredCount;
    return {
      mood: 'cheer',
      title: `ทำไปแล้ว ${quizAnsweredCount}/${quizTotalCount} ข้อ`,
      message: `มาถูกทางแล้ว! เหลืออีก ${remaining} ข้อเท่านั้น สู้ต่อไปนะ!`
    };
  }

  return {
    mood: 'excited',
    title: 'ทำครบทั้ง 15 ข้อแล้ว!',
    message: 'เย้! พร้อมแล้วกดปุ่มส่งคำตอบเพื่อดูคะแนนและเฉลยได้เลย!'
  };
}
