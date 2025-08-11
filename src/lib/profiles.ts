import { DISCProfile, DISCType } from './types';

export const discProfiles: Record<DISCType, DISCProfile> = {
  D: {
    type: 'D',
    title: 'Dominance',
    description: 'Direct, results-oriented, firm, strong-willed, and forceful. You are driven by challenges and achieving results.',
    strengths: [
      'Takes charge and provides direction',
      'Makes decisions quickly and confidently',
      'Thrives under pressure and tight deadlines',
      'Focuses on results and bottom-line impact',
      'Comfortable with risk and change',
      'Direct and straightforward communication',
      'Natural leadership abilities'
    ],
    watchOuts: [
      'May appear impatient or insensitive to others',
      'Can be overly blunt or critical in communication',
      'Might skip details in favor of quick action',
      'May not listen enough to others\' input',
      'Can become frustrated with slow progress',
      'Tendency to take on too much responsibility'
    ],
    communicationTips: [
      'Be direct and concise when presenting information',
      'Focus on results and outcomes',
      'Provide options and let them choose',
      'Respect their time and avoid small talk',
      'Support their goals and decisions',
      'Give them control over their environment'
    ],
    workPreferences: [
      'Challenging and varied assignments',
      'Authority and independence',
      'Recognition for achievements',
      'Opportunities to lead and influence',
      'Fast-paced environments',
      'Results-oriented culture'
    ]
  },
  I: {
    type: 'I',
    title: 'Influence',
    description: 'Outgoing, enthusiastic, optimistic, high-spirited, and lively. You are motivated by social recognition and group activities.',
    strengths: [
      'Excellent at building relationships and networks',
      'Natural ability to motivate and inspire others',
      'Optimistic and enthusiastic approach',
      'Strong verbal communication skills',
      'Creative and innovative thinking',
      'Adapts well to change and new situations',
      'Collaborative team player'
    ],
    watchOuts: [
      'May be seen as overly talkative or emotional',
      'Can be disorganized or poor at following up',
      'Might overpromise and underdeliver',
      'May avoid conflict or difficult conversations',
      'Can be easily distracted by new opportunities',
      'Tendency to be overly optimistic about timelines'
    ],
    communicationTips: [
      'Allow time for social interaction and relationship building',
      'Show enthusiasm for their ideas and contributions',
      'Use stories and examples to illustrate points',
      'Provide public recognition and acknowledgment',
      'Encourage their participation in discussions',
      'Focus on the people impact of decisions'
    ],
    workPreferences: [
      'People-oriented environments',
      'Opportunities for public recognition',
      'Variety and flexibility in tasks',
      'Team-based projects',
      'Creative and innovative challenges',
      'Social interaction throughout the day'
    ]
  },
  S: {
    type: 'S',
    title: 'Steadiness',
    description: 'Even-tempered, accommodating, patient, humble, and tactful. You value cooperation, sincerity, and dependability.',
    strengths: [
      'Reliable and dependable team member',
      'Excellent listener and supportive colleague',
      'Patient and persistent in completing tasks',
      'Calm under pressure and steady performer',
      'Loyal and committed to the team',
      'Good at mediating and resolving conflicts',
      'Consistent and methodical work approach'
    ],
    watchOuts: [
      'May resist change or new procedures',
      'Can be overly accommodating and not assert needs',
      'Might avoid making difficult decisions',
      'May not speak up when having concerns',
      'Can be slow to adapt to new technologies',
      'Tendency to take on others\' responsibilities'
    ],
    communicationTips: [
      'Provide clear expectations and timelines',
      'Give them time to process changes',
      'Show appreciation for their reliability',
      'Create a supportive, non-threatening environment',
      'Ask for their input and listen actively',
      'Respect their need for work-life balance'
    ],
    workPreferences: [
      'Stable and predictable work environment',
      'Clear procedures and expectations',
      'Opportunities to help and support others',
      'Job security and long-term stability',
      'Collaborative, harmonious team culture',
      'Regular appreciation and recognition'
    ]
  },
  C: {
    type: 'C',
    title: 'Conscientiousness',
    description: 'Private, analytical, logical, critical thinker, and reserved. You are driven by opportunities to gain knowledge and show expertise.',
    strengths: [
      'Highly analytical and detail-oriented',
      'Systematic and methodical approach to tasks',
      'High standards for quality and accuracy',
      'Excellent problem-solving abilities',
      'Thorough research and preparation skills',
      'Independent and self-motivated',
      'Objective and fact-based decision making'
    ],
    watchOuts: [
      'May get caught up in analysis paralysis',
      'Can be overly critical of self and others',
      'Might resist making decisions without all the facts',
      'May appear aloof or unapproachable',
      'Can be inflexible when standards aren\'t met',
      'Tendency to focus on problems rather than solutions'
    ],
    communicationTips: [
      'Provide detailed information and supporting data',
      'Give them time to analyze and process',
      'Respect their expertise and knowledge',
      'Focus on logic and facts rather than emotions',
      'Allow them to ask questions and explore details',
      'Acknowledge their high standards and quality focus'
    ],
    workPreferences: [
      'Opportunities to develop expertise',
      'Time for thorough analysis and planning',
      'Clear standards and quality expectations',
      'Independent work with minimal interruptions',
      'Access to information and resources',
      'Recognition for accuracy and expertise'
    ]
  }
};