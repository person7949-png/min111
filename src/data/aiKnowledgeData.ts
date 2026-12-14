export type InterestArea =
  | 'study'
  | 'image_design'
  | 'coding'
  | 'work_docs'
  | 'daily_life';

export type DeviceType = 'mobile' | 'desktop' | 'both';

export type ExperienceLevel = 'beginner' | 'intermediate' | 'regular';

export type GoalType = 'save_time' | 'creativity' | 'understand_deeply' | 'future_skill';

export type LearningStyle = 'step_by_step' | 'real_examples' | 'prompt_practice';

export type ConcernType = 'accuracy' | 'privacy' | 'difficulty' | 'copyright';

export type BudgetType = 'free_only' | 'freemium' | 'paid_ready';

export interface SurveyAnswers {
  interest?: InterestArea;
  device?: DeviceType;
  experience?: ExperienceLevel;
  goal?: GoalType;
  learningStyle?: LearningStyle;
  concern?: ConcernType;
  budget?: BudgetType;
}

export interface SurveyOption<T extends string = string> {
  value: T;
  label: string;
  description: string;
}

export interface SurveyQuestion<K extends keyof SurveyAnswers = keyof SurveyAnswers> {
  id: K;
  number: number;
  title: string;
  subtitle: string;
  options: SurveyOption<NonNullable<SurveyAnswers[K]>>[];
}

export const SURVEY_QUESTIONS: SurveyQuestion[] = [
  {
    id: 'interest',
    number: 1,
    title: 'คุณสนใจนำ AI ไปใช้งานด้านไหนมากที่สุด?',
    subtitle: 'เลือกด้านที่ตรงกับความสนใจหรืออยากลองใช้จริงมากที่สุดในตอนนี้',
    options: [
      {
        value: 'study',
        label: 'การเรียน การสรุปบทเรียน และหาข้อมูล',
        description: 'ช่วยย่อเนื้อหายาวๆ แปลภาษา อธิบายเรื่องยากให้เข้าใจง่าย'
      },
      {
        value: 'image_design',
        label: 'การสร้างรูปภาพ โปสเตอร์ และงานออกแบบ',
        description: 'วาดภาพประกอบจากข้อความ ทำสไลด์ ออกแบบสื่อนำเสนอ'
      },
      {
        value: 'coding',
        label: 'การเขียนโค้ด เว็บไซต์ และงานเทคโนโลยี',
        description: 'ช่วยเขียนโปรแกรม หาจุดผิดพลาด (Bug) และอธิบายโครงสร้างโค้ด'
      },
      {
        value: 'work_docs',
        label: 'การทำงานเอกสาร อีเมล และวางแผนธุรกิจ',
        description: 'ร่างเอกสาร สรุปการประชุม วิเคราะห์ตารางและข้อมูลงาน'
      },
      {
        value: 'daily_life',
        label: 'ชีวิตประจำวัน วางแผนเที่ยว และคิดไอเดียทั่วไป',
        description: 'จัดตารางเวลา คิดเมนูอาหาร วางแผนทริป และถามตอบเรื่องรอบตัว'
      }
    ]
  },
  {
    id: 'device',
    number: 2,
    title: 'ปกติคุณใช้อุปกรณ์ใดในการเรียนรู้และใช้งาน AI เป็นหลัก?',
    subtitle: 'ระบบจะคัดเลือกแอปหรือเว็บไซต์ที่เปิดใช้งานได้สะดวกที่สุดบนอุปกรณ์ของคุณ',
    options: [
      {
        value: 'mobile',
        label: 'มือถือสมาร์ตโฟน (iOS / Android)',
        description: 'เน้นแอปพลิเคชันที่เปิดใช้งานง่าย พิมพ์หรือสั่งงานด้วยเสียงได้ทุกที่'
      },
      {
        value: 'desktop',
        label: 'คอมพิวเตอร์ตั้งโต๊ะ หรือโน้ตบุ๊ก',
        description: 'เน้นเว็บแอปหน้าจอกว้าง เหมาะกับการทำงานเอกสาร เขียนโค้ด และดูข้อมูลละเอียด'
      },
      {
        value: 'both',
        label: 'ใช้ทั้งมือถือและคอมพิวเตอร์สลับกัน',
        description: 'ต้องการเครื่องมือที่ซิงค์ประวัติการคุยข้ามอุปกรณ์ได้ต่อเนื่อง'
      }
    ]
  },
  {
    id: 'experience',
    number: 3,
    title: 'พื้นฐานความเข้าใจเรื่อง AI ของคุณในตอนนี้อยู่ระดับใด?',
    subtitle: 'ไม่มีถูกหรือผิด เพื่อให้คู่มือปรับระดับคำอธิบายให้เหมาะกับคุณ',
    options: [
      {
        value: 'beginner',
        label: 'มือใหม่เริ่มต้น ยังไม่เคยใช้งานจริงจัง',
        description: 'อยากปูพื้นฐานตั้งแต่ AI คืออะไร และเริ่มลองใช้งานทีละขั้น'
      },
      {
        value: 'intermediate',
        label: 'เคยลองเล่นบ้าง แต่ยังไม่รู้เทคนิคใช้งานให้ได้ผลดี',
        description: 'อยากรู้วิธีเลือก AI ให้ถูกงานและเขียนคำสั่ง (Prompt) ให้แม่นยำขึ้น'
      },
      {
        value: 'regular',
        label: 'ใช้งานเป็นประจำ อยากจัดระบบความรู้และรู้ข้อควรระวังเชิงลึก',
        description: 'ต้องการเปรียบเทียบจุดเด่นของ AI แต่ละตัวและแนวทางใช้งานอย่างปลอดภัย'
      }
    ]
  },
  {
    id: 'goal',
    number: 4,
    title: 'เป้าหมายหลักที่คุณอยากให้ AI เข้ามาช่วยคืออะไร?',
    subtitle: 'เลือกสิ่งที่คุณคาดหวังว่าจะได้รับมากที่สุดจากการใช้ AI',
    options: [
      {
        value: 'save_time',
        label: 'ประหยัดเวลาและลดขั้นตอนงานซ้ำซาก',
        description: 'สรุปข้อมูลไว ร่างข้อความเร็ว เหลือเวลาไปทำงานสำคัญกว่า'
      },
      {
        value: 'creativity',
        label: 'ช่วยคิดไอเดียใหม่ๆ และต่อยอดความคิดสร้างสรรค์',
        description: 'ระดมสมอง สร้างภาพประกอบ หรือหาแนวทางนำเสนอที่ไม่ซ้ำใคร'
      },
      {
        value: 'understand_deeply',
        label: 'เป็นติวเตอร์ส่วนตัวอธิบายเรื่องยากให้เข้าใจง่าย',
        description: 'ถามคำถามได้ตลอด 24 ชั่วโมงและปรับคำอธิบายตามระดับความเข้าใจ'
      },
      {
        value: 'future_skill',
        label: 'พัฒนาทักษะดิจิทัลให้ทันยุคและพร้อมสำหรับการทำงาน',
        description: 'เข้าใจหลักการทำงานของ AI เพื่อใช้งานได้อย่างมั่นใจในระยะยาว'
      }
    ]
  },
  {
    id: 'learningStyle',
    number: 5,
    title: 'คุณชอบรูปแบบการอ่านคู่มือและเรียนรู้แบบไหนมากที่สุด?',
    subtitle: 'ระบบจะจัดลำดับคำแนะนำและตัวอย่างในหน้าถัดไปให้สอดคล้องกับสไตล์ของคุณ',
    options: [
      {
        value: 'step_by_step',
        label: 'คำอธิบายเป็นข้อๆ อ่านง่าย ไล่เรียงทีละขั้นตอน',
        description: 'เน้นความชัดเจนเป็นลำดับตั้งแต่เริ่มต้นจนใช้งานเป็น'
      },
      {
        value: 'real_examples',
        label: 'ดูตัวอย่างการใช้งานจริงและการเปรียบเทียบ',
        description: 'เห็นภาพชัดเจนว่างานแบบนี้ควรใช้เครื่องมือตัวไหนและได้ผลลัพธ์อย่างไร'
      },
      {
        value: 'prompt_practice',
        label: 'มีตัวอย่างคำสั่ง (Prompt) พร้อมคัดลอกไปทดลองใช้ทันที',
        description: 'ได้ประโยคตัวอย่างที่ปรับแต่งแล้วพร้อมนำไปพิมพ์ถาม AI ได้เลย'
      }
    ]
  },
  {
    id: 'concern',
    number: 6,
    title: 'ข้อกังวลหรือเรื่องที่อยากระมัดระวังเกี่ยวกับ AI มากที่สุดคือเรื่องใด?',
    subtitle: 'เราจะได้เน้นคำแนะนำด้านความปลอดภัยและข้อควรระวังให้ตรงจุดที่คุณสงสัย',
    options: [
      {
        value: 'accuracy',
        label: 'กลัว AI ตอบข้อมูลผิดหรือแต่งเรื่องขึ้นมาเอง (Hallucination)',
        description: 'อยากรู้วิธีตรวจสอบความถูกต้องและเลือก AI ที่อ้างอิงแหล่งที่มาได้'
      },
      {
        value: 'privacy',
        label: 'กังวลเรื่องความปลอดภัยของข้อมูลส่วนตัวและความลับ',
        description: 'อยากรู้ว่าข้อมูลแบบไหนไม่ควรพิมพ์ส่งให้ AI และตั้งค่าความเป็นส่วนตัวอย่างไร'
      },
      {
        value: 'difficulty',
        label: 'กลัวใช้งานยุ่งยาก เมนูภาษาอังกฤษเยอะ หรือตามไม่ทัน',
        description: 'อยากได้เครื่องมือที่รองรับภาษาไทยดีและเริ่มต้นใช้งานได้ทันที'
      },
      {
        value: 'copyright',
        label: 'กังวลเรื่องลิขสิทธิ์และการนำไปใช้ส่งงานหรือทำธุรกิจ',
        description: 'อยากรู้ขอบเขตการใช้งานอย่างมีจริยธรรมและถูกต้องตามกติกา'
      }
    ]
  },
  {
    id: 'budget',
    number: 7,
    title: 'คุณสะดวกเริ่มต้นใช้งาน AI ในรูปแบบค่าใช้จ่ายแบบไหน?',
    subtitle: 'ช่วยคัดกรองเครื่องมือที่เปิดให้ทดลองใช้ได้จริงตามงบประมาณของคุณ',
    options: [
      {
        value: 'free_only',
        label: 'เน้นใช้งานฟรี 100% ก่อน ยังไม่ต้องการเสียค่าใช้จ่าย',
        description: 'คัดเฉพาะ AI ที่มีเวอร์ชันฟรีคุณภาพดี ใช้งานได้เพียงพอต่อการเริ่มต้น'
      },
      {
        value: 'freemium',
        label: 'ใช้ฟรีเป็นหลัก แต่อาจอัปเกรดเพิ่มถ้าได้ใช้จริงจัง',
        description: 'ดูเครื่องมือที่เริ่มฟรีได้สบายและมีฟีเจอร์เสริมเมื่อต้องการ'
      },
      {
        value: 'paid_ready',
        label: 'พร้อมพิจารณาเครื่องมือเฉพาะทางที่มีค่าใช้จ่ายรายเดือน',
        description: 'เปิดรับเครื่องมือระดับมืออาชีพที่ให้ผลลัพธ์ละเอียดและคุณภาพสูง'
      }
    ]
  }
];

