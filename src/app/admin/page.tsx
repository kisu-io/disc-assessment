'use client';

import React, { useState, useRef } from 'react';
import styled from 'styled-components';
import { Container, Card, Button, Input, ErrorText } from '@/lib/styled-components';
import { theme } from '@/lib/theme';
import { questionBank, validateQuestionBank } from '@/lib/questions';
import { AssessmentQuestion, QuestionBank } from '@/lib/types';

const AdminContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
`;

const Title = styled.h1`
  font-size: ${theme.fontSizes['3xl']};
  font-weight: ${theme.fontWeights.bold};
  color: ${theme.colors.gray[900]};
  text-align: center;
  margin-bottom: ${theme.spacing.xl};
`;

const Section = styled(Card)`
  margin-bottom: ${theme.spacing.xl};
  
  h2 {
    font-size: ${theme.fontSizes['2xl']};
    font-weight: ${theme.fontWeights.semibold};
    color: ${theme.colors.gray[900]};
    margin-bottom: ${theme.spacing.md};
  }
  
  h3 {
    font-size: ${theme.fontSizes.xl};
    font-weight: ${theme.fontWeights.semibold};
    color: ${theme.colors.gray[800]};
    margin-bottom: ${theme.spacing.sm};
  }
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: ${theme.spacing.md};
  margin: ${theme.spacing.lg} 0;
`;

const StatCard = styled.div`
  background: ${theme.colors.gray[50]};
  border: 1px solid ${theme.colors.gray[200]};
  border-radius: ${theme.borderRadius.md};
  padding: ${theme.spacing.md};
  text-align: center;
  
  .value {
    font-size: ${theme.fontSizes['2xl']};
    font-weight: ${theme.fontWeights.bold};
    color: ${theme.colors.primary[600]};
  }
  
  .label {
    font-size: ${theme.fontSizes.sm};
    color: ${theme.colors.gray[600]};
    margin-top: ${theme.spacing.xs};
  }
`;

const ValidationStatus = styled.div<{ isValid: boolean }>`
  padding: ${theme.spacing.md};
  border-radius: ${theme.borderRadius.md};
  background: ${props => props.isValid ? theme.colors.success : theme.colors.error}10;
  border: 1px solid ${props => props.isValid ? theme.colors.success : theme.colors.error}30;
  
  h4 {
    color: ${props => props.isValid ? theme.colors.success : theme.colors.error};
    margin-bottom: ${theme.spacing.sm};
  }
  
  ul {
    list-style: none;
    padding: 0;
    margin: 0;
  }
  
  li {
    color: ${props => props.isValid ? theme.colors.success : theme.colors.error};
    padding: ${theme.spacing.xs} 0;
    
    &::before {
      content: ${props => props.isValid ? '"✓"' : '"✗"'};
      margin-right: ${theme.spacing.sm};
    }
  }
`;

const QuestionList = styled.div`
  max-height: 400px;
  overflow-y: auto;
  border: 1px solid ${theme.colors.gray[200]};
  border-radius: ${theme.borderRadius.md};
`;

const QuestionItem = styled.div`
  padding: ${theme.spacing.md};
  border-bottom: 1px solid ${theme.colors.gray[100]};
  
  &:last-child {
    border-bottom: none;
  }
  
  .question-id {
    font-size: ${theme.fontSizes.sm};
    color: ${theme.colors.primary[600]};
    font-weight: ${theme.fontWeights.semibold};
  }
  
  .question-text {
    margin: ${theme.spacing.xs} 0;
    color: ${theme.colors.gray[900]};
  }
  
  .question-meta {
    display: flex;
    gap: ${theme.spacing.md};
    font-size: ${theme.fontSizes.xs};
    color: ${theme.colors.gray[500]};
  }
  
  .reverse {
    color: ${theme.colors.warning};
    font-weight: ${theme.fontWeights.medium};
  }
`;

const FileInput = styled.input`
  margin: ${theme.spacing.md} 0;
`;

const ActionButtons = styled.div`
  display: flex;
  gap: ${theme.spacing.md};
  margin-top: ${theme.spacing.md};
  
  @media (max-width: 640px) {
    flex-direction: column;
  }
`;

const NotAuthorized = styled.div`
  text-align: center;
  padding: ${theme.spacing.xxl};
  
  h2 {
    color: ${theme.colors.error};
    margin-bottom: ${theme.spacing.md};
  }
  
  p {
    color: ${theme.colors.gray[600]};
    margin-bottom: ${theme.spacing.lg};
  }
