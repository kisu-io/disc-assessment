'use client';

import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAssessmentStore } from '@/lib/store';
import AssessmentQuestion from '@/components/AssessmentQuestion';

export default function AssessmentPage() {
  const router = useRouter();
  const { 
    questions, 
    isComplete, 
    startAssessment, 
    getCurrentQuestion 
  } = useAssessmentStore();

  useEffect(() => {
    // Initialize assessment if not already started
    if (questions.length === 0 && !isComplete) {
      startAssessment();
    }
  }, [questions.length, isComplete, startAssessment]);

  useEffect(() => {
    // Redirect to results if assessment is complete
    if (isComplete) {
      router.push('/results');
    }
  }, [isComplete, router]);

  const currentQuestion = getCurrentQuestion();

  if (questions.length === 0 || !currentQuestion) {
    return (
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        minHeight: '100vh',
        fontSize: '1.125rem',
        color: '#6b7280'
      }}>
        Loading assessment...
      </div>
    );
  }

  return <AssessmentQuestion />;
}