export interface AiConceptCard {
  id: string;
  title: string;
  summary: string;
  keyPoints: string[];
  example: string;
}

export const AI_BASICS_CONTENT = {
  definitionTitle: '1. ปัญญาประดิษฐ์ (AI) คืออะไร?',
  definitionLead:
    'ปัญญาประดิษฐ์ หรือ Artificial Intelligence (AI) คือเทคโนโลยีที่ทำให้คอมพิวเตอร์และซอฟต์แวร์สามารถ "เรียนรู้ วิเคราะห์ ตัดสินใจ และสร้างสรรค์คำตอบ" ได้คล้ายกับสติปัญญาของมนุษย์ แทนที่จะรอทำตามคำสั่งตายตัวเพียงอย่างเดียว',
  howItWorksTitle: 'AI ทำงานได้อย่างไร? (3 หัวใจหลัก)',
  howItWorksSteps: [
    {
      step: 'ขั้นที่ 1: ข้อมูลจำนวนมหาศาล (Data)',
      detail: 'AI ต้องฝึกฝนจากตัวอย่างจริง เช่น ข้อความ รูปภาพ เสียง หรือโค้ดจำนวนมาก ยิ่งข้อมูลมีคุณภาพ AI ยิ่งเข้าใจบริบทได้ดี'
    },
    {
      step: 'ขั้นที่ 2: การเรียนรู้ของเครื่อง (Machine Learning)',
      detail: 'ระบบจะค้นหารูปแบบ (Pattern) ความสัมพันธ์จากข้อมูลเหล่านั้นด้วยตัวเอง แล้วสร้างเป็น "โมเดล" ที่คาดเดาคำตอบได้อย่างแม่นยำ'
    },
    {
      step: 'ขั้นที่ 3: การสร้างเนื้อหาใหม่ (Generative AI)',
      detail: 'คือ AI ยุคใหม่ที่ไม่ได้แค่แยกแยะข้อมูล แต่สามารถ "สร้างสิ่งใหม่" จากคำสั่งภาษาคน (Prompt) เช่น แต่งบทความ วาดรูป หรือเขียนโปรแกรม'
    }
  ],
  comparisonRows: [
    {
      aspect: 'การทำงาน',
      traditional: 'ทำตามกฎที่โปรแกรมเมอร์เขียนไว้ตายตัว (Rule-based)',
      ai: 'เรียนรู้จากข้อมูลและปรับการตอบสนองตามบริบทใหม่ๆ ได้'
    },
    {
      aspect: 'การรับคำสั่ง',
      traditional: 'ต้องกดปุ่มหรือกรอกข้อมูลตามรูปแบบที่กำหนดเป๊ะๆ',
      ai: 'พิมพ์หรือพูดคุยด้วยภาษาธรรมชาติเหมือนคุยกับผู้ช่วย'
    },
    {
      aspect: 'ตัวอย่างใกล้ตัว',
      traditional: 'เครื่องคิดเลข โปรแกรมตั้งปลุก',
      ai: 'ระบบแนะนำคลิป/เพลง แชตบอตถามตอบ โปรแกรมแปลภาษาอัจฉริยะ'
    }
  ],
  typesTitle: '2. ประเภทของ AI ที่ควรรู้จัก',
  types: [
    {
      id: 'narrow-ai',
      title: 'Narrow AI (AI เฉพาะทาง)',
      summary: 'AI ที่ถูกออกแบบมาให้เก่งในงานเฉพาะด้าน และเป็น AI ทุกตัวที่เราใช้งานจริงในปัจจุบัน',
      keyPoints: [
        'ตัวอย่างเช่น ระบบสแกนใบหน้า, ระบบนำทางแผนที่, ระบบแนะนำสินค้า',
        'ทำงานเฉพาะทางได้รวดเร็วและแม่นยำกว่ามนุษย์ แต่ไม่สามารถคิดข้ามศาสตร์ได้เอง'
      ],
      example: 'ระบบแปลภาษาหรือตัวช่วยตรวจคำผิดในมือถือ'
    },
    {
      id: 'gen-ai',
      title: 'Generative AI (AI สายสร้างสรรค์)',
      summary: 'กลุ่มย่อยยอดนิยมของ Narrow AI ที่สามารถสร้างข้อความ ภาพ เสียง วิดีโอ และโค้ดขึ้นใหม่จาก Prompt',
      keyPoints: [
        'LLM (Large Language Model) เช่น ChatGPT, Gemini, Claude เชี่ยวชาญด้านภาษาและเหตุผล',
        'Image/Design AI เช่น Midjourney, Canva AI เชี่ยวชาญการสร้างและตกแต่งภาพ'
      ],
      example: 'การสั่งให้ AI สรุปบทเรียน 10 หน้าให้เหลือ 5 ข้อสำคัญภายใน 5 วินาที'
    },
    {
      id: 'agi',
      title: 'AGI (Artificial General Intelligence)',
      summary: 'AI ระดับอุดมคติที่สามารถคิด วิเคราะห์ และเรียนรู้ทุกเรื่องได้เทียบเท่าหรือเหนือกว่ามนุษย์',
      keyPoints: [
        'ในปัจจุบัน AGI ยังเป็นเพียงแนวคิดและงานวิจัย ยังไม่เกิดขึ้นจริงในเชิงพาณิชย์',
        'ช่วยเตือนให้เรารู้ว่า AI วันนี้ยังเป็น "เครื่องมือผู้ช่วย" ไม่ใช่สิ่งมีชีวิตที่มีจิตสำนึก'
      ],
      example: 'หุ่นยนต์หรือผู้ช่วยอัจฉริยะในภาพยนตร์ไซไฟที่ตัดสินใจได้ทุกเรื่องเอง'
    }
  ] as AiConceptCard[]
};

export interface ProsConsItem {
  id: string;
  title: string;
  description: string;
  relatedConcern?: ConcernType;
  actionTip: string;
}

export const AI_PROS: ProsConsItem[] = [
  {
    id: 'pro-speed',
    title: 'ทำงานรวดเร็วตลอด 24 ชั่วโมง',
    description: 'ช่วยสรุปเอกสาร ยกร่างอีเมล หรือตอบคำถามเบื้องต้นได้ในไม่กี่วินาทีโดยไม่เหน็ดเหนื่อย',
    actionTip: 'เหมาะกับการใช้ทำงานโครงร่างแรก (First Draft) เพื่อลดเวลาเริ่มต้น'
  },
  {
    id: 'pro-tutor',
    title: 'อธิบายเรื่องยากให้เข้าใจง่ายตามระดับผู้เรียน',
    description: 'สามารถขอให้ AI อธิบายเรื่องเดิมแบบเปรียบเทียบให้เด็กเข้าใจ หรืออธิบายเชิงลึกสำหรับคนทำงานได้',
    actionTip: 'ลองสั่งว่า "ช่วยอธิบายเรื่องนี้แบบเข้าใจง่าย พร้อมยกตัวอย่างในชีวิตประจำวัน"'
  },
  {
    id: 'pro-idea',
    title: 'ช่วยระดมสมองและต่อยอดความคิดสร้างสรรค์',
    description: 'เมื่อคิดไม่ออก AI ช่วยเสนอหัวข้อ โครงเรื่อง แนวทางออกแบบ หรือมุมมองที่เรานึกไม่ถึง',
    actionTip: 'ขอให้ AI เสนอทางเลือก 3–5 แบบ แล้วเราเป็นคนคัดเลือกและปรับแก้ให้ลงตัว'
  },
  {
    id: 'pro-data',
    title: 'จัดระเบียบข้อมูลจำนวนมากได้อย่างเป็นระบบ',
    description: 'ช่วยแปลงข้อความยาวๆ เป็นตารางเปรียบเทียบ รายการสิ่งที่ต้องทำ หรือสรุปประเด็นสำคัญได้แม่นยำ',
    actionTip: 'ระบุรูปแบบผลลัพธ์ที่ต้องการ เช่น "สรุปเป็นตาราง 3 คอลัมน์"'
  },
  {
    id: 'pro-accessibility',
    title: 'ลดกำแพงด้านภาษาและทักษะเฉพาะทาง',
    description: 'ช่วยให้ผู้เริ่มต้นสามารถแปลเอกสารต่างชาติ เรียนรู้การเขียนโค้ด หรือออกแบบภาพเบื้องต้นได้ง่ายขึ้น',
    actionTip: 'ใช้ AI เป็นผู้ช่วยสอนทีละขั้น ไม่ใช่แค่คัดลอกผลลัพธ์โดยไม่อ่าน'
  }
];

