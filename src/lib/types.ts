export type DISCType = 'D' | 'I' | 'S' | 'C';

export interface AssessmentQuestion {
  id: string;
  text: string;
  discType: DISCType;
  isReverse: boolean;
  weight: number;
}

export interface AssessmentResponse {
  questionId: string;
  score: number; // 1-5
}

export interface DISCScores {
  D: number;
  I: number;
  S: number;
  C: number;
}

export interface DISCResult {
  rawScores: DISCScores;
  normalizedScores: DISCScores;
  primaryType: DISCType;
  secondaryType: DISCType | null;
  profile: DISCProfile;
  timestamp: string;
  version: string;
}

export interface DISCProfile {
  type: DISCType;
  title: string;
  description: string;
  strengths: string[];
  watchOuts: string[];
  communicationTips: string[];
  workPreferences: string[];
}

export interface AssessmentState {
  currentQuestionIndex: number;
  responses: AssessmentResponse[];
  isComplete: boolean;
  startedAt: string;
}

export interface QuestionBank {
  version: string;
  questions: AssessmentQuestion[];
}