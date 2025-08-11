'use client';

import React, { useEffect, useCallback } from 'react';
import styled from 'styled-components';
import { useRouter } from 'next/navigation';
import { Container, Card, Button, ProgressBar } from '@/lib/styled-components';
import { theme } from '@/lib/theme';
import { useAssessmentStore } from '@/lib/store';
import { calculateResult } from '@/lib/scoring';

const QuestionContainer = styled.div`
  max-width: 600px;
  margin: 0 auto;
`;

const Header = styled.div`
  text-align: center;
  margin-bottom: ${theme.spacing.xxl};
`;

const ProgressContainer = styled.div`
  margin-bottom: ${theme.spacing.lg};
`;

const ProgressText = styled.p`
  color: ${theme.colors.gray[600]};
  font-size: ${theme.fontSizes.sm};
  text-align: center;
  margin-bottom: ${theme.spacing.sm};
`;

const QuestionText = styled.h2`
  font-size: ${theme.fontSizes['2xl']};
  font-weight: ${theme.fontWeights.semibold};
  color: ${theme.colors.gray[900]};
  text-align: center;
  line-height: 1.4;
  margin-bottom: ${theme.spacing.xxl};
`;

const ScaleContainer = styled.div`
  margin-bottom: ${theme.spacing.xxl};
`;

const ScaleLabels = styled.div`
  display: flex;
  justify-content: space-between;
  margin-bottom: ${theme.spacing.md};
  
  span {
    font-size: ${theme.fontSizes.sm};
    color: ${theme.colors.gray[600]};
    font-weight: ${theme.fontWeights.medium};
  }
`;

const ScaleOptions = styled.div`
  display: flex;
  justify-content: space-between;
  gap: ${theme.spacing.sm};
  margin-bottom: ${theme.spacing.lg};
`;

const ScaleButton = styled.button<{ selected: boolean }>`
  flex: 1;
  aspect-ratio: 1;
  border-radius: 50%;
  border: 2px solid ${props => props.selected ? theme.colors.primary[500] : theme.colors.gray[300]};
  background-color: ${props => props.selected ? theme.colors.primary[500] : 'white'};
  color: ${props => props.selected ? 'white' : theme.colors.gray[700]};
  font-weight: ${theme.fontWeights.semibold};
  font-size: ${theme.fontSizes.lg};
  cursor: pointer;
  transition: ${theme.transitions.default};
  
  &:hover:not(:disabled) {
    border-color: ${theme.colors.primary[400]};
    background-color: ${props => props.selected ? theme.colors.primary[600] : theme.colors.primary[50]};
  }
  
  &:focus-visible {
    outline: 2px solid ${theme.colors.primary[500]};
    outline-offset: 2px;
  }
  
  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
  
  @media (max-width: 480px) {
    font-size: ${theme.fontSizes.base};
  }
`;

const ScaleDescription = styled.div`
  display: flex;
  justify-content: space-between;
  
  span {
    font-size: ${theme.fontSizes.xs};
    color: ${theme.colors.gray[500]};
    text-align: center;
    max-width: 60px;
  }
`;

const NavigationContainer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: ${theme.spacing.md};
  margin-top: ${theme.spacing.xxl};
`;

const KeyboardHint = styled.p`
  color: ${theme.colors.gray[500]};
  font-size: ${theme.fontSizes.xs};
  text-align: center;
  margin-top: ${theme.spacing.lg};
  
  kbd {
    background: ${theme.colors.gray[100]};
    border: 1px solid ${theme.colors.gray[300]};
    border-radius: ${theme.borderRadius.sm};
    padding: 2px 4px;
    font-family: monospace;
    font-size: ${theme.fontSizes.xs};
  }
