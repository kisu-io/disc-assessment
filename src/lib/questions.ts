import { AssessmentQuestion, QuestionBank } from './types';

export const questionBank: QuestionBank = {
  version: '1.0',
  questions: [
    // Dominance (D) - 7 questions total (1 reverse)
    {
      id: 'D1',
      text: 'I am comfortable making quick decisions without extensive consultation.',
      discType: 'D',
      isReverse: false,
      weight: 1.0,
    },
    {
      id: 'D2',
      text: 'I prefer to take charge and lead rather than follow.',
      discType: 'D',
      isReverse: false,
      weight: 1.0,
    },
    {
      id: 'D3',
      text: 'I am driven to achieve results and overcome challenges.',
      discType: 'D',
      isReverse: false,
      weight: 1.0,
    },
    {
      id: 'D4',
      text: 'I speak directly and get straight to the point.',
      discType: 'D',
      isReverse: false,
      weight: 1.0,
    },
    {
      id: 'D5',
      text: 'I enjoy competitive environments and winning.',
      discType: 'D',
      isReverse: false,
      weight: 1.0,
    },
    {
      id: 'D6',
      text: 'I prefer to take time to consider all options before making decisions.',
      discType: 'D',
      isReverse: true,
      weight: 1.0,
    },
    {
      id: 'D7',
      text: 'I am comfortable with risk-taking and bold moves.',
      discType: 'D',
      isReverse: false,
      weight: 1.0,
    },

    // Influence (I) - 7 questions total (2 reverse)
    {
      id: 'I1',
      text: 'I enjoy meeting new people and building relationships.',
      discType: 'I',
      isReverse: false,
      weight: 1.0,
    },
    {
      id: 'I2',
      text: 'I am enthusiastic and optimistic about most situations.',
      discType: 'I',
      isReverse: false,
      weight: 1.0,
    },
    {
      id: 'I3',
      text: 'I prefer to work alone rather than in groups.',
      discType: 'I',
      isReverse: true,
      weight: 1.0,
    },
    {
      id: 'I4',
      text: 'I am comfortable being the center of attention.',
      discType: 'I',
      isReverse: false,
      weight: 1.0,
    },
    {
      id: 'I5',
      text: 'I can easily persuade others to see my point of view.',
      discType: 'I',
      isReverse: false,
      weight: 1.0,
    },
    {
      id: 'I6',
      text: 'I find it difficult to express my emotions openly.',
      discType: 'I',
      isReverse: true,
      weight: 1.0,
    },
    {
      id: 'I7',
      text: 'I prefer collaborative and team-based approaches.',
      discType: 'I',
      isReverse: false,
      weight: 1.0,
    },

    // Steadiness (S) - 7 questions total (2 reverse)
    {
      id: 'S1',
      text: 'I prefer stable, predictable work environments.',
      discType: 'S',
      isReverse: false,
      weight: 1.0,
    },
    {
      id: 'S2',
      text: 'I am patient and supportive when working with others.',
      discType: 'S',
      isReverse: false,
      weight: 1.0,
    },
    {
      id: 'S3',
      text: 'I thrive in fast-paced, constantly changing environments.',
      discType: 'S',
      isReverse: true,
      weight: 1.0,
    },
    {
      id: 'S4',
      text: 'I am a good listener and try to understand others\' perspectives.',
      discType: 'S',
      isReverse: false,
      weight: 1.0,
    },
    {
      id: 'S5',
      text: 'I prefer to maintain harmony and avoid conflict.',
      discType: 'S',
      isReverse: false,
      weight: 1.0,
    },
    {
      id: 'S6',
      text: 'I enjoy taking on new challenges and variety in my work.',
      discType: 'S',
      isReverse: true,
      weight: 1.0,
    },
    {
      id: 'S7',
      text: 'I am loyal and committed to my team and organization.',
      discType: 'S',
      isReverse: false,
      weight: 1.0,
    },

    // Conscientiousness (C) - 7 questions total (1 reverse)
    {
      id: 'C1',
      text: 'I pay close attention to details and accuracy.',
      discType: 'C',
      isReverse: false,
      weight: 1.0,
    },
    {
      id: 'C2',
      text: 'I prefer to follow established procedures and standards.',
      discType: 'C',
      isReverse: false,
      weight: 1.0,
    },
    {
      id: 'C3',
      text: 'I am comfortable making decisions with incomplete information.',
      discType: 'C',
      isReverse: true,
      weight: 1.0,
    },
    {
      id: 'C4',
      text: 'I like to analyze data and facts before forming opinions.',
      discType: 'C',
      isReverse: false,
      weight: 1.0,
    },
    {
      id: 'C5',
      text: 'I strive for high quality and excellence in my work.',
      discType: 'C',
      isReverse: false,
      weight: 1.0,
    },
    {
      id: 'C6',
      text: 'I prefer systematic and organized approaches to tasks.',
      discType: 'C',
      isReverse: false,
      weight: 1.0,
    },
    {
      id: 'C7',
      text: 'I am cautious and thoughtful in my decision-making.',
      discType: 'C',
      isReverse: false,
      weight: 1.0,
    },
  ],
};

export function getShuffledQuestions(): AssessmentQuestion[] {
  const shuffled = [...questionBank.questions];
  
  // Fisher-Yates shuffle
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  
  return shuffled;
}

export function validateQuestionBank(): {
  isValid: boolean;
  errors: string[];
} {
  const errors: string[] = [];
  const { questions } = questionBank;
  
  // Check total count
  if (questions.length !== 28) {
    errors.push(`Expected 28 questions, found ${questions.length}`);
  }
  
  // Check balance across DISC types
  const typeCounts = questions.reduce((acc, q) => {
    acc[q.discType] = (acc[q.discType] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);
  
  ['D', 'I', 'S', 'C'].forEach(type => {
    if (typeCounts[type] !== 7) {
      errors.push(`Expected 7 questions for type ${type}, found ${typeCounts[type] || 0}`);
    }
  });
  
  // Check reverse questions (should be ~6)
  const reverseCount = questions.filter(q => q.isReverse).length;
  if (reverseCount < 5 || reverseCount > 7) {
    errors.push(`Expected 5-7 reverse questions, found ${reverseCount}`);
  }
  
  // Check for unique IDs
  const uniqueIds = new Set(questions.map(q => q.id));
  if (uniqueIds.size !== questions.length) {
    errors.push('Duplicate question IDs found');
  }
  
  return {
    isValid: errors.length === 0,
    errors,
  };
}