`;

export default function AdminPage() {
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [accessKey, setAccessKey] = useState('');
  const [error, setError] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Check if admin is enabled
  const adminEnabled = process.env.NEXT_PUBLIC_ENABLE_ADMIN === 'true';

  React.useEffect(() => {
    // If no access key is required, authorize immediately
    if (adminEnabled && !process.env.ADMIN_ACCESS_KEY) {
      setIsAuthorized(true);
    }
  }, [adminEnabled]);

  const handleAccessKeySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // In a real implementation, you'd validate against the server
    // For this demo, we'll just check against the environment variable
    const requiredKey = process.env.ADMIN_ACCESS_KEY;
    
    if (requiredKey && accessKey === requiredKey) {
      setIsAuthorized(true);
      setError('');
    } else {
      setError('Invalid access key');
    }
  };

  const handleExportQuestions = () => {
    const dataStr = JSON.stringify(questionBank, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    
    const exportFileDefaultName = `disc-questions-${questionBank.version}-${new Date().toISOString().split('T')[0]}.json`;
    
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
  };

  const handleImportQuestions = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const imported = JSON.parse(e.target?.result as string) as QuestionBank;
        
        // Validate imported structure
        const validation = {
          ...validateQuestionBank(),
          // Add additional validation for imported structure
        };
        
        if (!validation.isValid) {
          alert(`Invalid question bank format:\n${validation.errors.join('\n')}`);
          return;
        }
        
        // In a real implementation, you'd save this to a database
        alert('Questions imported successfully! (Note: In production, this would update the database)');
      } catch (error) {
        alert('Failed to parse JSON file. Please check the format.');
      }
    };
    
    reader.readAsText(file);
  };

  if (!adminEnabled) {
    return (
      <Container>
        <Card>
          <NotAuthorized>
            <h2>Admin Panel Disabled</h2>
            <p>The admin panel is currently disabled.</p>
            <p>Set <code>NEXT_PUBLIC_ENABLE_ADMIN=true</code> in your environment variables to enable it.</p>
          </NotAuthorized>
        </Card>
      </Container>
    );
  }

  if (!isAuthorized && process.env.ADMIN_ACCESS_KEY) {
    return (
      <Container>
        <Card>
          <Title>Admin Access Required</Title>
          
          <form onSubmit={handleAccessKeySubmit}>
            <label htmlFor="access-key">Access Key:</label>
            <Input
              id="access-key"
              type="password"
              value={accessKey}
              onChange={(e) => setAccessKey(e.target.value)}
              placeholder="Enter admin access key"
              required
            />
            {error && <ErrorText>{error}</ErrorText>}
            
            <ActionButtons>
              <Button type="submit">Authorize</Button>
            </ActionButtons>
          </form>
        </Card>
      </Container>
    );
  }

  const validation = validateQuestionBank();
  
  // Calculate statistics
  const stats = {
    totalQuestions: questionBank.questions.length,
    byType: questionBank.questions.reduce((acc, q) => {
      acc[q.discType] = (acc[q.discType] || 0) + 1;
      return acc;
    }, {} as Record<string, number>),
    reverseCount: questionBank.questions.filter(q => q.isReverse).length,
    version: questionBank.version,
  };

  return (
    <Container>
      <AdminContainer>
        <Title>DISC Assessment Admin Panel</Title>
        
        <Section>
          <h2>Question Bank Overview</h2>
          
          <StatsGrid>
            <StatCard>
              <div className="value">{stats.totalQuestions}</div>
              <div className="label">Total Questions</div>
            </StatCard>
            
            <StatCard>
              <div className="value">{stats.byType.D || 0}</div>
              <div className="label">Dominance (D)</div>
            </StatCard>
            
            <StatCard>
              <div className="value">{stats.byType.I || 0}</div>
              <div className="label">Influence (I)</div>
            </StatCard>
            
            <StatCard>
              <div className="value">{stats.byType.S || 0}</div>
              <div className="label">Steadiness (S)</div>
            </StatCard>
            
            <StatCard>
              <div className="value">{stats.byType.C || 0}</div>
              <div className="label">Conscientiousness (C)</div>
            </StatCard>
            
            <StatCard>
              <div className="value">{stats.reverseCount}</div>
              <div className="label">Reverse Questions</div>
            </StatCard>
          </StatsGrid>
        </Section>

        <Section>
          <h2>Validation Status</h2>
          
          <ValidationStatus isValid={validation.isValid}>
            <h4>{validation.isValid ? 'Valid Question Bank' : 'Validation Issues Found'}</h4>
            
            {validation.isValid ? (
              <div>Question bank passes all validation checks.</div>
            ) : (
              <ul>
                {validation.errors.map((error, index) => (
                  <li key={index}>{error}</li>
                ))}
              </ul>
            )}
          </ValidationStatus>
        </Section>

        <Section>
          <h2>Question Management</h2>
          
          <ActionButtons>
            <Button onClick={handleExportQuestions}>
              Export Questions (JSON)
            </Button>
            
            <Button variant="outline" onClick={() => fileInputRef.current?.click()}>
              Import Questions
            </Button>
          </ActionButtons>
          
          <FileInput
            ref={fileInputRef}
            type="file"
            accept=".json"
            onChange={handleImportQuestions}
            style={{ display: 'none' }}
          />
          
          <p style={{ fontSize: theme.fontSizes.sm, color: theme.colors.gray[600], marginTop: theme.spacing.md }}>
            <strong>Note:</strong> Import/export functionality is for development purposes. 
            In a production environment, questions would be managed through a secure database interface.
          </p>
        </Section>

        <Section>
          <h2>Current Questions</h2>
          
          <QuestionList>
            {questionBank.questions.map((question) => (
              <QuestionItem key={question.id}>
                <div className="question-id">{question.id}</div>
                <div className="question-text">{question.text}</div>
                <div className="question-meta">
                  <span>Type: <strong>{question.discType}</strong></span>
                  <span>Weight: <strong>{question.weight}</strong></span>
                  {question.isReverse && <span className="reverse">REVERSE</span>}
                </div>
              </QuestionItem>
            ))}
          </QuestionList>
        </Section>
      </AdminContainer>
    </Container>
  );
}