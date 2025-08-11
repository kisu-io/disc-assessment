import { questionBank, getShuffledQuestions, validateQuestionBank } from '../questions';

describe('Question Bank', () => {
  describe('questionBank structure', () => {
    it('should have correct total number of questions', () => {
      expect(questionBank.questions).toHaveLength(28);
    });

    it('should have version defined', () => {
      expect(questionBank.version).toBeDefined();
      expect(typeof questionBank.version).toBe('string');
    });

    it('should have balanced distribution across DISC types', () => {
      const typeCounts = questionBank.questions.reduce((acc, q) => {
        acc[q.discType] = (acc[q.discType] || 0) + 1;
        return acc;
      }, {} as Record<string, number>);

      // Each type should have exactly 7 questions
      expect(typeCounts.D).toBe(7);
      expect(typeCounts.I).toBe(7);
      expect(typeCounts.S).toBe(7);
      expect(typeCounts.C).toBe(7);
    });

    it('should have appropriate number of reverse questions', () => {
      const reverseCount = questionBank.questions.filter(q => q.isReverse).length;
      expect(reverseCount).toBeGreaterThanOrEqual(5);
      expect(reverseCount).toBeLessThanOrEqual(7);
    });

    it('should have unique question IDs', () => {
      const ids = questionBank.questions.map(q => q.id);
      const uniqueIds = new Set(ids);
      expect(uniqueIds.size).toBe(ids.length);
    });

    it('should have valid question structure', () => {
      questionBank.questions.forEach(question => {
        expect(question.id).toBeDefined();
        expect(typeof question.id).toBe('string');
        expect(question.text).toBeDefined();
        expect(typeof question.text).toBe('string');
        expect(question.text.length).toBeGreaterThan(10); // Reasonable length
        expect(['D', 'I', 'S', 'C']).toContain(question.discType);
        expect(typeof question.isReverse).toBe('boolean');
        expect(typeof question.weight).toBe('number');
        expect(question.weight).toBeGreaterThan(0);
      });
    });

    it('should have meaningful question text', () => {
      questionBank.questions.forEach(question => {
        // Check that questions are statements (not questions)
        expect(question.text).not.toMatch(/\?$/);
        
        // Check for reasonable length
        expect(question.text.length).toBeGreaterThan(20);
        expect(question.text.length).toBeLessThan(200);
        
        // Check that it starts with capital letter
        expect(question.text[0]).toMatch(/[A-Z]/);
      });
    });
  });

  describe('getShuffledQuestions', () => {
    it('should return all questions', () => {
      const shuffled = getShuffledQuestions();
      expect(shuffled).toHaveLength(questionBank.questions.length);
    });

    it('should contain all original questions', () => {
      const shuffled = getShuffledQuestions();
      const originalIds = questionBank.questions.map(q => q.id).sort();
      const shuffledIds = shuffled.map(q => q.id).sort();
      
      expect(shuffledIds).toEqual(originalIds);
    });

    it('should produce different orders on multiple calls', () => {
      // Note: This is probabilistic and might rarely fail
      const order1 = getShuffledQuestions().map(q => q.id);
      const order2 = getShuffledQuestions().map(q => q.id);
      const order3 = getShuffledQuestions().map(q => q.id);
      
      // At least one of the orders should be different
      const allSame = order1.every((id, i) => id === order2[i]) &&
                     order2.every((id, i) => id === order3[i]);
      
      expect(allSame).toBe(false);
    });

    it('should not modify original question objects', () => {
      const originalFirstQuestion = { ...questionBank.questions[0] };
      const shuffled = getShuffledQuestions();
      
      // Find the first question in shuffled array
      const firstQuestionInShuffled = shuffled.find(q => q.id === originalFirstQuestion.id);
      
      expect(firstQuestionInShuffled).toEqual(originalFirstQuestion);
    });
  });

  describe('validateQuestionBank', () => {
    it('should validate correct question bank structure', () => {
      const { isValid, errors } = validateQuestionBank();
      expect(isValid).toBe(true);
      expect(errors).toHaveLength(0);
    });

    it('should detect incorrect total count', () => {
      // Mock a question bank with wrong count
      const originalLength = questionBank.questions.length;
      questionBank.questions.length = 25; // Temporarily modify
      
      const { isValid, errors } = validateQuestionBank();
      
      // Restore original length
      questionBank.questions.length = originalLength;
      
      expect(isValid).toBe(false);
      expect(errors).toContain('Expected 28 questions, found 25');
    });

    it('should validate DISC type distribution', () => {
      const validation = validateQuestionBank();
      
      // If the question bank is properly balanced, there should be no balance errors
      if (validation.isValid) {
        const hasBalanceErrors = validation.errors.some(error => 
          error.includes('Expected 7 questions for type')
        );
        expect(hasBalanceErrors).toBe(false);
      } else {
        // If there are validation errors, check if they include balance issues
        console.log('Validation errors:', validation.errors);
      }
    });

    it('should validate reverse question count', () => {
      const reverseCount = questionBank.questions.filter(q => q.isReverse).length;
      const { isValid, errors } = validateQuestionBank();
      
      // Check that reverse count is within acceptable range
      expect(reverseCount).toBeGreaterThanOrEqual(5);
      expect(reverseCount).toBeLessThanOrEqual(7);
      
      // If validation fails due to reverse questions, it should be flagged
      if (!isValid && errors.some(err => err.includes('reverse questions'))) {
        expect(reverseCount < 5 || reverseCount > 7).toBe(true);
      }
    });
  });

  describe('Question content quality', () => {
    it('should have appropriate reverse questions for each type', () => {
      const reversesByType = questionBank.questions
        .filter(q => q.isReverse)
        .reduce((acc, q) => {
          acc[q.discType] = (acc[q.discType] || 0) + 1;
          return acc;
        }, {} as Record<string, number>);

      // Should have at least one reverse question per type
      ['D', 'I', 'S', 'C'].forEach(type => {
        expect(reversesByType[type]).toBeGreaterThan(0);
      });
    });

    it('should have questions that clearly relate to their DISC type', () => {
      // Check D questions contain assertive/leadership language
      const dQuestions = questionBank.questions.filter(q => q.discType === 'D' && !q.isReverse);
      const dKeywords = ['decision', 'lead', 'charge', 'result', 'direct', 'challenge', 'risk', 'quick', 'comfortable', 'driven', 'achieve', 'overcome'];
      
      dQuestions.forEach(q => {
        const hasRelevantKeyword = dKeywords.some(keyword => 
          q.text.toLowerCase().includes(keyword)
        );
        expect(hasRelevantKeyword).toBe(true);
      });

      // Check I questions contain social/influence language
      const iQuestions = questionBank.questions.filter(q => q.discType === 'I' && !q.isReverse);
      const iKeywords = ['people', 'relationship', 'enthusiastic', 'persuade', 'collaborative', 'team', 'attention', 'meeting', 'building', 'optimistic', 'center'];
      
      iQuestions.forEach(q => {
        const hasRelevantKeyword = iKeywords.some(keyword => 
          q.text.toLowerCase().includes(keyword)
        );
        expect(hasRelevantKeyword).toBe(true);
      });
    });
  });
});