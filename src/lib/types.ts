export type Difficulty = "beginner" | "intermediate" | "advanced";

export type TopicId =
  | "sql"
  | "python"
  | "pandas"
  | "excel"
  | "numpy"
  | "statistics"
  | "viz"
  | "powerbi"
  | "cleaning"
  | "eda"
  | "ml"
  | "git"
  | "warehouse"
  | "quant-prob"
  | "quant-options"
  | "quant-timeseries"
  | "quant-python"
  | "quant-portfolio";

export type SectionType = "concept" | "code" | "table" | "callout" | "formula";

export interface Section {
  id: string;
  title: string;
  type: SectionType;
  body?: string;
  code?: string;
  language?: string;
  output?: string;
  // table
  headers?: string[];
  rows?: string[][];
  // callout
  variant?: "tip" | "warn" | "info";
}

export interface TabContent {
  id: string;
  label: string;
  sections: Section[];
}

export interface InterviewQA {
  id: string;
  question: string;
  answer: string;
  difficulty: Difficulty;
}

export interface QuizQuestion {
  id: string;
  q: string;
  options: string[];
  correct: number;
  explanation: string;
}

export interface Topic {
  id: TopicId;
  title: string;
  short: string;
  description: string;
  icon: string; // lucide icon name
  difficulty: Difficulty;
  estMinutes: number;
  color: string; // accent color name (for gradient)
  comingSoon?: boolean;
  tabs: TabContent[];
  interview: InterviewQA[];
  useCases: string[];
}
