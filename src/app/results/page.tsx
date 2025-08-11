'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { useAssessmentStore } from '@/lib/store';
import ResultsDisplay from '@/components/ResultsDisplay';

export default function ResultsPage() {
  const router = useRouter();
  const { result, isComplete } = useAssessmentStore();

  // Redirect if no results available
  React.useEffect(() => {
    if (!result || !isComplete) {
      router.push('/');
    }
  }, [result, isComplete, router]);

  if (!result) {
    return (
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        minHeight: '100vh',
        fontSize: '1.125rem',
        color: '#6b7280'
      }}>
        No results found. Please complete the assessment first.
      </div>
    );
  }

  return <ResultsDisplay result={result} />;
}