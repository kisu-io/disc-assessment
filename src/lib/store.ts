import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { AssessmentState, AssessmentResponse, AssessmentQuestion, DISCResult } from './types';
import { getShuffledQuestions } from './questions';

interface AssessmentStore extends AssessmentState {
  questions: AssessmentQuestion[];
  result: DISCResult | null;
  
  // Actions
  startAssessment: () => void;
  answerQuestion: (questionId: string, score: number) => void;
  nextQuestion: () => void;
  previousQuestion: () => void;
  jumpToQuestion: (index: number) => void;
  completeAssessment: (result: DISCResult) => void;
  resetAssessment: () => void;
  
  // Getters
  getCurrentQuestion: () => AssessmentQuestion | null;
  getProgress: () => number;
  canGoNext: () => boolean;
  canGoPrevious: () => boolean;
  getCurrentResponse: () => AssessmentResponse | null;
}

const initialState: AssessmentState = {
  currentQuestionIndex: 0,
  responses: [],
  isComplete: false,
  startedAt: '',
};

export const useAssessmentStore = create<AssessmentStore>()(
  persist(
    (set, get) => ({
      ...initialState,
      questions: [],
      result: null,

      startAssessment: () => {
        const shuffledQuestions = getShuffledQuestions();
        set({
          questions: shuffledQuestions,
          currentQuestionIndex: 0,
          responses: [],
          isComplete: false,
          startedAt: new Date().toISOString(),
          result: null,
        });
      },

      answerQuestion: (questionId: string, score: number) => {
        const { responses } = get();
        const existingIndex = responses.findIndex(r => r.questionId === questionId);
        
        let newResponses: AssessmentResponse[];
        if (existingIndex >= 0) {
          // Update existing response
          newResponses = responses.map((r, i) => 
            i === existingIndex ? { questionId, score } : r
          );
        } else {
          // Add new response
          newResponses = [...responses, { questionId, score }];
        }
        
        set({ responses: newResponses });
      },

      nextQuestion: () => {
        const { currentQuestionIndex, questions } = get();
        if (currentQuestionIndex < questions.length - 1) {
          set({ currentQuestionIndex: currentQuestionIndex + 1 });
        }
      },

      previousQuestion: () => {
        const { currentQuestionIndex } = get();
        if (currentQuestionIndex > 0) {
          set({ currentQuestionIndex: currentQuestionIndex - 1 });
        }
      },

      jumpToQuestion: (index: number) => {
        const { questions } = get();
        if (index >= 0 && index < questions.length) {
          set({ currentQuestionIndex: index });
        }
      },

      completeAssessment: (result: DISCResult) => {
        set({ 
          isComplete: true, 
          result,
        });
      },

      resetAssessment: () => {
        set({
          ...initialState,
          questions: [],
          result: null,
        });
      },

      // Getters
      getCurrentQuestion: () => {
        const { questions, currentQuestionIndex } = get();
        return questions[currentQuestionIndex] || null;
      },

      getProgress: () => {
        const { currentQuestionIndex, questions } = get();
        return questions.length > 0 ? ((currentQuestionIndex + 1) / questions.length) * 100 : 0;
      },

      canGoNext: () => {
        const { currentQuestionIndex, questions } = get();
        return currentQuestionIndex < questions.length - 1;
      },

      canGoPrevious: () => {
        const { currentQuestionIndex } = get();
        return currentQuestionIndex > 0;
      },

      getCurrentResponse: () => {
        const { responses } = get();
        const currentQuestion = get().getCurrentQuestion();
        if (!currentQuestion) return null;
        
        return responses.find(r => r.questionId === currentQuestion.id) || null;
      },
    }),
    {
      name: 'disc-assessment-storage',
      partialize: (state) => ({
        currentQuestionIndex: state.currentQuestionIndex,
        responses: state.responses,
        isComplete: state.isComplete,
        startedAt: state.startedAt,
        questions: state.questions,
        result: state.result,
      }),
    }
  )
);