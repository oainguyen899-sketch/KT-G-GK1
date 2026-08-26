export type CognitionLevel = 'Nhận biết' | 'Thông hiểu' | 'Vận dụng';

export interface MultipleChoiceQuestion {
  id: number;
  question: string;
  options: {
    A: string;
    B: string;
    C: string;
    D: string;
  };
  correctAnswer: 'A' | 'B' | 'C' | 'D';
  level: CognitionLevel;
  lesson: string;
  points: number;
  explanation: string;
  sgkRef: string;
}

export interface TrueFalseStatement {
  subId: 'a' | 'b' | 'c' | 'd';
  statement: string;
  correctAnswer: boolean;
  explanation: string;
  level: CognitionLevel;
  sgkRef: string;
}

export interface TrueFalseQuestion {
  id: number;
  scenario: string;
  items: TrueFalseStatement[];
  lesson: string;
}

export interface ShortAnswerQuestion {
  id: number;
  question: string;
  acceptedAnswers: string[];
  level: CognitionLevel;
  lesson: string;
  points: number;
  explanation: string;
  hint: string;
  sgkRef: string;
}

export interface EssaySubQuestion {
  subId: string;
  prompt: string;
  points: number;
  level: CognitionLevel;
  gradingCriteria: {
    criterion: string;
    maxPoints: number;
  }[];
  sampleAnswer: string;
  sgkRef: string;
}

export interface EssayQuestion {
  id: number;
  scenario: string;
  totalPoints: number;
  lesson: string;
  items: EssaySubQuestion[];
}

export interface MatrixRow {
  id: number;
  topic: string;
  lesson: string;
  mcCount: { know: number; understand: number; apply: number };
  tfCount: { know: number; understand: number; apply: number };
  saCount: { know: number; understand: number; apply: number };
  essayCount: { know: number; understand: number; apply: number };
  totalPoints: number;
  percent: number;
}

export interface SpecRow {
  id: number;
  lesson: string;
  yccd: {
    know: string[];
    understand: string[];
    apply: string[];
  };
  questionRefs: {
    mc: string;
    tf: string;
    sa: string;
    essay: string;
  };
}

export interface QuestionBadgeInfo {
  code: string; // e.g. "C1", "C1.a", "TL1.a"
  type: 'mc' | 'tf' | 'sa' | 'essay';
  level: CognitionLevel;
  points: number;
  questionText: string;
  correctAnswer: string;
  explanation: string;
  sgkRef: string;
}

export interface OfficialSpecLevelBlock {
  level: CognitionLevel;
  actionVerb: string;
  yccdContent: string;
  competencyFocus?: string;
  mcItems: QuestionBadgeInfo[];
  tfItems: QuestionBadgeInfo[];
  saItems: QuestionBadgeInfo[];
  essayItems: QuestionBadgeInfo[];
  totalPoints: number;
}

export interface OfficialSpecUnit {
  id: number;
  topic: string;
  lesson: string;
  lessonNumber: number;
  knowledgeUnits: string[];
  sgkRange: string;
  levelBlocks: OfficialSpecLevelBlock[];
  totalLessonPoints: number;
  percent: number;
}

export interface Flashcard {
  id: number;
  lesson: string;
  topic: string;
  front: string;
  back: string;
  keyTerm: string;
  level: string;
}