export const AI_CONS: ProsConsItem[] = [
  {
    id: 'con-hallucination',
    title: 'อาจแต่งข้อมูลเท็จหรือตอบมั่นใจทั้งที่ผิด (Hallucination)',
    description: 'AI ทำงานโดยคาดเดาคำที่น่าจะเหมาะสมที่สุด จึงอาจสร้างตัวเลข ชื่อกฎหมาย หรือแหล่งอ้างอิงที่ไม่มีอยู่จริงได้',
    relatedConcern: 'accuracy',
    actionTip: 'ต้องตรวจสอบข้อเท็จจริงสำคัญจากแหล่งข้อมูลที่เชื่อถือได้ก่อนนำไปใช้งานเสมอ'
  },
  {
    id: 'con-privacy',
    title: 'ความเสี่ยงด้านข้อมูลส่วนตัวและความลับองค์กร',
    description: 'ข้อมูลที่พิมพ์ลงในระบบ AI สาธารณะบางตัวอาจถูกนำไปใช้ปรับปรุงโมเดลหรือจัดเก็บบนเซิร์ฟเวอร์ภายนอก',
    relatedConcern: 'privacy',
    actionTip: 'ห้ามกรอกรหัสผ่าน เลขบัตรประชาชน ข้อมูลลูกค้า หรือความลับบริษัทลงใน AI สาธารณะ'
  },
  {
    id: 'con-copyright',
    title: 'ประเด็นด้านลิขสิทธิ์และการอ้างอิงผลงาน',
    description: 'ข้อความหรือภาพที่ AI สร้างอาจมีลักษณะคล้ายคลึงงานต้นฉบับ และบางสถานศึกษาหรือองค์กรมีกติกาห้ามใช้โดยไม่เปิดเผย',
    relatedConcern: 'copyright',
    actionTip: 'ใช้เป็นเครื่องมือช่วยร่างและอ้างอิงอย่างโปร่งใส ปรับแก้ด้วยความรู้ของตัวเองเสมอ'
  },
  {
    id: 'con-bias',
    title: 'อาจติดอคติจากข้อมูลที่ใช้ฝึกฝน (Data Bias)',
    description: 'หากข้อมูลในอดีตมีความลำเอียงด้านวัฒนธรรม ภาษา หรือมุมมอง AI ก็อาจสะท้อนอคตินั้นออกมาในคำตอบได้',
    relatedConcern: 'accuracy',
    actionTip: 'อ่านทบทวนคำตอบด้วยวิจารณญาณและมุมมองที่หลากหลายก่อนเผยแพร่'
  },
  {
    id: 'con-overreliance',
    title: 'เสี่ยงต่อการพึ่งพา AI จนขาดทักษะการคิดวิเคราะห์',
    description: 'หากคัดลอกคำตอบมาใช้ทันทีโดยไม่ทำความเข้าใจ อาจทำให้ผู้เรียนไม่ได้ฝึกการคิดและแก้ปัญหาด้วยตนเอง',
    relatedConcern: 'difficulty',
    actionTip: 'ใช้หลัก "คนนำทาง AI" คือตั้งคำถาม ตรวจสอบ และปรับปรุงคำตอบด้วยตัวเองทุกครั้ง'
  }
];

export interface AiTool {
  id: string;
  name: string;
  provider: string;
  tagline: string;
  description: string;
  categories: InterestArea[];
  devices: ('mobile' | 'desktop')[];
  mobileAppInfo: string;
  desktopWebInfo: string;
  pricingTier: 'free_friendly' | 'freemium' | 'paid_pro';
  pricingLabel: string;
  thaiSupport: 'ดีมาก' | 'ดี' | 'ปานกลาง (เน้นอังกฤษ)';
  strengths: string[];
  howToStartSteps: string[];
  samplePrompts: Record<InterestArea, string>;
  officialUrl: string;
}

