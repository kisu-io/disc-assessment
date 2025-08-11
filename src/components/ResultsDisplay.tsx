'use client';

import React, { useState } from 'react';
import styled from 'styled-components';
import { Container, Card, Button } from '@/lib/styled-components';
import { theme } from '@/lib/theme';
import { DISCResult } from '@/lib/types';
import { getScoreInterpretation, getBalanceAnalysis } from '@/lib/scoring';
import RadarChart from './RadarChart';
import { useAssessmentStore } from '@/lib/store';
import { useRouter } from 'next/navigation';

const ResultsContainer = styled.div`
  max-width: 1000px;
  margin: 0 auto;
`;

const Header = styled.div`
  text-align: center;
  margin-bottom: ${theme.spacing.xxl};
`;

const Title = styled.h1`
  font-size: ${theme.fontSizes['4xl']};
  font-weight: ${theme.fontWeights.bold};
  color: ${theme.colors.gray[900]};
  margin-bottom: ${theme.spacing.md};
`;

const Subtitle = styled.p`
  font-size: ${theme.fontSizes.xl};
  color: ${theme.colors.gray[600]};
  margin-bottom: ${theme.spacing.lg};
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
  
  .type-title {
    font-size: ${theme.fontSizes['3xl']};
    margin-bottom: ${theme.spacing.md};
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

const DetailsGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: ${theme.spacing.xl};
  margin: ${theme.spacing.xxl} 0;
  
  @media (min-width: 768px) {
    grid-template-columns: 1fr 1fr;
  }
`;

const DetailSection = styled(Card)`
  h3 {
    font-size: ${theme.fontSizes.xl};
    font-weight: ${theme.fontWeights.semibold};
    color: ${theme.colors.gray[900]};
    margin-bottom: ${theme.spacing.md};
    display: flex;
    align-items: center;
    gap: ${theme.spacing.sm};
  }
  
  ul {
    list-style: none;
    padding: 0;
  }
  
  li {
    padding: ${theme.spacing.sm} 0;
    border-bottom: 1px solid ${theme.colors.gray[100]};
    color: ${theme.colors.gray[700]};
    line-height: 1.5;
    
    &:last-child {
      border-bottom: none;
    }
    
    &::before {
      content: '✓';
      color: ${theme.colors.success};
      font-weight: bold;
      margin-right: ${theme.spacing.sm};
    }
  }
`;

const WatchOutSection = styled(DetailSection)`
  li::before {
    content: '⚠️';
    margin-right: ${theme.spacing.sm};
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

const ShareButton = styled(Button)<{ copied?: boolean }>`
  ${props => props.copied && `
    background-color: ${theme.colors.success};
    &:hover {
      background-color: ${theme.colors.success};
    }
  `}
`;

const BalanceAnalysis = styled(Card)`
  background: ${theme.colors.gray[50]};
  border: 1px solid ${theme.colors.gray[200]};
  margin: ${theme.spacing.xl} 0;
  
  h3 {
    font-size: ${theme.fontSizes.lg};
    font-weight: ${theme.fontWeights.semibold};
    color: ${theme.colors.gray[900]};
    margin-bottom: ${theme.spacing.md};
  }
  
  p {
    color: ${theme.colors.gray[700]};
    line-height: 1.6;
  }
`;

const PrintableDate = styled.p`
  color: ${theme.colors.gray[500]};
  font-size: ${theme.fontSizes.sm};
  text-align: center;
  margin-top: ${theme.spacing.xl};
  
  @media print {
    display: block;
  }
`;

interface ResultsDisplayProps {
  result: DISCResult;
}

export default function ResultsDisplay({ result }: ResultsDisplayProps) {
  const router = useRouter();
  const { resetAssessment } = useAssessmentStore();
  const [copiedSummary, setCopiedSummary] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  const { normalizedScores, primaryType, secondaryType, profile } = result;
  const balanceAnalysis = getBalanceAnalysis(normalizedScores);

  const handleCopySummary = async () => {
    const summary = `
DISC Assessment Results

Primary Type: ${profile.title} (${primaryType})
${secondaryType ? `Secondary Type: ${secondaryType}` : ''}

