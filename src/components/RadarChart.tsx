'use client';

import React from 'react';
import { Radar, RadarChart as RechartsRadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from 'recharts';
import styled from 'styled-components';
import { theme } from '@/lib/theme';
import { DISCScores } from '@/lib/types';

const ChartContainer = styled.div`
  width: 100%;
  height: 400px;
  margin: ${theme.spacing.lg} 0;
`;

const ChartTitle = styled.h3`
  text-align: center;
  font-size: ${theme.fontSizes.lg};
  font-weight: ${theme.fontWeights.semibold};
  color: ${theme.colors.gray[900]};
  margin-bottom: ${theme.spacing.md};
`;

interface RadarChartProps {
  scores: DISCScores;
  title?: string;
}

export default function RadarChart({ scores, title = "Your DISC Profile" }: RadarChartProps) {
  const data = [
    {
      trait: 'Dominance',
      score: scores.D,
      fullMark: 100,
    },
    {
      trait: 'Influence',
      score: scores.I,
      fullMark: 100,
    },
    {
      trait: 'Steadiness',
      score: scores.S,
      fullMark: 100,
    },
    {
      trait: 'Conscientiousness',
      score: scores.C,
      fullMark: 100,
    },
  ];

  return (
    <div>
      <ChartTitle>{title}</ChartTitle>
      <ChartContainer>
        <ResponsiveContainer width="100%" height="100%">
          <RechartsRadarChart data={data} margin={{ top: 20, right: 80, bottom: 20, left: 80 }}>
            <PolarGrid 
              stroke={theme.colors.gray[300]}
              strokeDasharray="none"
            />
            <PolarAngleAxis 
              dataKey="trait" 
              tick={{ 
                fill: theme.colors.gray[700], 
                fontSize: 14, 
                fontWeight: 500 
              }}
              className="no-print"
            />
            <PolarRadiusAxis 
              angle={-90}
              domain={[0, 100]} 
              tick={{ 
                fill: theme.colors.gray[500], 
                fontSize: 12 
              }}
              tickFormatter={(value) => `${value}%`}
              className="no-print"
            />
            <Radar
              name="DISC Score"
              dataKey="score"
              stroke={theme.colors.primary[500]}
              fill={theme.colors.primary[500]}
              fillOpacity={0.3}
              strokeWidth={3}
              dot={{
                fill: theme.colors.primary[600],
                strokeWidth: 2,
                r: 6,
              }}
            />
          </RechartsRadarChart>
        </ResponsiveContainer>
      </ChartContainer>
    </div>
  );
}