export const POPULAR_AI_TOOLS: AiTool[] = [
  {
    id: 'chatgpt',
    name: 'ChatGPT',
    provider: 'OpenAI',
    tagline: 'ผู้ช่วยสนทนาอเนกประสงค์ที่ได้รับความนิยมสูงที่สุด',
    description:
      'เด่นเรื่องการถาม-ตอบภาษาธรรมชาติ สรุปเนื้อหา เขียนบทความ ช่วยคิดไอเดีย วิเคราะห์ไฟล์เอกสาร และช่วยเขียนโค้ด มีทั้งโหมดพิมพ์และคุยด้วยเสียงภาษาไทย',
    categories: ['study', 'work_docs', 'coding', 'daily_life'],
    devices: ['mobile', 'desktop'],
    mobileAppInfo: 'ดาวน์โหลดแอป ChatGPT บน iOS/Android รองรับโหมดพูดคุยด้วยเสียงภาษาไทย',
    desktopWebInfo: 'เข้าใช้งานผ่านเว็บ chatgpt.com หน้าจอกว้าง เหมาะกับการอัปโหลดเอกสารและเขียนโค้ด',
    pricingTier: 'free_friendly',
    pricingLabel: 'ใช้งานฟรีได้ (มีแพ็กเกจ Plus เสริม)',
    thaiSupport: 'ดีมาก',
    strengths: [
      'สื่อสารภาษาไทยเป็นธรรมชาติ เข้าใจบริบทคำถามต่อเนื่องได้ดี',
      'รองรับการแนบไฟล์ PDF, รูปภาพ และคุยด้วยเสียงบนมือถือ'
    ],
    howToStartSteps: [
      'เปิดแอป ChatGPT บนมือถือ หรือเข้าเว็บไซต์ chatgpt.com บนคอมพิวเตอร์',
      'สมัคร/เข้าสู่ระบบด้วยบัญชี Google หรืออีเมลฟรี',
      'พิมพ์คำสั่งในช่องแชตด้านล่าง เช่น ระบุสิ่งที่ต้องการให้ช่วยและรูปแบบคำตอบ',
      'หากคำตอบยาวหรือยังไม่ตรงใจ สามารถพิมพ์บอกให้ปรับแก้ต่อในแชตเดิมได้เลย'
    ],
    samplePrompts: {
      study: 'ช่วยสรุปเรื่องระบบสุริยะเป็น 5 ข้อสั้นๆ สำหรับนักเรียนมัธยม พร้อมคำถามทบทวน 3 ข้อ',
      image_design: 'ช่วยคิดคอนเซปต์และคำบรรยายภาพ (Prompt) สำหรับโปสเตอร์ร้านกาแฟโทนอบอุ่น',
      coding: 'ช่วยเขียนโค้ด HTML และ JavaScript สร้างปุ่มนับคะแนนอย่างง่าย พร้อมอธิบายทีละบรรทัด',
      work_docs: 'ช่วยร่างอีเมลภาษาไทยขอเลื่อนนัดประชุมอย่างสุภาพ กระชับ และเป็นมืออาชีพ',
      daily_life: 'มีไข่ไก่ มะเขือเทศ และข้าวสวยในตู้เย็น ช่วยคิด 3 เมนูทำง่ายภายใน 15 นาที'
    },
    officialUrl: 'https://chatgpt.com'
  },
  {
    id: 'gemini',
    name: 'Google Gemini',
    provider: 'Google',
    tagline: 'AI จาก Google ที่เชื่อมโยงข้อมูลและบริการ Google ได้คล่องตัว',
    description:
      'เก่งเรื่องการสรุปบทความ ค้นคว้าข้อมูลประกอบ วิดีโอ YouTube เอกสาร Google Docs/Gmail และเข้าใจภาษาไทยได้ดีมาก ใช้งานผ่านบัญชี Google ได้ทันที',
    categories: ['study', 'work_docs', 'daily_life', 'coding'],
    devices: ['mobile', 'desktop'],
    mobileAppInfo: 'ใช้แอป Gemini (Android/iOS) หรือผ่านแอป Google บนมือถือได้ทันที',
    desktopWebInfo: 'เปิดเว็บ gemini.google.com ล็อกอินด้วย Gmail และส่งออกคำตอบไป Google Docs ได้ในคลิกเดียว',
    pricingTier: 'free_friendly',
    pricingLabel: 'ใช้งานฟรีได้ (มีแพ็กเกจ Advanced เสริม)',
    thaiSupport: 'ดีมาก',
    strengths: [
      'ไม่ต้องสมัครบัญชีใหม่ ใช้บัญชี Gmail ที่มีอยู่เข้าใช้งานได้ทันที',
      'เชื่อมต่อกับ Google Workspace, แผนที่ และการค้นหาข้อมูลล่าสุดได้สะดวก'
    ],
    howToStartSteps: [
      'เปิดเว็บ gemini.google.com หรือแอป Gemini บนมือถือ',
      'เข้าสู่ระบบด้วยบัญชี Google (Gmail) ที่ใช้งานอยู่',
      'พิมพ์คำถาม หรือกดปุ่มไมโครโฟน/แนบรูปภาพเพื่อถามเกี่ยวกับสิ่งที่เห็น',
      'กดปุ่มคัดลอก หรือส่งออกข้อความไปยัง Google Docs ได้ทันที'
    ],
    samplePrompts: {
      study: 'ช่วยอธิบายความแตกต่างระหว่าง Machine Learning กับ Deep Learning แบบเปรียบเทียบง่ายๆ',
      image_design: 'ช่วยออกแบบโครงสร้างสไลด์นำเสนอ 5 หน้า หัวข้อการลดขยะพลาสติกในโรงเรียน',
      coding: 'ช่วยตรวจโค้ด JavaScript นี้ว่าทำไมไม่แสดงผลลัพธ์ และแนะนำวิธีแก้ที่เข้าใจง่าย',
      work_docs: 'ช่วยสรุปบันทึกการประชุมต่อไปนี้เป็นรายการงานที่ต้องทำ (Action Items) แยกตามผู้รับผิดชอบ',
      daily_life: 'ช่วยวางแผนเที่ยวเชียงใหม่ 2 วัน 1 คืน แบบเดินทางสะดวกและไม่เหนื่อยเกินไป'
    },
    officialUrl: 'https://gemini.google.com'
  },
  {
    id: 'claude',
    name: 'Claude',
    provider: 'Anthropic',
    tagline: 'AI ที่ขึ้นชื่อเรื่องงานเขียนที่เป็นธรรมชาติและการเขียนโค้ดละเอียด',
    description:
      'โดดเด่นด้านการอ่านวิเคราะห์เอกสารยาวๆ การเรียบเรียงภาษาที่สละสลวย และการเขียนโค้ดพร้อมแสดงตัวอย่างหน้าต่างผลลัพธ์ (Artifacts) ได้ชัดเจน',
    categories: ['coding', 'work_docs', 'study'],
    devices: ['mobile', 'desktop'],
    mobileAppInfo: 'มีแอป Claude บน iOS และ Android สำหรับถามตอบและอัปโหลดไฟล์ระหว่างเดินทาง',
    desktopWebInfo: 'เว็บ claude.ai เหมาะมากบนคอมพิวเตอร์สำหรับอ่านเอกสารยาวและดูโค้ดแบบแยกหน้าต่าง',
    pricingTier: 'freemium',
    pricingLabel: 'มีโควตาใช้งานฟรีรายวัน (มีแพ็กเกจ Pro)',
    thaiSupport: 'ดี',
    strengths: [
      'เรียบเรียงบทความและสรุปเนื้อหายาวๆ ได้เป็นระบบ อ่านลื่นเหมือนคนเขียน',
      'เขียนโค้ดและอธิบายเหตุผลเชิงโครงสร้างได้อย่างละเอียด'
    ],
    howToStartSteps: [
      'เข้าไปที่ claude.ai หรือโหลดแอป Claude บนมือถือ',
      'ยืนยันอีเมลและเบอร์โทรศัพท์เพื่อเปิดบัญชีใช้งานฟรี',
      'อัปโหลดไฟล์ PDF หรือวางข้อความที่ต้องการวิเคราะห์ลงในกล่องข้อความ',
      'สั่งให้สรุป ปรับโทนภาษา หรือสร้างตัวอย่างโค้ดตามต้องการ'
    ],
    samplePrompts: {
      study: 'ช่วยสรุปเอกสารบทความวิชาการนี้เป็น 3 ย่อหน้า อ่านเข้าใจง่ายสำหรับผู้เริ่มต้น',
      image_design: 'ช่วยเขียนบรีฟงานออกแบบโลโก้ร้านเบเกอรี่โทนสีน้ำตาลอบอุ่น 3 แนวทาง',
      coding: 'ช่วยสร้างเว็บแบบฟอร์มลงทะเบียนด้วย HTML/CSS/JS ที่ตรวจสอบช่องว่างก่อนกดส่ง',
      work_docs: 'ช่วยปรับปรุงข้อความประกาศภายในองค์กรให้ฟังดูเป็นมิตร ชัดเจน และอ่านง่ายขึ้น',
      daily_life: 'ช่วยจัดโครงสร้างสมุดบันทึกประจำวัน (Journal) เพื่อทบทวนเป้าหมายรายสัปดาห์'
    },
    officialUrl: 'https://claude.ai'
  },
  {
    id: 'canva-ai',
    name: 'Canva Magic Studio',
    provider: 'Canva',
    tagline: 'เครื่องมือออกแบบกราฟิกและสร้างภาพ AI ที่ใช้งานง่ายสุดสำหรับทุกคน',
    description:
      'รวมฟีเจอร์ AI ไว้ในโปรแกรมแต่งภาพที่คุ้นเคย เช่น สร้างภาพจากข้อความ ลบพื้นหลัง แก้ไขจุดในรูป และช่วยจัดหน้าสไลด์อัตโนมัติ',
    categories: ['image_design', 'work_docs', 'study', 'daily_life'],
    devices: ['mobile', 'desktop'],
    mobileAppInfo: 'แอป Canva บนมือถือแต่งภาพ ทำสตอรี่ และสั่งสร้างภาพ AI ได้สะดวก',
    desktopWebInfo: 'เว็บ canva.com ใช้งานบนคอมพิวเตอร์ลากวางองค์ประกอบและจัดสไลด์ได้แม่นยำกว่า',
    pricingTier: 'free_friendly',
    pricingLabel: 'มีโควตาฟรีให้ลองใช้ (ฟีเจอร์ Pro เสียรายเดือน)',
    thaiSupport: 'ดีมาก',
    strengths: [
      'เมนูภาษาไทยเต็มรูปแบบ เหมาะสำหรับมือใหม่ที่ไม่ถนัดซอฟต์แวร์ออกแบบซับซ้อน',
      'สร้างภาพเสร็จแล้วนำมาใส่ตัวอักษรทำโปสเตอร์หรือสไลด์ต่อได้ในหน้าเดียว'
    ],
    howToStartSteps: [
      'เข้าแอป Canva บนมือถือ หรือเว็บไซต์ canva.com บนคอมพิวเตอร์',
      'เลือกเทมเพลตที่ต้องการ เช่น งานนำเสนอ โปสเตอร์ หรือโพสต์โซเชียล',
      'เปิดเมนู "แอป (Apps)" แล้วเลือก "Magic Media" เพื่อพิมพ์คำสั่งสร้างภาพ',
      'เลือกภาพที่ชอบมาวางลงในงาน และกดดาวน์โหลดเป็นไฟล์ PNG หรือ PDF'
    ],
    samplePrompts: {
      study: 'ภาพประกอบสไตล์การ์ตูนสีน้ำตาลอบอุ่น หมีน้อยกำลังอ่านหนังสือวิทยาศาสตร์',
      image_design: 'ภาพวาดดิจิทัลสไตล์มินิมอล แก้วกาแฟร้อนบนโต๊ะไม้ แสงเช้าอบอุ่น โทนสีครีมน้ำตาล',
      coding: 'ไอคอนแนวแฟลตดีไซน์รูปโน้ตบุ๊กและฟันเฟือง สีเอิร์ธโทน สำหรับหน้าปกสไลด์',
      work_docs: 'ภาพพื้นหลังสไลด์นำเสนอธุรกิจ โทนสีเบจเรียบหรู ดูสะอาดตา ไม่มีตัวอักษร',
      daily_life: 'การ์ดอวยพรวันเกิดน่ารักๆ ลายลูกหมีถือลูกโป่ง สีพาสเทลอบอุ่น'
    },
    officialUrl: 'https://www.canva.com'
  },
  {
    id: 'perplexity',
    name: 'Perplexity AI',
    provider: 'Perplexity',
    tagline: 'เครื่องมือค้นหาข้อมูลด้วย AI ที่แนบลิงก์แหล่งอ้างอิงให้ทุกคำตอบ',
    description:
      'ผสานพลังของเสิร์ชเอนจินเข้ากับ AI เวลาตอบคำถามจะค้นหาจากเว็บจริงและใส่ตัวเลขแหล่งอ้างอิงกำกับ ช่วยลดปัญหา AI แต่งเรื่องมั่วได้ดี',
    categories: ['study', 'work_docs', 'daily_life'],
    devices: ['mobile', 'desktop'],
    mobileAppInfo: 'มีแอป Perplexity บนมือถือ ใช้ค้นหาข้อมูลด่วนแทนการเปิดหลายแท็บได้สะดวก',
    desktopWebInfo: 'เว็บ perplexity.ai อ่านคำตอบคู่กับลิงก์แหล่งอ้างอิงด้านข้างได้ชัดเจนบนจอคอม',
    pricingTier: 'free_friendly',
    pricingLabel: 'ค้นหาพื้นฐานฟรีไม่จำกัด (มี Pro สำหรับค้นหาเชิงลึก)',
    thaiSupport: 'ดี',
    strengths: [
      'มีลิงก์แหล่งที่มาให้กดตรวจสอบความถูกต้องได้ทันที ลดความเสี่ยงข้อมูลผิด',
      'สรุปคำตอบจากหลายเว็บไซต์มารวมเป็นคำอธิบายเดียว ประหยัดเวลาคลิกเปิดหลายหน้า'
    ],
    howToStartSteps: [
      'เข้าเว็บ perplexity.ai หรือเปิดแอป Perplexity บนมือถือ (เริ่มถามได้ทันที)',
      'พิมพ์คำถามที่ต้องการค้นหาข้อมูลจริง เช่น ข่าวเทคโนโลยี สถิติ หรือคำอธิบายวิชาการ',
      'อ่านคำตอบพร้อมสังเกตตัวเลข [1], [2] ที่ท้ายประโยค',
      'คลิกที่แหล่งอ้างอิงด้านบนหรือด้านข้างเพื่อเช็กต้นฉบับให้มั่นใจก่อนนำไปใช้'
    ],
    samplePrompts: {
      study: 'สรุปประวัติความเป็นมาของปัญญาประดิษฐ์ตั้งแต่ยุคเริ่มต้นจนถึงปัจจุบัน พร้อมแหล่งอ้างอิง',
      image_design: 'เทรนด์สีการออกแบบกราฟิกปี 2026 ที่กำลังได้รับความนิยมมีอะไรบ้าง',
      coding: 'เปรียบเทียบข้อดีข้อเสียระหว่าง React กับ Vue สำหรับผู้เริ่มต้นทำเว็บ',
      work_docs: 'แนวทางปฏิบัติเรื่อง PDPA ในไทยสำหรับการใช้เครื่องมือ AI ในสำนักงาน',
      daily_life: 'เปรียบเทียบข้อดีข้อเสียของสมาร์ตโฟนระดับกลางรุ่นยอดนิยมในปีนี้'
    },
    officialUrl: 'https://www.perplexity.ai'
  },
  {
    id: 'copilot',
    name: 'Microsoft Copilot',
    provider: 'Microsoft',
    tagline: 'ผู้ช่วย AI ที่ฟรี ฟีเจอร์ครบ และสร้างรูปภาพด้วย DALL-E ได้ฟรี',
    description:
      'ใช้งานได้ฟรีทั้งการถาม-ตอบ ค้นหาข้อมูลเว็บ และจุดเด่นคือสามารถพิมพ์สั่งสร้างรูปภาพคุณภาพดีได้ฟรีผ่านบัญชี Microsoft หรือใช้งานบนเบราว์เซอร์ Edge',
    categories: ['work_docs', 'image_design', 'study', 'daily_life'],
    devices: ['mobile', 'desktop'],
    mobileAppInfo: 'แอป Microsoft Copilot บน iOS/Android คุยและสร้างรูปภาพฟรีได้บนมือถือ',
    desktopWebInfo: 'เว็บ copilot.microsoft.com หรือแถบด้านข้างใน Microsoft Edge บน Windows/Mac',
    pricingTier: 'free_friendly',
    pricingLabel: 'ใช้งานฟรี (มีแพ็กเกจ Pro เชื่อม Office)',
    thaiSupport: 'ดี',
    strengths: [
      'สร้างรูปภาพจากข้อความได้ฟรีในตัวเดียวกับแชตบอต',
      'เหมาะกับคนที่ทำงานในระบบ Windows และ Microsoft Office อยู่แล้ว'
    ],
    howToStartSteps: [
      'เปิดเว็บ copilot.microsoft.com หรือโหลดแอป Copilot บนมือถือ',
      'ลงชื่อเข้าใช้ด้วยบัญชี Microsoft (Hotmail/Outlook) เพื่อบันทึกประวัติและสร้างรูปภาพ',
      'พิมพ์คำถามทั่วไป หรือขึ้นต้นด้วย "ช่วยสร้างภาพ..." เพื่อทดลองสร้างรูปภาพ',
      'กดดาวน์โหลดภาพหรือคัดลอกข้อความไปใช้งานใน Word/PowerPoint'
    ],
    samplePrompts: {
      study: 'ช่วยสรุปคำศัพท์ภาษาอังกฤษพื้นฐานเกี่ยวกับเทคโนโลยี 15 คำ พร้อมคำอ่านและตัวอย่างประโยค',
      image_design: 'ช่วยสร้างภาพหมีสีน้ำตาลใส่แว่นตานั่งทำงานหน้าโน้ตบุ๊ก สไตล์ภาพวาดสีน้ำอบอุ่น',
      coding: 'ช่วยอธิบายคำสั่ง SQL พื้นฐาน SELECT, WHERE, ORDER BY พร้อมตัวอย่างตารางนักเรียน',
      work_docs: 'ช่วยคิดสูตร Excel สำหรับคำนวณเกรดเฉลี่ยและนับจำนวนผู้ผ่านเกณฑ์',
      daily_life: 'ช่วยจัดตารางออกกำลังกายที่บ้านวันละ 20 นาที สำหรับคนไม่เคยออกกำลังกาย'
    },
    officialUrl: 'https://copilot.microsoft.com'
  },
  {
    id: 'midjourney',
    name: 'Midjourney',
    provider: 'Midjourney',
    tagline: 'AI สร้างภาพศิลปะระดับมืออาชีพที่มีรายละเอียดและความสวยงามสูง',
    description:
      'ได้รับความนิยมอย่างมากในสายงานกราฟิก โฆษณา และศิลปินดิจิทัล ให้แสงเงา องค์ประกอบ และพื้นผิวภาพที่ประณีตมาก',
    categories: ['image_design'],
    devices: ['desktop', 'mobile'],
    mobileAppInfo: 'ใช้งานผ่านเว็บเบราว์เซอร์มือถือหรือ Discord ได้ แต่ดูรายละเอียดภาพบนคอมชัดกว่า',
    desktopWebInfo: 'ใช้งานบนเว็บ midjourney.com บนคอมพิวเตอร์ ควบคุมอัตราส่วนและสไตล์ภาพได้สะดวกมาก',
    pricingTier: 'paid_pro',
    pricingLabel: 'แบบชำระเงินรายเดือน (ไม่มีแพ็กเกจฟรี)',
    thaiSupport: 'ปานกลาง (เน้นอังกฤษ)',
    strengths: [
      'คุณภาพความละเอียด แสงเงา และอารมณ์ภาพสวยงามระดับงานเชิงพาณิชย์',
      'ปรับแต่งสไตล์ สีสัน และสัดส่วนภาพได้ยืดหยุ่นสูง'
    ],
    howToStartSteps: [
      'เข้าเว็บไซต์ midjourney.com และสมัครสมาชิกแพ็กเกจรายเดือนที่ต้องการ',
      'พิมพ์คำอธิบายภาพ (Prompt) เป็นภาษาอังกฤษในช่อง Create',
      'กำหนดอัตราส่วนภาพ เช่น --ar 16:9 (แนวนอน) หรือ --ar 1:1 (สี่เหลี่ยมจัตุรัส)',
      'เลือกภาพที่ชอบจาก 4 ตัวเลือกเพื่อขยายความละเอียด (Upscale) และบันทึกใช้งาน'
    ],
    samplePrompts: {
      study: 'Cute brown bear professor pointing at science diagram, flat vector storybook art --ar 4:3',
      image_design: 'Cozy wooden cafe interior, warm morning sunlight, soft cream and brown palette --ar 16:9',
      coding: 'Isometric minimal desk setup with laptop and warm lamp, clean vector illustration --ar 4:3',
      work_docs: 'Minimalist corporate presentation backdrop, warm beige paper texture --ar 16:9',
      daily_life: 'Adorable brown bear holding a cup of cocoa, cozy sweater, warm pastel art --ar 1:1'
    },
    officialUrl: 'https://www.midjourney.com'
  },
  {
    id: 'github-copilot',
    name: 'GitHub Copilot',
    provider: 'GitHub / Microsoft',
    tagline: 'ผู้ช่วยเขียนโค้ดอัจฉริยะที่ฝังตัวอยู่ในโปรแกรมเขียนโค้ดโดยตรง',
    description:
      'ช่วยเติมโค้ดอัตโนมัติ แนะนำฟังก์ชัน และช่วยแก้บั๊กภายในโปรแกรมอย่าง VS Code ทำให้เขียนโปรแกรมได้เร็วขึ้นมาก',
    categories: ['coding'],
    devices: ['desktop'],
    mobileAppInfo: 'ไม่เหมาะกับมือถือ เน้นใช้งานบนคอมพิวเตอร์ร่วมกับโปรแกรมเขียนโค้ด',
    desktopWebInfo: 'ติดตั้งเป็นส่วนเสริมใน VS Code บนคอมพิวเตอร์และโน้ตบุ๊ก (มีแผนฟรีสำหรับนักเรียน/ผู้เริ่มต้น)',
    pricingTier: 'freemium',
    pricingLabel: 'มีแพ็กเกจ Free จำกัดโควตา (ฟรีเต็มรูปแบบสำหรับนักเรียนที่ยืนยันสิทธิ์)',
    thaiSupport: 'ดี',
    strengths: [
      'เข้าใจไฟล์โค้ดทั้งโปรเจกต์ ช่วยแนะนำโค้ดต่อได้ทันทีขณะพิมพ์',
      'มีหน้าต่าง Chat ให้ถามความหมายของโค้ดหรือขอสร้าง Unit Test ได้ทันที'
    ],
    howToStartSteps: [
      'ติดตั้งโปรแกรม Visual Studio Code (VS Code) บนคอมพิวเตอร์',
      'สมัครบัญชี GitHub แล้วเปิดใช้งานสิทธิ์ GitHub Copilot Free',
      'ติดตั้งส่วนเสริม (Extension) ชื่อ GitHub Copilot ใน VS Code',
      'พิมพ์คอมเมนต์อธิบายสิ่งที่อยากให้โค้ดทำ หรือเปิด Copilot Chat เพื่อถามคำแนะนำ'
    ],
    samplePrompts: {
      study: 'อธิบายการทำงานของฟังก์ชันวนลูป map และ filter ใน JavaScript พร้อมตัวอย่าง',
      image_design: 'เขียน CSS Flexbox และ Grid ให้การ์ดแสดงผลเรียงสวยทั้งบนมือถือและคอมพิวเตอร์',
      coding: 'ช่วยเขียนฟังก์ชัน JavaScript กรองรายการ AI ตามประเภทอุปกรณ์และเรียงลำดับตามคะแนน',
      work_docs: 'ช่วยเขียนสคริปต์แปลงข้อมูล JSON เป็นตารางสรุปสำหรับแสดงผลบนหน้าเว็บ',
      daily_life: 'ช่วยสร้างเว็บแอปจดบันทึกรายรับรายจ่ายอย่างง่ายด้วย localStorage'
    },
    officialUrl: 'https://github.com/features/copilot'
  },
  {
    id: 'notebooklm',
    name: 'Google NotebookLM',
    provider: 'Google',
    tagline: 'สมุดโน้ต AI อัจฉริยะที่สรุปจากเอกสารของคุณเองพร้อมอ้างอิงหน้าตรงเป๊ะ',
    description:
      'เหมาะมากสำหรับนักเรียน นักศึกษา และคนทำงานเอกสาร เพียงอัปโหลดไฟล์ PDF สไลด์ หรือลิงก์ YouTube แล้วถามคำถาม ระบบจะตอบจากแหล่งข้อมูลที่คุณใส่เท่านั้น พร้อมสร้างไฟล์เสียงสรุปบทเรียน (Audio Overview) ได้ด้วย',
    categories: ['study', 'work_docs'],
    devices: ['desktop', 'mobile'],
    mobileAppInfo: 'มีแอป NotebookLM บน iOS/Android หรือเปิดผ่านเบราว์เซอร์เพื่อฟังสรุปเสียงระหว่างเดินทาง',
    desktopWebInfo: 'เปิดเว็บ notebooklm.google.com บนคอมพิวเตอร์ อัปโหลดหลายไฟล์และอ่านเทียบกับแหล่งอ้างอิงได้ชัดเจน',
    pricingTier: 'free_friendly',
    pricingLabel: 'ใช้งานฟรีได้เต็มประสิทธิภาพด้วยบัญชี Google',
    thaiSupport: 'ดีมาก',
    strengths: [
      'ตอบคำถามจากเอกสารที่ผู้ใช้อัปโหลดเป็นหลัก ช่วยลดปัญหา AI แต่งเรื่องมั่วได้มาก',
      'คลิกตัวเลขท้ายประโยคเพื่อกระโดดไปดูข้อความต้นฉบับในไฟล์ PDF ได้ทันที'
    ],
    howToStartSteps: [
      'เข้าเว็บไซต์ notebooklm.google.com หรือแอป NotebookLM แล้วล็อกอินด้วย Gmail',
      'กดปุ่ม "สร้างสมุดบันทึกใหม่ (Create new)"',
      'อัปโหลดไฟล์ PDF ชีทเรียน เอกสารงาน หรือวางลิงก์วิดีโอ YouTube ที่ต้องการศึกษา',
      'พิมพ์คำถามในช่องแชตด้านล่าง หรือกดสร้างคู่มือสรุปบทเรียนและไฟล์เสียงอัตโนมัติ'
    ],
    samplePrompts: {
      study: 'ช่วยสรุปประเด็นสำคัญจากเอกสารนี้เป็น 5 หัวข้อ พร้อมทำแฟลชการ์ดคำถาม-คำตอบ 5 ข้อ',
      image_design: 'ช่วยดึงจุดเด่นของแบรนด์จากไฟล์บรีฟนี้ เพื่อนำไปเขียนเป็นแนวทางออกแบบโปสเตอร์',
      coding: 'ช่วยสรุปขั้นตอนการติดตั้งและคำสั่งสำคัญจากเอกสารคู่มือนี้อย่างเป็นลำดับขั้น',
      work_docs: 'ช่วยเปรียบเทียบความแตกต่างระหว่างรายงาน 2 ฉบับที่อัปโหลด และสรุปข้อเสนอแนะผู้บริหาร',
      daily_life: 'ช่วยสรุปเนื้อหาจากบทความคู่มือสุขภาพนี้เป็นเช็กลิสต์ที่ทำตามได้ทุกวัน'
    },
    officialUrl: 'https://notebooklm.google.com'
  },
  {
    id: 'suno',
    name: 'Suno AI',
    provider: 'Suno',
    tagline: 'AI แต่งเพลงและสร้างเสียงร้องสมจริงจากข้อความภายในไม่กี่วินาที',
    description:
      'ช่วยให้คนทั่วไปที่ไม่มีพื้นฐานดนตรีสามารถสร้างเพลงประกอบคลิป เพลงประกอบงานนำเสนอ หรือเพลงน่ารักๆ ได้ เพียงพิมพ์แนวเพลงและเนื้อร้องที่ต้องการ (รองรับเนื้อร้องภาษาไทยด้วย)',
    categories: ['image_design', 'daily_life'],
    devices: ['desktop', 'mobile'],
    mobileAppInfo: 'ใช้งานผ่านแอป Suno บนมือถือหรือเว็บเบราว์เซอร์ เพื่อลองฟังและสร้างเพลงได้ทันที',
    desktopWebInfo: 'เปิดเว็บ suno.com บนคอมพิวเตอร์ จัดการคลังเพลง แต่งเนื้อร้องเอง และดาวน์โหลดไฟล์เสียงได้สะดวก',
    pricingTier: 'freemium',
    pricingLabel: 'มีเครดิตฟรีทุกวัน (แพ็กเกจเสียเงินสำหรับใช้งานเชิงพาณิชย์)',
    thaiSupport: 'ดี',
    strengths: [
      'สร้างทำนอง ดนตรี และเสียงร้องภาษาไทยได้อย่างเป็นธรรมชาติในไม่กี่วินาที',
      'ช่วยสร้างสื่อเสียงประกอบการเรียน การ์ตูน หรือคลิปวิดีโอให้น่าสนใจขึ้นมาก'
    ],
    howToStartSteps: [
      'เข้าเว็บไซต์ suno.com หรือแอป Suno และลงชื่อเข้าใช้ด้วยบัญชี Google',
      'เลือกเมนู "Create" เพื่อเข้าสู่หน้าสร้างเพลง',
      'พิมพ์คำอธิบายแนวเพลงและหัวข้อ (เช่น เพลงป๊อปน่ารักๆ เกี่ยวกับการเรียนรู้ AI)',
      'กดปุ่ม Create แล้วรอประมาณ 30 วินาทีเพื่อฟังผลงาน 2 เวอร์ชันที่ระบบสร้างให้'
    ],
    samplePrompts: {
      study: 'A cheerful acoustic pop song in Thai helping students remember basic AI concepts, warm vibe',
      image_design: 'Warm cozy lo-fi cafe background beat, gentle piano and acoustic guitar, no lyrics',
      coding: 'Upbeat retro chiptune synthwave track for coding focus, instrumental only',
      work_docs: 'Clean uplifting corporate acoustic background music for a 1-minute product presentation',
      daily_life: 'Cute happy birthday acoustic song in Thai for a best friend, warm acoustic guitar'
    },
    officialUrl: 'https://suno.com'
  }
];