`;

export default function AssessmentQuestion() {
  const router = useRouter();
  const {
    getCurrentQuestion,
    getCurrentResponse,
    getProgress,
    canGoNext,
    canGoPrevious,
    answerQuestion,
    nextQuestion,
    previousQuestion,
    completeAssessment,
    currentQuestionIndex,
    questions,
    responses,
  } = useAssessmentStore();

  const currentQuestion = getCurrentQuestion();
  const currentResponse = getCurrentResponse();
  const progress = getProgress();

  const handleAnswerSelect = useCallback((score: number) => {
    if (currentQuestion) {
      answerQuestion(currentQuestion.id, score);
    }
  }, [currentQuestion, answerQuestion]);

  const handleNext = useCallback(async () => {
    if (canGoNext()) {
      nextQuestion();
    } else {
      // This is the last question, complete the assessment
      if (responses.length === questions.length) {
        try {
          const result = calculateResult(responses);
          completeAssessment(result);
          router.push('/results');
        } catch (error) {
          console.error('Error calculating results:', error);
        }
      }
    }
  }, [canGoNext, nextQuestion, responses, questions.length, completeAssessment, router]);

  const handlePrevious = useCallback(() => {
    if (canGoPrevious()) {
      previousQuestion();
    }
  }, [canGoPrevious, previousQuestion]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyPress = (event: KeyboardEvent) => {
      // Number keys 1-5 for scale selection
      if (event.key >= '1' && event.key <= '5' && !event.metaKey && !event.ctrlKey) {
        event.preventDefault();
        handleAnswerSelect(parseInt(event.key));
      }
      
      // Arrow keys for navigation
      if (event.key === 'ArrowLeft' && canGoPrevious()) {
        event.preventDefault();
        handlePrevious();
      }
      
      if (event.key === 'ArrowRight' && currentResponse) {
        event.preventDefault();
        handleNext();
      }
      
      // Enter to proceed if answered
      if (event.key === 'Enter' && currentResponse) {
        event.preventDefault();
        handleNext();
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [handleAnswerSelect, handleNext, handlePrevious, canGoPrevious, currentResponse]);

  if (!currentQuestion) {
    return null;
  }

  const isLastQuestion = currentQuestionIndex === questions.length - 1;

  return (
    <Container>
      <QuestionContainer>
        <Header>
          <ProgressContainer>
            <ProgressText>
              Question {currentQuestionIndex + 1} of {questions.length}
            </ProgressText>
            <ProgressBar 
              progress={progress} 
              role="progressbar"
              aria-valuenow={Math.round(progress)}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label={`Assessment progress: ${Math.round(progress)}% complete`}
            />
          </ProgressContainer>
        </Header>

        <Card>
          <QuestionText id="question-text" tabIndex={-1}>
            {currentQuestion.text}
          </QuestionText>

          <ScaleContainer>
            <ScaleLabels>
              <span>Strongly Disagree</span>
              <span>Strongly Agree</span>
            </ScaleLabels>

            <ScaleOptions role="radiogroup" aria-labelledby="question-text">
              {[1, 2, 3, 4, 5].map((score) => {
                const labels = {
                  1: 'Strongly disagree',
                  2: 'Disagree',
                  3: 'Neutral',
                  4: 'Agree',
                  5: 'Strongly agree'
                };
                
                return (
                  <ScaleButton
                    key={score}
                    selected={currentResponse?.score === score}
                    onClick={() => handleAnswerSelect(score)}
                    aria-label={`${labels[score as keyof typeof labels]} - ${score} out of 5`}
                    aria-pressed={currentResponse?.score === score}
                    role="radio"
                    aria-checked={currentResponse?.score === score}
                  >
                    {score}
                  </ScaleButton>
                );
              })}
            </ScaleOptions>

            <ScaleDescription>
              <span>Completely untrue for me</span>
              <span>Neutral</span>
              <span>Completely true for me</span>
            </ScaleDescription>
          </ScaleContainer>

          <NavigationContainer>
            <Button
              variant="secondary"
              onClick={handlePrevious}
              disabled={!canGoPrevious()}
              aria-label="Go to previous question"
            >
              Previous
            </Button>

            <Button
              onClick={handleNext}
              disabled={!currentResponse}
              aria-label={isLastQuestion ? 'Complete assessment' : 'Go to next question'}
            >
              {isLastQuestion ? 'Complete Assessment' : 'Next'}
            </Button>
          </NavigationContainer>

          <KeyboardHint>
            Use <kbd>1</kbd>-<kbd>5</kbd> to select, <kbd>←</kbd>/<kbd>→</kbd> to navigate, <kbd>Enter</kbd> to continue
          </KeyboardHint>
        </Card>
      </QuestionContainer>
    </Container>
  );
}