Scores:
- Dominance (D): ${normalizedScores.D}% (${getScoreInterpretation(normalizedScores.D)})
- Influence (I): ${normalizedScores.I}% (${getScoreInterpretation(normalizedScores.I)})
- Steadiness (S): ${normalizedScores.S}% (${getScoreInterpretation(normalizedScores.S)})
- Conscientiousness (C): ${normalizedScores.C}% (${getScoreInterpretation(normalizedScores.C)})

${profile.description}

Strengths:
${profile.strengths.map(s => `• ${s}`).join('\n')}

Watch-outs:
${profile.watchOuts.map(w => `• ${w}`).join('\n')}

Communication Tips:
${profile.communicationTips.map(t => `• ${t}`).join('\n')}
    `.trim();

    try {
      await navigator.clipboard.writeText(summary);
      setCopiedSummary(true);
      setTimeout(() => setCopiedSummary(false), 2000);
    } catch (err) {
      console.error('Failed to copy summary:', err);
    }
  };

  const handleShare = async () => {
    // Create shareable URL with encoded results
    const encodedResult = btoa(JSON.stringify({
      scores: normalizedScores,
      primaryType,
      secondaryType,
      timestamp: result.timestamp,
      version: result.version,
    }));
    
    const shareUrl = `${window.location.origin}/shared/${encodedResult}`;
    
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    } catch (err) {
      console.error('Failed to copy share link:', err);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const handleRetake = () => {
    resetAssessment();
    router.push('/');
  };

  return (
    <Container>
      <ResultsContainer>
        <Header>
          <Title>Your DISC Assessment Results</Title>
          <Subtitle>
            Completed on {new Date(result.timestamp).toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
              hour: '2-digit',
              minute: '2-digit'
            })}
          </Subtitle>
        </Header>

        <PrimaryTypeCard color={theme.colors.disc[primaryType]}>
          <h2 className="type-title">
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
                <div className="score">{normalizedScores[type]}%</div>
                <div className="interpretation">
                  {getScoreInterpretation(normalizedScores[type])}
                </div>
              </ScoreCard>
            );
          })}
        </ScoresGrid>

        <RadarChart scores={normalizedScores} />

        <BalanceAnalysis>
          <h3>Profile Analysis</h3>
          <p>{balanceAnalysis.analysis}</p>
        </BalanceAnalysis>

        <DetailsGrid>
          <DetailSection>
            <h3>
              💪 Your Strengths
            </h3>
            <ul>
              {profile.strengths.map((strength, index) => (
                <li key={index}>{strength}</li>
              ))}
            </ul>
          </DetailSection>

          <WatchOutSection>
            <h3>
              ⚠️ Watch-outs
            </h3>
            <ul>
              {profile.watchOuts.map((watchOut, index) => (
                <li key={index}>{watchOut}</li>
              ))}
            </ul>
          </WatchOutSection>

          <DetailSection>
            <h3>
              💬 Communication Tips
            </h3>
            <ul>
              {profile.communicationTips.map((tip, index) => (
                <li key={index}>{tip}</li>
              ))}
            </ul>
          </DetailSection>

          <DetailSection>
            <h3>
              🎯 Work Preferences
            </h3>
            <ul>
              {profile.workPreferences.map((preference, index) => (
                <li key={index}>{preference}</li>
              ))}
            </ul>
          </DetailSection>
        </DetailsGrid>

        <ActionButtons className="no-print">
          <ShareButton 
            copied={copiedSummary} 
            onClick={handleCopySummary}
            aria-label="Copy summary to clipboard"
          >
            {copiedSummary ? 'Copied!' : 'Copy Summary'}
          </ShareButton>
          
          <Button 
            variant="outline" 
            onClick={handleShare}
            aria-label="Copy shareable link"
          >
            {copiedLink ? 'Link Copied!' : 'Share Results'}
          </Button>
          
          <Button 
            variant="outline" 
            onClick={handlePrint}
            aria-label="Print results"
          >
            Print Results
          </Button>
          
          <Button 
            variant="secondary" 
            onClick={handleRetake}
            aria-label="Retake assessment"
          >
            Take Again
          </Button>
        </ActionButtons>

        <PrintableDate>
          Assessment completed: {new Date(result.timestamp).toLocaleString()}
        </PrintableDate>
      </ResultsContainer>
    </Container>
  );
}