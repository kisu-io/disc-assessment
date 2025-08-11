'use client';

import React from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Container, Card, Button } from '@/lib/styled-components';
import styled from 'styled-components';
import { theme } from '@/lib/theme';
import { DISCResult, DISCType } from '@/lib/types';
import { discProfiles } from '@/lib/profiles';
import { getScoreInterpretation, getBalanceAnalysis } from '@/lib/scoring';
import RadarChart from '@/components/RadarChart';

const Header = styled.div`
  text-align: center;
  margin-bottom: ${theme.spacing.xxl};
`;

const Title = styled.h1`
  font-size: ${theme.fontSizes['3xl']};
  font-weight: ${theme.fontWeights.bold};
  color: ${theme.colors.gray[900]};
  margin-bottom: ${theme.spacing.md};
`;

const Subtitle = styled.p`
  font-size: ${theme.fontSizes.lg};
  color: ${theme.colors.gray[600]};
`;

const PrimaryTypeCard = styled(Card)<{ color: string }>`
  border-left: 6px solid ${props => props.color};
  margin-bottom: ${theme.spacing.xl};
  
  h2 {
    font-size: ${theme.fontSizes['2xl']};
    font-weight: ${theme.fontWeights.bold};
    color: ${props => props.color};
    margin-bottom: ${theme.spacing.sm};
  }
`;

const ScoresGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: ${theme.spacing.lg};
  margin: ${theme.spacing.xl} 0;
`;

const ScoreCard = styled.div<{ color: string; isPrimary?: boolean }>`
  background: white;
  border: 2px solid ${props => props.isPrimary ? props.color : `${props.color}30`};
  border-radius: ${theme.borderRadius.lg};
  padding: ${theme.spacing.lg};
  text-align: center;
  position: relative;
  
  ${props => props.isPrimary && `
    background: ${props.color}10;
    
    &::before {
      content: 'Primary';
      position: absolute;
      top: -8px;
      left: 50%;
      transform: translateX(-50%);
      background: ${props.color};
      color: white;
      padding: 2px 12px;
      border-radius: 12px;
      font-size: ${theme.fontSizes.xs};
      font-weight: ${theme.fontWeights.semibold};
    }
  `}
  
  h3 {
    color: ${props => props.color};
    font-size: ${theme.fontSizes.lg};
    font-weight: ${theme.fontWeights.semibold};
    margin-bottom: ${theme.spacing.sm};
  }
  
  .score {
    font-size: ${theme.fontSizes['3xl']};
    font-weight: ${theme.fontWeights.bold};
    color: ${props => props.color};
    margin-bottom: ${theme.spacing.xs};
  }
  
  .interpretation {
    color: ${theme.colors.gray[600]};
    font-size: ${theme.fontSizes.sm};
  }
`;

const ActionButtons = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.md};
  align-items: center;
  margin: ${theme.spacing.xxl} 0;
  
  @media (min-width: 640px) {
    flex-direction: row;
    justify-content: center;
  }
`;

const ErrorMessage = styled.div`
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

interface SharedResultData {
  scores: { D: number; I: number; S: number; C: number };
  primaryType: DISCType;
  secondaryType: DISCType | null;
  timestamp: string;
  version: string;
}

export default function SharedResultsPage() {
  const params = useParams();
  const router = useRouter();
  const encodedResults = params?.results as string;
  
  const [resultData, setResultData] = React.useState<SharedResultData | null>(null);
  const [error, setError] = React.useState<string>('');

  React.useEffect(() => {
    if (!encodedResults) {
      setError('No results data provided');
      return;
    }

    try {
      const decoded = atob(encodedResults);
      const data = JSON.parse(decoded) as SharedResultData;
      
      // Validate the data structure
      if (!data.scores || !data.primaryType || !data.timestamp || !data.version) {
        throw new Error('Invalid data structure');
      }

      setResultData(data);
    } catch (err) {
      console.error('Error decoding shared results:', err);
      setError('Invalid or corrupted results data');
    }
  }, [encodedResults]);

  if (error) {
    return (
      <Container>
        <Card>
          <ErrorMessage>
            <h2>Unable to Load Results</h2>
            <p>{error}</p>
            <Button onClick={() => router.push('/')}>
              Take Assessment
            </Button>
          </ErrorMessage>
        </Card>
      </Container>
    );
  }

  if (!resultData) {
    return (
      <Container>
        <Card>
          <div style={{ 
            display: 'flex', 
            justifyContent: 'center', 
            alignItems: 'center', 
            minHeight: '200px',
            fontSize: '1.125rem',
            color: '#6b7280'
          }}>
            Loading shared results...
          </div>
        </Card>
      </Container>
    );
  }

  const { scores, primaryType, secondaryType, timestamp } = resultData;
  const profile = discProfiles[primaryType];
  const balanceAnalysis = getBalanceAnalysis(scores);

  return (
    <Container>
      <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
        <Header>
          <Title>DISC Assessment Results</Title>
          <Subtitle>
            Shared on {new Date(timestamp).toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'long',
              day: 'numeric'
            })}
          </Subtitle>
        </Header>

        <PrimaryTypeCard color={theme.colors.disc[primaryType]}>
          <h2>
            {profile.title} ({primaryType})
            {secondaryType && <span> with {secondaryType} tendencies</span>}
          </h2>
          <p>{profile.description}</p>
        </PrimaryTypeCard>

        <ScoresGrid>
          {(['D', 'I', 'S', 'C'] as const).map((type) => {
            const typeNames = {
              D: 'Dominance',
              I: 'Influence', 
              S: 'Steadiness',
              C: 'Conscientiousness'
            };
            
            return (
              <ScoreCard
                key={type}
                color={theme.colors.disc[type]}
                isPrimary={type === primaryType}
              >
                <h3>{typeNames[type]} ({type})</h3>
                <div className="score">{scores[type]}%</div>
                <div className="interpretation">
                  {getScoreInterpretation(scores[type])}
                </div>
              </ScoreCard>
            );
          })}
        </ScoresGrid>

        <RadarChart scores={scores} />

        <Card style={{ background: theme.colors.gray[50], border: `1px solid ${theme.colors.gray[200]}` }}>
          <h3 style={{ 
            fontSize: theme.fontSizes.lg, 
            fontWeight: theme.fontWeights.semibold, 
            color: theme.colors.gray[900], 
            marginBottom: theme.spacing.md 
          }}>
            Profile Analysis
          </h3>
          <p style={{ color: theme.colors.gray[700], lineHeight: 1.6 }}>
            {balanceAnalysis.analysis}
          </p>
        </Card>

        <ActionButtons>
          <Button onClick={() => router.push('/')}>
            Take Your Own Assessment
          </Button>
          <Button variant="outline" onClick={() => window.print()}>
            Print Results
          </Button>
        </ActionButtons>
      </div>
    </Container>
  );
}