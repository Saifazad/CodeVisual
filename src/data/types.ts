export interface LessonExplanation {
  definition?: string;
  whyCreated?: string;
  summary: string;
  humanGuide: string[];
  productionUseCase?: {
    title: string;
    scenario: string;
    snippet?: string;
  };
  lineByLine?: Array<{
    code: string;
    meaning: string;
  }>;
  commonMistakes?: Array<{
    wrong: string;
    right: string;
    why: string;
  }>;
  miniTask?: string;
  keyTakeaways: string[];
}

export interface LessonQuiz {
  prompt: string;
  code: string;
  options: Array<{ id: string; label: string }>;
  correctId: string;
  explanationCorrect: string;
  explanationWrong: string;
  explanationCorrectHinglish: string;
  explanationWrongHinglish: string;
}

export type VisualizerId =
  | "memory-slicing"
  | "sliding-window"
  | "recursion-stack"
  | "variables"
  | "mutable"
  | "dict-hash"
  | "sql-joins"
  | "oop-memory"
  | "decorator-flow"
  | "generator-yield"
  | "async-loop";

export type CodeLanguage =
  | "python"
  | "javascript"
  | "java"
  | "c"
  | "cpp"
  | "sql";

export interface LessonItem {
  slug: string;
  title: string;
  readTime: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  type: "Interactive" | "Visualizer" | "Quiz";
  codeLanguage?: CodeLanguage;
  previewOnly?: boolean;
  expectedOutput?: string;
  visualizer?: VisualizerId;
  summary: string;
  keyTakeaways: string[];
  explain: {
    en: LessonExplanation;
    hinglish: LessonExplanation;
  };
  codeExample: string;
  quiz: LessonQuiz;
}

export interface ModuleItem {
  id: string;
  title: string;
  description: string;
  status: "completed" | "in_progress" | "upcoming";
  lessons: LessonItem[];
}

export interface TrackItem {
  id: string;
  title: string;
  subtitle: string;
  level: "Beginner" | "Placement" | "Career";
  totalHours: string;
  lessonsCount: number;
  accent: "indigo" | "emerald" | "amber";
  featured?: boolean;
  comingSoon?: boolean;
  outcomes: string[];
  modules: ModuleItem[];
}

export interface PracticeTestCase {
  label: string;
  call: string;
  expected: string;
}

export interface PracticeProblem {
  id: number;
  title: string;
  difficulty: "Easy" | "Medium" | "Hard";
  pattern: string;
  companies: string[];
  acceptance: string;
  description: string;
  visualTip: string;
  starterCode: string;
  testCases: PracticeTestCase[];
}