export interface AiTimelineMilestone {
  era: string;
  title: string;
  summary: string;
}

export const AI_TIMELINE: AiTimelineMilestone[] = [
  {
    era: 'ปี 1950 · จุดเริ่มต้นแนวคิด',
    title: 'การทดสอบทัวริง (Turing Test)',
    summary: 'Alan Turing เสนอแนวคิดตั้งคำถามว่า "เครื่องจักรคิดได้หรือไม่" วางรากฐานให้โลกเริ่มศึกษาปัญญาประดิษฐ์อย่างจริงจัง'
  },
  {
    era: 'ยุค 1980–1990 · ยุคกฎตายตัว',
    title: 'ระบบผู้เชี่ยวชาญ (Rule-based AI)',
    summary: 'คอมพิวเตอร์ทำตามกฎ "ถ้า...แล้ว..." ที่มนุษย์เขียนป้อนให้ทีละข้อ เหมาะกับงานมีกติกาชัดเจนเช่นหมากรุก แต่ยังปรับตัวกับเรื่องใหม่ไม่ได้'
  },
  {
    era: 'ยุค 2010 · ยุคเรียนรู้จากข้อมูล',
    title: 'Machine Learning และ Deep Learning',
    summary: 'เมื่ออินเทอร์เน็ตมีข้อมูลมหาศาล คอมพิวเตอร์จึงเริ่มฝึกจำแนกภาพ เสียง แปลภาษา และแนะนำคลิปที่ชอบได้แม่นยำขึ้นเอง'
  },
  {
    era: 'ปี 2022–ปัจจุบัน · ยุคสร้างสรรค์',
    title: 'Generative AI และ Multimodal AI',
    summary: 'AI ไม่ได้แค่ตอบตามตัวเลือก แต่สร้างข้อความ ภาพ เสียง วิดีโอ และโค้ดใหม่ๆ ได้จากการพูดคุยด้วยภาษาคนทั่วไป'
  }
];

