import { AssessmentResponse, DISCScores, DISCResult, DISCType } from './types';
import { questionBank } from './questions';
import { discProfiles } from './profiles';

export function calculateRawScores(responses: AssessmentResponse[]): DISCScores {
  const scores: DISCScores = { D: 0, I: 0, S: 0, C: 0 };
  
  responses.forEach(response => {
    const question = questionBank.questions.find(q => q.id === response.questionId);
    if (!question) return;
    
    let adjustedScore = response.score;
    
    // Handle reverse-keyed questions (flip the scale)
    if (question.isReverse) {
      adjustedScore = 6 - response.score; // Convert 1->5, 2->4, 3->3, 4->2, 5->1
    }
    
    // Apply question weight
    scores[question.discType] += adjustedScore * question.weight;
  });
  
  return scores;
}

export function normalizeScores(rawScores: DISCScores): DISCScores {
  // Each type has 7 questions, each can score 1-5, so max raw score per type is 35
  const maxRawScore = 35;
  
  return {
    D: Math.round((rawScores.D / maxRawScore) * 100),
    I: Math.round((rawScores.I / maxRawScore) * 100),
    S: Math.round((rawScores.S / maxRawScore) * 100),
    C: Math.round((rawScores.C / maxRawScore) * 100),
  };
}

export function determinePrimaryAndSecondary(normalizedScores: DISCScores): {
  primaryType: DISCType;
  secondaryType: DISCType | null;
} {
  const sortedTypes = (['D', 'I', 'S', 'C'] as DISCType[])
    .map(type => ({ type, score: normalizedScores[type] }))
    .sort((a, b) => b.score - a.score);
  
  const primaryType = sortedTypes[0].type;
  const primaryScore = sortedTypes[0].score;
  const secondaryScore = sortedTypes[1].score;
  
  // Tie-break rules:
  // 1. If scores are equal, prioritize based on traditional DISC ordering: D > I > S > C
  const tieBreakOrder: DISCType[] = ['D', 'I', 'S', 'C'];
  
  // Handle ties for primary type
  const tiedPrimaries = sortedTypes.filter(t => t.score === primaryScore);
  if (tiedPrimaries.length > 1) {
    const resolvedPrimary = tieBreakOrder.find(type => 
      tiedPrimaries.some(t => t.type === type)
    ) || tiedPrimaries[0].type;
    
    const remainingCandidates = sortedTypes.filter(t => t.type !== resolvedPrimary);
    const secondaryScore = remainingCandidates[0]?.score || 0;
    
    // Determine secondary type
    const tiedSecondaries = remainingCandidates.filter(t => t.score === secondaryScore);
    const resolvedSecondary = tieBreakOrder.find(type =>
      tiedSecondaries.some(t => t.type === type)
    ) || null;
    
    return {
      primaryType: resolvedPrimary,
      secondaryType: resolvedSecondary && secondaryScore >= 60 ? resolvedSecondary : null,
    };
  }
  
  // No ties for primary, check secondary
  const tiedSecondaries = sortedTypes.filter(t => t.score === secondaryScore);
  const resolvedSecondary = tieBreakOrder.find(type =>
    tiedSecondaries.some(t => t.type === type)
  ) || tiedSecondaries[0]?.type || null;
  
  // Only consider secondary if it scores 60% or higher
  const significantSecondary = resolvedSecondary && secondaryScore >= 60 ? resolvedSecondary : null;
  
  return {
    primaryType,
    secondaryType: significantSecondary,
  };
}

export function calculateResult(responses: AssessmentResponse[]): DISCResult {
  // Validate we have all responses
  if (responses.length !== 28) {
    throw new Error(`Expected 28 responses, received ${responses.length}`);
  }
  
  const rawScores = calculateRawScores(responses);
  const normalizedScores = normalizeScores(rawScores);
  const { primaryType, secondaryType } = determinePrimaryAndSecondary(normalizedScores);
  
  return {
    rawScores,
    normalizedScores,
    primaryType,
    secondaryType,
    profile: discProfiles[primaryType],
    timestamp: new Date().toISOString(),
    version: questionBank.version,
  };
}

export function validateResponses(responses: AssessmentResponse[]): {
  isValid: boolean;
  errors: string[];
} {
  const errors: string[] = [];
  
  // Check count
  if (responses.length !== 28) {
    errors.push(`Expected 28 responses, received ${responses.length}`);
  }
  
  // Check for valid question IDs
  const validQuestionIds = new Set(questionBank.questions.map(q => q.id));
  const responseQuestionIds = responses.map(r => r.questionId);
  const invalidIds = responseQuestionIds.filter(id => !validQuestionIds.has(id));
  
  if (invalidIds.length > 0) {
    errors.push(`Invalid question IDs: ${invalidIds.join(', ')}`);
  }
  
  // Check for duplicates
  const uniqueIds = new Set(responseQuestionIds);
  if (uniqueIds.size !== responses.length) {
    errors.push('Duplicate question responses found');
  }
  
  // Check score ranges
  const invalidScores = responses.filter(r => r.score < 1 || r.score > 5);
  if (invalidScores.length > 0) {
    errors.push(`Invalid scores found (must be 1-5): ${invalidScores.map(r => `${r.questionId}:${r.score}`).join(', ')}`);
  }
  
  return {
    isValid: errors.length === 0,
    errors,
  };
}

export function getScoreInterpretation(score: number): string {
  if (score >= 80) return 'Very High';
  if (score >= 70) return 'High';
  if (score >= 60) return 'Moderate-High';
  if (score >= 40) return 'Moderate';
  if (score >= 30) return 'Low-Moderate';
  return 'Low';
}

export function getBalanceAnalysis(normalizedScores: DISCScores): {
  isBalanced: boolean;
  dominantTypes: DISCType[];
  analysis: string;
} {
  const scores = Object.entries(normalizedScores) as [DISCType, number][];
  const maxScore = Math.max(...scores.map(([_, score]) => score));
  const minScore = Math.min(...scores.map(([_, score]) => score));
  const range = maxScore - minScore;
  
  // Consider balanced if the range is less than 30 points
  const isBalanced = range < 30;
  
  // Find dominant types (within 10 points of max)
  const dominantTypes = scores
    .filter(([_, score]) => score >= maxScore - 10)
    .map(([type, _]) => type);
  
  let analysis = '';
  if (isBalanced) {
    analysis = 'You show a balanced DISC profile with relatively even scores across all dimensions. This suggests adaptability and the ability to flex your style based on the situation.';
  } else if (dominantTypes.length === 1) {
    analysis = `You have a clearly defined ${dominantTypes[0]} style that strongly influences your behavior and preferences.`;
  } else {
    analysis = `You demonstrate a blend of ${dominantTypes.join(' and ')} characteristics, giving you versatility in different situations.`;
  }
  
  return {
    isBalanced,
    dominantTypes,
    analysis,
  };
}