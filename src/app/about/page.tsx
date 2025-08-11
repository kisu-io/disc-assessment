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
  margin-bottom: ${theme.spacing.xl};
`;

const Section = styled.section`
  margin-bottom: ${theme.spacing.xxl};
  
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
    margin-top: ${theme.spacing.lg};
  }
  
  p {
    color: ${theme.colors.gray[700]};
    line-height: 1.6;
    margin-bottom: ${theme.spacing.md};
  }
  
  ul {
    list-style: none;
    padding: 0;
    margin-bottom: ${theme.spacing.md};
  }
  
  li {
    color: ${theme.colors.gray[700]};
    line-height: 1.6;
    padding: ${theme.spacing.xs} 0;
    padding-left: ${theme.spacing.lg};
    position: relative;
    
    &::before {
      content: '•';
      color: ${theme.colors.primary[500]};
      position: absolute;
      left: 0;
      font-weight: bold;
    }
  }
`;

const MethodologyGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: ${theme.spacing.lg};
  margin: ${theme.spacing.xl} 0;
  
  @media (min-width: 768px) {
    grid-template-columns: 1fr 1fr;
  }
`;

const MethodCard = styled(Card)`
  h4 {
    color: ${theme.colors.primary[700]};
    font-size: ${theme.fontSizes.lg};
    font-weight: ${theme.fontWeights.semibold};
    margin-bottom: ${theme.spacing.sm};
  }
  
  p {
    color: ${theme.colors.gray[600]};
    margin-bottom: 0;
  }
`;

const ActionButtons = styled.div`
  display: flex;
  justify-content: center;
  gap: ${theme.spacing.md};
  margin-top: ${theme.spacing.xxl};
`;

export default function AboutPage() {
  const router = useRouter();

  return (
    <Container>
      <Card>
        <Title>About the DISC Assessment</Title>
        
        <Section>
          <h2>What is DISC?</h2>
          <p>
            DISC is a behavioral assessment tool based on the work of psychologist William Moulton Marston. 
            It measures four primary behavioral traits that influence how people communicate, work, and 
            interact with others.
          </p>
          
          <p>
            The four dimensions are:
          </p>
          
          <ul>
            <li><strong>Dominance (D):</strong> How you approach problems and challenges</li>
            <li><strong>Influence (I):</strong> How you influence others to your point of view</li>
            <li><strong>Steadiness (S):</strong> How you respond to change and pace</li>
            <li><strong>Conscientiousness (C):</strong> How you respond to rules and procedures</li>
          </ul>
        </Section>

        <Section>
          <h2>How This Assessment Works</h2>
          <p>
            Our assessment uses 28 carefully crafted statements that measure your preferences 
            across the four DISC dimensions. You'll rate each statement on a 5-point scale 
            from "Strongly Disagree" to "Strongly Agree."
          </p>

          <MethodologyGrid>
            <MethodCard>
              <h4>Balanced Question Design</h4>
              <p>
                Equal distribution of questions across all four DISC types ensures accurate, 
                unbiased results that capture your full behavioral profile.
              </p>
            </MethodCard>
            
            <MethodCard>
              <h4>Reverse-Keyed Questions</h4>
              <p>
                Strategic inclusion of reverse-scored items helps detect response patterns 
                and improves the reliability of your assessment results.
              </p>
            </MethodCard>
            
            <MethodCard>
              <h4>Normalized Scoring</h4>
              <p>
                Scores are converted to percentages (0-100) for easy interpretation, 
                with clear thresholds for identifying primary and secondary styles.
              </p>
            </MethodCard>
            
            <MethodCard>
              <h4>Comprehensive Analysis</h4>
              <p>
                Results include detailed insights about strengths, potential challenges, 
                communication preferences, and work style recommendations.
              </p>
            </MethodCard>
          </MethodologyGrid>
        </Section>

        <Section>
          <h2>Understanding Your Results</h2>
          
          <h3>Primary and Secondary Types</h3>
          <p>
            Your primary type represents your strongest behavioral tendency, while your 
            secondary type (if significant) shows additional influences on your style. 
            Most people have a blend of characteristics rather than a single dominant type.
          </p>
          
          <h3>Score Interpretation</h3>
          <ul>
            <li><strong>80-100%:</strong> Very High - This dimension strongly influences your behavior</li>
            <li><strong>70-79%:</strong> High - This dimension has significant influence</li>
            <li><strong>60-69%:</strong> Moderate-High - This dimension has noticeable influence</li>
            <li><strong>40-59%:</strong> Moderate - This dimension has some influence</li>
            <li><strong>30-39%:</strong> Low-Moderate - This dimension has minimal influence</li>
            <li><strong>0-29%:</strong> Low - This dimension has very little influence</li>
          </ul>
        </Section>

        <Section>
          <h2>Privacy and Data</h2>
          <p>
            Your privacy is important to us. This assessment:
          </p>
          <ul>
            <li>Stores all data locally in your browser</li>
            <li>Does not collect personal information</li>
            <li>Does not transmit data to external servers</li>
            <li>Allows you to share results via encoded URLs (your choice)</li>
            <li>Can be used completely offline after initial load</li>
          </ul>
          
          <p>
            You maintain full control over your assessment data and can clear it at any time 
            by clearing your browser's local storage.
          </p>
        </Section>

        <Section>
          <h2>Limitations and Considerations</h2>
          <p>
            While DISC assessments provide valuable insights, remember that:
          </p>
          <ul>
            <li>Results reflect your current self-perception and may change over time</li>
            <li>No assessment can capture the full complexity of human personality</li>
            <li>Use results as a starting point for self-reflection, not absolute truth</li>
            <li>Your behavior may vary significantly across different contexts</li>
            <li>Cultural and situational factors can influence responses</li>
          </ul>
        </Section>

        <ActionButtons>
          <Button size="lg" onClick={() => router.push('/')}>
            Take Assessment
          </Button>
          <Button variant="outline" onClick={() => router.back()}>
            Back
          </Button>
        </ActionButtons>
      </Card>
    </Container>
  );
}