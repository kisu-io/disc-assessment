import {
  calculateRawScores,
  normalizeScores,
  determinePrimaryAndSecondary,
  calculateResult,
  validateResponses,
  getScoreInterpretation,
  getBalanceAnalysis,
} from '../scoring';
import { questionBank } from '../questions';
import { AssessmentResponse, DISCScores } from '../types';

describe('Scoring Engine', () => {
  // Sample responses for testing
  const sampleResponses: AssessmentResponse[] = questionBank.questions.map((q, index) => ({
    questionId: q.id,
    score: (index % 5) + 1, // Distribute scores 1-5
  }));

  describe('calculateRawScores', () => {
    it('should calculate raw scores correctly for regular questions', () => {
      const testResponses: AssessmentResponse[] = [
        { questionId: 'D1', score: 5 }, // Non-reverse D question
        { questionId: 'I1', score: 4 }, // Non-reverse I question
        { questionId: 'S1', score: 3 }, // Non-reverse S question
        { questionId: 'C1', score: 2 }, // Non-reverse C question
      ];

      const scores = calculateRawScores(testResponses);

      expect(scores.D).toBe(5);
      expect(scores.I).toBe(4);
      expect(scores.S).toBe(3);
      expect(scores.C).toBe(2);
    });

    it('should handle reverse-keyed questions correctly', () => {
      const testResponses: AssessmentResponse[] = [
        { questionId: 'D6', score: 5 }, // Reverse D question
        { questionId: 'I3', score: 4 }, // Reverse I question
      ];

      const scores = calculateRawScores(testResponses);

      // Reverse scoring: 5 becomes 1, 4 becomes 2
      expect(scores.D).toBe(1);
      expect(scores.I).toBe(2);
    });

    it('should apply question weights correctly', () => {
      const testResponses: AssessmentResponse[] = [
        { questionId: 'D1', score: 4 },
      ];

      const scores = calculateRawScores(testResponses);

      // Weight is 1.0, so score should be 4 * 1.0 = 4
      expect(scores.D).toBe(4);
    });
  });

  describe('normalizeScores', () => {
    it('should normalize scores to 0-100 scale correctly', () => {
      const rawScores: DISCScores = {
        D: 35, // Max possible (7 questions * 5 points)
        I: 28, // 80% of max
        S: 21, // 60% of max
        C: 7,  // 20% of max
      };

      const normalized = normalizeScores(rawScores);

      expect(normalized.D).toBe(100);
      expect(normalized.I).toBe(80);
      expect(normalized.S).toBe(60);
      expect(normalized.C).toBe(20);
    });

    it('should round normalized scores correctly', () => {
      const rawScores: DISCScores = {
        D: 26.25, // Should round to 75%
        I: 26.75, // Should round to 76%
        S: 0,
        C: 0,
      };

      const normalized = normalizeScores(rawScores);

      expect(normalized.D).toBe(75);
      expect(normalized.I).toBe(76);
    });
  });

  describe('determinePrimaryAndSecondary', () => {
    it('should identify primary type correctly', () => {
      const scores: DISCScores = {
        D: 85,
        I: 60,
        S: 45,
        C: 30,
      };

      const { primaryType, secondaryType } = determinePrimaryAndSecondary(scores);

      expect(primaryType).toBe('D');
      expect(secondaryType).toBe('I'); // Above 60% threshold
    });

    it('should handle ties with tie-break rules', () => {
      const scores: DISCScores = {
        D: 80,
        I: 80, // Tied for primary
        S: 65,
        C: 40,
      };

      const { primaryType, secondaryType } = determinePrimaryAndSecondary(scores);

      // D should win tie-break based on DISC ordering (D > I > S > C)
      expect(primaryType).toBe('D');
      expect(secondaryType).toBe('I');
    });

    it('should not return secondary type if below 60% threshold', () => {
      const scores: DISCScores = {
        D: 90,
        I: 55, // Below 60% threshold
        S: 40,
        C: 30,
      };

      const { primaryType, secondaryType } = determinePrimaryAndSecondary(scores);

      expect(primaryType).toBe('D');
      expect(secondaryType).toBe(null);
    });
  });

  describe('validateResponses', () => {
    it('should validate correct number of responses', () => {
      const { isValid, errors } = validateResponses(sampleResponses);
      expect(isValid).toBe(true);
      expect(errors).toHaveLength(0);
    });

    it('should reject incorrect number of responses', () => {
      const incompleteResponses = sampleResponses.slice(0, 20);
      const { isValid, errors } = validateResponses(incompleteResponses);
      
      expect(isValid).toBe(false);
      expect(errors).toContain('Expected 28 responses, received 20');
    });

    it('should reject invalid question IDs', () => {
      const invalidResponses: AssessmentResponse[] = [
        ...sampleResponses.slice(0, 27),
        { questionId: 'INVALID', score: 3 },
      ];
      
      const { isValid, errors } = validateResponses(invalidResponses);
      
      expect(isValid).toBe(false);
      expect(errors.some(err => err.includes('Invalid question IDs'))).toBe(true);
    });

    it('should reject scores outside valid range', () => {
      const invalidScoreResponses: AssessmentResponse[] = [
        ...sampleResponses.slice(0, 27),
        { questionId: sampleResponses[27].questionId, score: 6 }, // Invalid score
      ];
      
      const { isValid, errors } = validateResponses(invalidScoreResponses);
      
      expect(isValid).toBe(false);
      expect(errors.some(err => err.includes('Invalid scores found'))).toBe(true);
    });

    it('should detect duplicate responses', () => {
      const duplicateResponses = [
        ...sampleResponses,
        sampleResponses[0], // Duplicate
      ];
      
      const { isValid, errors } = validateResponses(duplicateResponses);
      
      expect(isValid).toBe(false);
      expect(errors).toContain('Duplicate question responses found');
    });
  });

  describe('calculateResult', () => {
    it('should calculate complete result successfully', () => {
      const result = calculateResult(sampleResponses);

      expect(result).toHaveProperty('rawScores');
      expect(result).toHaveProperty('normalizedScores');
      expect(result).toHaveProperty('primaryType');
      expect(result).toHaveProperty('profile');
      expect(result).toHaveProperty('timestamp');
      expect(result).toHaveProperty('version');
      
      // Check that all DISC types are represented in scores
      expect(typeof result.rawScores.D).toBe('number');
      expect(typeof result.rawScores.I).toBe('number');
      expect(typeof result.rawScores.S).toBe('number');
      expect(typeof result.rawScores.C).toBe('number');
      
      // Check normalized scores are percentages
      expect(result.normalizedScores.D).toBeGreaterThanOrEqual(0);
      expect(result.normalizedScores.D).toBeLessThanOrEqual(100);
    });

    it('should throw error for incomplete responses', () => {
      const incompleteResponses = sampleResponses.slice(0, 20);
      
      expect(() => {
        calculateResult(incompleteResponses);
      }).toThrow('Expected 28 responses, received 20');
    });
  });

  describe('getScoreInterpretation', () => {
    const testCases = [
      { score: 90, expected: 'Very High' },
      { score: 75, expected: 'High' },
      { score: 65, expected: 'Moderate-High' },
      { score: 50, expected: 'Moderate' },
      { score: 35, expected: 'Low-Moderate' },
      { score: 25, expected: 'Low' },
    ];

    testCases.forEach(({ score, expected }) => {
      it(`should interpret score ${score} as ${expected}`, () => {
        expect(getScoreInterpretation(score)).toBe(expected);
      });
    });
  });

  describe('getBalanceAnalysis', () => {
    it('should identify balanced profiles', () => {
      const balancedScores: DISCScores = {
        D: 55,
        I: 50,
        S: 55,
        C: 60,
      };

      const analysis = getBalanceAnalysis(balancedScores);

      expect(analysis.isBalanced).toBe(true);
      expect(analysis.analysis).toContain('balanced DISC profile');
    });

    it('should identify dominant single type', () => {
      const dominantScores: DISCScores = {
        D: 90,
        I: 40,
        S: 30,
        C: 20,
      };

      const analysis = getBalanceAnalysis(dominantScores);

      expect(analysis.isBalanced).toBe(false);
      expect(analysis.dominantTypes).toContain('D');
      expect(analysis.dominantTypes).toHaveLength(1);
      expect(analysis.analysis).toContain('clearly defined D style');
    });

    it('should identify blended types', () => {
      const blendedScores: DISCScores = {
        D: 80,
        I: 75, // Within 10 points of max
        S: 40,
        C: 30,
      };

      const analysis = getBalanceAnalysis(blendedScores);

      expect(analysis.isBalanced).toBe(false);
      expect(analysis.dominantTypes).toContain('D');
      expect(analysis.dominantTypes).toContain('I');
      expect(analysis.analysis).toContain('blend of D and I');
    });
  });
});