export interface AiGlossaryItem {
  term: string;
  thaiMeaning: string;
  explanation: string;
  example: string;
}

export const AI_GLOSSARY: AiGlossaryItem[] = [
  {
    term: 'Prompt (พรอมต์)',
    thaiMeaning: 'คำสั่งหรือข้อความที่พิมพ์บอก AI',
    explanation: 'เปรียบเสมือนโจทย์หรือคำอธิบายงาน ยิ่งเขียนระบุบทบาท งาน และรูปแบบผลลัพธ์ชัดเจน AI ยิ่งตอบได้ตรงใจ',
    example: 'สั่งว่า "ช่วยสรุปบทความนี้เป็น 3 ข้อสำหรับนักเรียน ป.6"'
  },
  {
    term: 'LLM (Large Language Model)',
    thaiMeaning: 'โมเดลภาษาขนาดใหญ่',
    explanation: 'สมองกลของแชตบอตอย่าง ChatGPT, Gemini และ Claude ที่ผ่านการฝึกอ่านข้อความมหาศาลจนเข้าใจบริบทและโต้ตอบภาษาคนได้',
    example: 'ระบบที่เข้าใจความหมายของประโยคภาษาไทยและช่วยร่างอีเมลได้ลื่นไหล'
  },
  {
    term: 'Machine Learning (ML)',
    thaiMeaning: 'การเรียนรู้ของเครื่อง',
    explanation: 'เทคนิคที่ให้คอมพิวเตอร์เรียนรู้รูปแบบจากตัวอย่างข้อมูลจริงซ้ำๆ แทนที่จะรอโปรแกรมเมอร์เขียนกฎให้ครบทุกกรณี',
    example: 'ระบบกรองอีเมลขยะ (Spam) ที่เรียนรู้จากลักษณะอีเมลหลอกลวงนับล้านฉบับ'
  },
  {
    term: 'Deep Learning',
    thaiMeaning: 'การเรียนรู้เชิงลึก',
    explanation: 'แขนงหนึ่งของ Machine Learning ที่จำลองโครงข่ายประสาทเทียมหลายชั้นคล้ายสมองมนุษย์ ทำให้เข้าใจภาพ เสียง และภาษายากๆ ได้ดี',
    example: 'ระบบสแกนใบหน้าปลดล็อกมือถือ หรือระบบแปลงเสียงพูดภาษาไทยเป็นข้อความ'
  },
  {
    term: 'Hallucination',
    thaiMeaning: 'อาการ AI แต่งข้อมูลเท็จ (มั่วอย่างมั่นใจ)',
    explanation: 'เกิดจาก AI คาดเดาคำที่น่าจะเข้ากันทางภาษาโดยไม่ได้เช็กความจริงทั้งหมด จึงอาจสร้างตัวเลขหรือชื่ออ้างอิงที่ไม่มีอยู่จริง',
    example: 'AI อ้างชื่อหนังสือหรืองานวิจัยที่ฟังดูน่าเชื่อถือ แต่ค้นหาแล้วไม่มีอยู่จริง'
  },
  {
    term: 'Multimodal AI',
    thaiMeaning: 'AI ที่เข้าใจข้อมูลหลายรูปแบบพร้อมกัน',
    explanation: 'AI ยุคใหม่ที่รับและสร้างข้อมูลได้มากกว่าแค่ตัวอักษร เช่น อ่านรูปภาพ ฟังเสียง ดูวิดีโอ และตอบกลับเป็นภาพหรือเสียงได้',
    example: 'ถ่ายรูปโจทย์เลขหรือวัตถุดิบในตู้เย็นส่งให้ AI ดู แล้วให้ตอบเป็นเสียงแนะนำวิธีทำ'
  }
];

