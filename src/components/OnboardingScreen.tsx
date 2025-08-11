'use client';

import React from 'react';
import styled from 'styled-components';
import { Container, Card, Button } from '@/lib/styled-components';
import { theme } from '@/lib/theme';
import { useRouter } from 'next/navigation';

const Title = styled.h1`
  font-size: ${theme.fontSizes['3xl']};
  font-weight: ${theme.fontWeights.bold};
  color: ${theme.colors.gray[900]};
  text-align: center;
  margin-bottom: ${theme.spacing.lg};
`;

const Subtitle = styled.p`
  font-size: ${theme.fontSizes.lg};
  color: ${theme.colors.gray[600]};
  text-align: center;
  margin-bottom: ${theme.spacing.xxl};
  line-height: 1.6;
`;

const DISCGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: ${theme.spacing.lg};
  margin: ${theme.spacing.xxl} 0;
`;

const DISCCard = styled.div<{ color: string }>`
  background: white;
  border: 2px solid ${props => props.color}20;
  border-radius: ${theme.borderRadius.lg};
  padding: ${theme.spacing.lg};
  text-align: center;
  
  h3 {
    color: ${props => props.color};
    font-size: ${theme.fontSizes.xl};
    font-weight: ${theme.fontWeights.semibold};
    margin-bottom: ${theme.spacing.sm};
  }
  
  p {
    color: ${theme.colors.gray[600]};
    line-height: 1.5;
    margin-bottom: ${theme.spacing.md};
  }
  
  ul {
    list-style: none;
    padding: 0;
    text-align: left;
  }
  
  li {
    color: ${theme.colors.gray[700]};
    font-size: ${theme.fontSizes.sm};
    padding: ${theme.spacing.xs} 0;
    position: relative;
    padding-left: ${theme.spacing.lg};
    
    &::before {
      content: '•';
      color: ${props => props.color};
      position: absolute;
      left: 0;
      font-weight: bold;
    }
  }
`;

const InfoSection = styled.div`
  background: ${theme.colors.primary[50]};
  border-radius: ${theme.borderRadius.lg};
  padding: ${theme.spacing.lg};
  margin: ${theme.spacing.xxl} 0;
  border-left: 4px solid ${theme.colors.primary[500]};
  
  h3 {
    color: ${theme.colors.primary[700]};
    font-size: ${theme.fontSizes.lg};
    font-weight: ${theme.fontWeights.semibold};
    margin-bottom: ${theme.spacing.md};
  }
  
  p {
    color: ${theme.colors.primary[800]};
    line-height: 1.6;
    margin-bottom: ${theme.spacing.sm};
    
    &:last-child {
      margin-bottom: 0;
    }
  }
`;

const ButtonContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${theme.spacing.md};
  margin-top: ${theme.spacing.xxl};
  
  @media (min-width: 640px) {
    flex-direction: row;
    justify-content: center;
  }
`;

const TimeEstimate = styled.p`
  color: ${theme.colors.gray[500]};
  font-size: ${theme.fontSizes.sm};
  text-align: center;
  margin-top: ${theme.spacing.md};
`;

export default function OnboardingScreen() {
  const router = useRouter();

  const handleStartAssessment = () => {
    router.push('/assessment');
  };

  return (
    <Container>
      <Card>
        <Title>Discover Your DISC Personality Type</Title>
        <Subtitle>
          Understanding your personality style can help you communicate better, 
          work more effectively with others, and leverage your natural strengths.
        </Subtitle>

        <DISCGrid>
          <DISCCard color={theme.colors.disc.D}>
            <h3>Dominance</h3>
            <p>Direct, results-oriented, firm, strong-willed, and forceful.</p>
            <ul>
              <li>Takes charge and provides direction</li>
              <li>Makes quick, confident decisions</li>
              <li>Thrives under pressure</li>
              <li>Focuses on achieving results</li>
            </ul>
          </DISCCard>

          <DISCCard color={theme.colors.disc.I}>
            <h3>Influence</h3>
            <p>Outgoing, enthusiastic, optimistic, high-spirited, and lively.</p>
            <ul>
              <li>Builds relationships naturally</li>
              <li>Motivates and inspires others</li>
              <li>Communicates with enthusiasm</li>
              <li>Adapts well to change</li>
            </ul>
          </DISCCard>

          <DISCCard color={theme.colors.disc.S}>
            <h3>Steadiness</h3>
            <p>Even-tempered, accommodating, patient, humble, and tactful.</p>
            <ul>
              <li>Reliable and dependable</li>
              <li>Excellent listener</li>
              <li>Patient and supportive</li>
              <li>Values cooperation</li>
            </ul>
          </DISCCard>

          <DISCCard color={theme.colors.disc.C}>
            <h3>Conscientiousness</h3>
            <p>Private, analytical, logical, critical thinker, and reserved.</p>
            <ul>
              <li>Highly analytical</li>
              <li>Detail-oriented approach</li>
              <li>Systematic and methodical</li>
              <li>Values accuracy and quality</li>
            </ul>
          </DISCCard>
        </DISCGrid>

        <InfoSection>
          <h3>About This Assessment</h3>
          <p>
            This assessment uses 28 carefully crafted questions to measure your preferences 
            across the four DISC dimensions. Your responses will help identify your primary 
            and secondary behavioral styles.
          </p>
          <p>
            <strong>Your privacy matters:</strong> All responses are stored locally in your browser. 
            No personal information is collected or transmitted to external servers.
          </p>
        </InfoSection>

        <ButtonContainer>
          <Button 
            size="lg" 
            onClick={handleStartAssessment}
            aria-label="Begin the DISC personality assessment"
          >
            Start Assessment
          </Button>
          <Button 
            variant="outline" 
            size="lg" 
            onClick={() => router.push('/about')}
            aria-label="Learn more about DISC assessment"
          >
            Learn More
          </Button>
        </ButtonContainer>

        <TimeEstimate>
          Takes approximately 5-7 minutes to complete
        </TimeEstimate>
      </Card>
    </Container>
  );
}