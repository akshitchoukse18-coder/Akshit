export type SectionType = 'QA(SA)' | 'QA(MCQ)' | 'VA';
export type Difficulty = 'Easy' | 'Medium' | 'Hard';
export type Status = 'Correct' | 'Wrong' | 'Unanswered';

export interface QuestionData {
  id: string;
  section: SectionType;
  topic: string;
  subtopic?: string;
  difficulty: Difficulty;
  status: Status;
  timeSpent: number; // in seconds
}

export interface HistoricalTopicData {
  topic: string;
  section: 'QA' | 'VA';
  avgWeightage: number; // Percentage
  yearlyTrend: Record<string, number>; // e.g., "2019": 5, "2020": 4
}

export interface TopicPerformance {
  topic: string;
  totalQuestions: number;
  attempted: number;
  correct: number;
  accuracy: number;
  avgTime: number;
  historicalWeightage: number;
  quadrant: 'Critical' | 'Maintain' | 'Low Yield' | 'Bonus';
  attemptRate: number; // User's attempt rate for this topic
  gap: number; // Difference between Historical Weightage and User Attempt Rate (normalized)
}

export interface ExamStats {
  totalScore: number;
  accuracy: number;
  attemptRate: number;
  sillyMistakes: number; // Easy questions marked wrong
  sectionStats: Record<string, { score: number; accuracy: number; timePerQ: number; correct: number; total: number }>;
}