export interface AiUseCaseComparison {
  interest: InterestArea;
  title: string;
  scenario: string;
  beforeAi: string;
  withAi: string;
  recommendedTool: string;
}

export const AI_REAL_WORLD_USE_CASES: AiUseCaseComparison[] = [
  {
    interest: 'study',
    title: 'สรุปชีทเรียนและเตรียมสอบจากไฟล์ PDF ยาวๆ',
    scenario: 'ต้องอ่านเอกสารบทเรียน 40 หน้าก่อนสอบในเวลาจำกัด',
    beforeAi: 'ต้องเปิดอ่านเองทีละหน้า จดสรุปด้วยมือ และใช้เวลานานในการหาคำศัพท์ยากๆ',
    withAi: 'อัปโหลดไฟล์เข้า Google NotebookLM หรือ Gemini ให้สรุป 5 ประเด็นสำคัญพร้อมสร้างโจทย์ซ้อมทำใน 1 นาที แล้วค่อยอ่านทวนจุดสำคัญ',
    recommendedTool: 'Google NotebookLM / Google Gemini'
  },
  {
    interest: 'image_design',
    title: 'ทำโปสเตอร์ประชาสัมพันธ์และภาพประกอบสไลด์',
    scenario: 'อยากได้ภาพประกอบน่ารักๆ ตรงธีมงาน แต่ไม่มีทักษะวาดรูปหรือใช้โปรแกรมแต่งภาพซับซ้อน',
    beforeAi: 'ต้องค้นหาภาพฟรีที่มักไม่ตรงใจ หรือเสียเวลาลองวาดและตัดต่อเองหลายชั่วโมง',
    withAi: 'พิมพ์บรรยายภาพที่ต้องการใน Canva Magic Studio หรือ Microsoft Copilot เพื่อสร้างภาพประกอบ แล้วจัดวางตัวอักษรลงเทมเพลตได้ทันที',
    recommendedTool: 'Canva Magic Studio / Microsoft Copilot'
  },
  {
    interest: 'coding',
    title: 'เรียนรู้การเขียนเว็บและตามหาจุดผิดพลาด (Bug) ในโค้ด',
    scenario: 'เขียนโค้ด JavaScript แล้วหน้าเว็บไม่ทำงานตามที่คิด ไม่รู้ว่าผิดตรงบรรทัดไหน',
    beforeAi: 'ต้องค่อยๆ ไล่อ่านโค้ดทีละบรรทัดหรือค้นหาวิธีแก้ในเว็บบอร์ดภาษาอังกฤษเป็นชั่วโมง',
    withAi: 'วางโค้ดให้ Claude, ChatGPT หรือ GitHub Copilot ช่วยชี้จุดผิด อธิบายเหตุผลเป็นภาษาไทยทีละขั้น และเสนอแนวทางแก้ให้เข้าใจจริง',
    recommendedTool: 'Claude / GitHub Copilot / ChatGPT'
  },
  {
    interest: 'work_docs',
    title: 'สรุปการประชุมและร่างอีเมลโต้ตอบอย่างมืออาชีพ',
    scenario: 'หลังประชุมเสร็จมีบันทึกข้อความกระจัดกระจายและต้องรีบส่งสรุปงานให้ทีม',
    beforeAi: 'ต้องนั่งเรียบเรียงประโยคใหม่ทั้งหมด กลัวตกหล่นหน้าที่ผู้รับผิดชอบและใช้เวลาพิมพ์นาน',
    withAi: 'นำบันทึกย่อ (ที่ไม่ใช่ความลับ) ให้ Gemini หรือ Claude จัดเป็นตาราง "งานที่ต้องทำ / ผู้รับผิดชอบ / กำหนดส่ง" แล้วตรวจทานความถูกต้องก่อนส่ง',
    recommendedTool: 'Google Gemini / Claude'
  },
  {
    interest: 'daily_life',
    title: 'วางแผนทริปท่องเที่ยวและจัดเมนูอาหารประจำสัปดาห์',
    scenario: 'อยากจัดทริปเที่ยว 2 วัน 1 คืน หรือคิดเมนูอาหารจากวัตถุดิบที่มีในตู้เย็น',
    beforeAi: 'ต้องเปิดหลายเว็บไซต์ หลายรีวิว แล้วนำมาปะติดปะต่อวางแผนเวลาเดินทางเองทั้งหมด',
    withAi: 'บอกงบประมาณ ความชอบ และข้อจำกัดให้ ChatGPT หรือ Perplexity ช่วยจัดตารางรายชั่วโมงพร้อมแนะนำจุดแวะพัก แล้วเช็กเวลาเปิด-ปิดจริงอีกครั้ง',
    recommendedTool: 'ChatGPT / Perplexity AI'
  }
];

export interface AiSafetyRule {
  id: string;
  title: string;
  detail: string;
}

export const AI_SAFETY_CHECKLIST: AiSafetyRule[] = [
  {
    id: 'human-loop',
    title: '1. ยึดหลัก "คนนำทาง AI" (Human-in-the-loop)',
    detail: 'ให้ AI ช่วยคิดโครงร่างหรือสรุปเบื้องต้น แต่คนต้องเป็นผู้อ่านทบทวน ตัดสินใจ และรับผิดชอบงานขั้นสุดท้ายเสมอ'
  },
  {
    id: 'privacy-pdpa',
    title: '2. ไม่ป้อนข้อมูลส่วนตัวและความลับองค์กร',
    detail: 'หลีกเลี่ยงการพิมพ์เลขบัตรประชาชน เบอร์โทร ข้อมูลลูกค้า รหัสผ่าน หรือเอกสารภายในสำคัญลงในแชต AI สาธารณะ'
  },
  {
    id: 'cross-check',
    title: '3. ตรวจสอบข้อเท็จจริงจากแหล่งอ้างอิงจริง',
    detail: 'โดยเฉพาะตัวเลข สถิติ กฎหมาย หรือข้อมูลการแพทย์ ควรใช้ Perplexity หรือค้นหาซ้ำกับเว็บไซต์ทางการเพื่อลดความเสี่ยง Hallucination'
  },
  {
    id: 'copyright-ethics',
    title: '4. เคารพกติกา ลิขสิทธิ์ และความซื่อสัตย์ทางวิชาการ',
    detail: 'ไม่แอบอ้างงานที่ AI สร้างล้วนๆ เป็นผลงานตนเองทั้งหมด ปรับปรุงต่อยอดด้วยความรู้จริง และปฏิบัติตามกฎของโรงเรียนหรือที่ทำงาน'
  },
  {
    id: 'bias-awareness',
    title: '5. รู้เท่าทันอคติของข้อมูล (Data Bias)',
    detail: 'คำตอบจาก AI อาจเอนเอียงตามข้อมูลเก่าในอินเทอร์เน็ต จึงควรพิจารณามุมมองที่หลากหลายและไม่ด่วนเชื่อทันที'
  },
  {
    id: 'official-apps',
    title: '6. ดาวน์โหลดเฉพาะแอปและเว็บไซต์ทางการ',
    detail: 'ระวังแอปปลอมหรือเว็บเลียนแบบที่แอบเก็บเงินหรือขโมยข้อมูล ควรเข้าผ่านลิงก์ทางการและสังเกตชื่อผู้พัฒนาทุกครั้ง'
  }
];


export const PROMPT_FORMULA = [
  {
    part: '1. บทบาท (Role)',
    meaning: 'กำหนดให้ AI สวมบทบาทเป็นผู้เชี่ยวชาญด้านใด',
    example: '"คุณคือครูสอนวิทยาศาสตร์ที่อธิบายเก่ง..."'
  },
  {
    part: '2. งานที่ต้องการ (Task)',
    meaning: 'ระบุคำสั่งชัดเจนว่าอยากให้ทำอะไร',
    example: '"ช่วยสรุปหลักการทำงานของ AI เป็น 5 ข้อ..."'
  },
  {
    part: '3. บริบทและกลุ่มเป้าหมาย (Context)',
    meaning: 'บอกว่าเอาไปใช้กับใคร ระดับความยากง่ายแค่ไหน',
    example: '"สำหรับนักเรียนมัธยมที่เพิ่งเริ่มต้น ใช้ภาษาเข้าใจง่าย"'
  },
  {
    part: '4. รูปแบบผลลัพธ์ (Format)',
    meaning: 'กำหนดหน้าตาคำตอบที่อยากได้',
    example: '"แสดงผลเป็นตารางเปรียบเทียบ พร้อมยกตัวอย่างประกอบ"'
  }
];

export const DEVICE_GUIDES: Record<DeviceType, {
  title: string;
  subtitle: string;
  steps: string[];
  bonusTip: string;
}> = {
  mobile: {
    title: 'แนวทางใช้งาน AI บนมือถือสมาร์ตโฟนให้คล่องตัว',
    subtitle: 'คัดมาให้เหมาะกับคนที่ใช้มือถือ iOS หรือ Android เป็นหลัก',
    steps: [
      'ติดตั้งแอปทางการเท่านั้น (สังเกตชื่อผู้พัฒนาเช่น OpenAI, Google, Anthropic, Canva) ระวังแอปปลอมที่เก็บเงินแพงเกินจริง',
      'ใช้ปุ่ม "ไมโครโฟน / สั่งงานด้วยเสียง" แทนการพิมพ์ยาวๆ บนหน้าจอเล็ก AI ยุคใหม่ฟังภาษาไทยได้แม่นยำมาก',
      'ใช้ฟีเจอร์ถ่ายรูปถาม (เช่น ถ่ายรูปโจทย์ เมนูอาหาร หรือป้ายภาษาต่างประเทศ) เพื่อสั่งให้ AI อธิบายหรือแปลทันที',
      'จัดหมวดหมู่แชตสำคัญไว้ในรายการโปรดหรือบันทึกโน้ต เพื่อกลับมาอ่านทวนได้ง่ายบนหน้าจอมือถือ'
    ],
    bonusTip: 'เคล็ดลับบนมือถือ: หากข้อความคำตอบยาวเกินไป ให้พิมพ์ต่อท้ายว่า "ขอสรุปสั้นๆ แบบอ่านบนมือถือใน 1 หน้าจอ"'
  },
  desktop: {
    title: 'แนวทางใช้งาน AI บนคอมพิวเตอร์และโน้ตบุ๊กให้เต็มประสิทธิภาพ',
    subtitle: 'ออกแบบมาสำหรับคนที่ทำงานหน้าจอกว้างและต้องการความละเอียดสูง',
    steps: [
      'เปิดหน้าต่าง AI ไว้ครึ่งจอคู่กับโปรแกรมทำงาน (เช่น Word, Google Docs, Canva หรือ VS Code) เพื่อเทียบและปรับแก้ได้ทันที',
      'ใช้ความสามารถในการอัปโหลดไฟล์ PDF, เอกสาร, หรือรูปภาพขนาดใหญ่ เพื่อให้ AI ช่วยสรุปและดึงข้อมูลสำคัญเป็นตาราง',
      'ปักหมุดเว็บไซต์ AI ที่ใช้ประจำไว้ที่แถบ Bookmarks ของเบราว์เซอร์เพื่อเปิดใช้งานในคลิกเดียว',
      'คัดลอกข้อความจาก AI มาตรวจสอบและจัดรูปแบบใหม่ทุกครั้งก่อนบันทึกส่งงานจริง'
    ],
    bonusTip: 'เคล็ดลับบนคอมพิวเตอร์: กด Shift + Enter เพื่อขึ้นบรรทัดใหม่เวลาเขียน Prompt ยาวๆ โดยยังไม่เผลอกดส่งคำถาม'
  },
  both: {
    title: 'แนวทางใช้งาน AI ข้ามอุปกรณ์ (ทั้งมือถือและคอมพิวเตอร์)',
    subtitle: 'เชื่อมต่อการทำงานต่อเนื่องไม่ว่าจะอยู่ที่โต๊ะทำงานหรือกำลังเดินทาง',
    steps: [
      'ล็อกอินด้วยบัญชีเดียวกัน (เช่น บัญชี Google เดียวกัน) ทั้งในแอปมือถือและเว็บเบราว์เซอร์บนคอมพิวเตอร์ ประวัติแชตจะซิงค์ถึงกันอัตโนมัติ',
      'ใช้มือถือจดไอเดีย ถ่ายรูป หรือพูดอัดเสียงให้ AI ช่วยสรุปโครงร่างระหว่างเดินทาง',
      'พอกลับมานั่งหน้าคอมพิวเตอร์ เปิดแชตเดิมขึ้นมาขยายความ จัดทำสไลด์ หรือตรวจเอกสารต่อได้ทันที',
      'แยกแชตตามหัวข้องาน (1 เรื่องต่อ 1 ห้องแชต) เพื่อให้ค้นหาย้อนหลังได้ง่ายทั้งสองอุปกรณ์'
    ],
    bonusTip: 'เคล็ดลับซิงค์งาน: ตั้งชื่อหัวข้อแชตให้ชัดเจน เช่น "สรุปบทเรียนบทที่ 1" จะหาเจอไวทั้งในมือถือและคอม'
  }
};

export const INTEREST_LABELS: Record<InterestArea, string> = {
  study: 'การเรียนและสรุปความรู้',
  image_design: 'การสร้างรูปภาพและออกแบบ',
  coding: 'การเขียนโค้ดและเทคโนโลยี',
  work_docs: 'การทำงานเอกสารและธุรกิจ',
  daily_life: 'ชีวิตประจำวันและไอเดียทั่วไป'
};

export const DEVICE_LABELS: Record<DeviceType, string> = {
  mobile: 'มือถือสมาร์ตโฟน',
  desktop: 'คอมพิวเตอร์ / โน้ตบุ๊ก',
  both: 'ทั้งมือถือและคอมพิวเตอร์'
};

export const EXPERIENCE_LABELS: Record<ExperienceLevel, string> = {
  beginner: 'มือใหม่เริ่มต้น',
  intermediate: 'เคยลองใช้บ้างแล้ว',
  regular: 'ใช้งานเป็นประจำ'
};

export const BUDGET_LABELS: Record<BudgetType, string> = {
  free_only: 'เน้นใช้งานฟรี 100%',
  freemium: 'ใช้ฟรีเป็นหลัก พร้อมอัปเกรดได้',
  paid_ready: 'เปิดรับเครื่องมือโปรแบบเสียเงิน'
};

export const CONCERN_LABELS: Record<ConcernType, string> = {
  accuracy: 'ความถูกต้องของข้อมูลและป้องกัน AI มั่วคำตอบ',
  privacy: 'ความปลอดภัยของข้อมูลส่วนตัวและความลับ',
  difficulty: 'ความง่ายในการใช้งานและรองรับภาษาไทย',
  copyright: 'ลิขสิทธิ์และจริยธรรมในการนำไปใช้'
};
