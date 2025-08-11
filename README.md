# DISC Personality Assessment

A modern, professional web application for conducting DISC personality assessments. Built with Next.js 14, TypeScript, and styled-components.

## Overview

This application provides a comprehensive DISC assessment experience with:

- **Interactive Assessment**: 28 carefully crafted questions across all DISC dimensions
- **Real-time Progress**: Single-question flow with keyboard navigation
- **Detailed Results**: Radar chart visualization and comprehensive personality insights
- **Sharing Capabilities**: URL-safe result sharing and print-friendly reports
- **Accessibility**: WCAG AA compliant with full keyboard navigation
- **Mobile Responsive**: Optimized for desktop and mobile devices

## Features

### Core Assessment
- 28 balanced questions (7 per DISC type) with reverse-keyed items
- Single-question UI with progress tracking
- Keyboard shortcuts (1-5, ←/→, Enter)
- Auto-save progress to localStorage
- Resume capability after page refresh

### Results & Analysis
- Normalized scoring (0-100% scale)
- Primary and secondary type identification
- Detailed personality profiles with strengths, watch-outs, and communication tips
- Interactive radar chart visualization
- Balance analysis for blended profiles

### Sharing & Export
- Copy results summary to clipboard
- Generate shareable URLs with encoded results
- Print-friendly styling with optimized layouts
- Privacy-focused (no data collection)

### Admin Features (Optional)
- Question bank management
- Validation tools
- Import/export functionality
- Protected behind environment flags

## Quick Start

### Prerequisites
- Node.js 18+ 
- npm, yarn, or pnpm

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd disc-assessment
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Scripts

```bash
npm run dev          # Start development server with Turbopack
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npm run test         # Run unit tests with Jest
npm run test:watch   # Run tests in watch mode
npm run test:coverage # Run tests with coverage report
npm run test:e2e     # Run Playwright E2E tests
npm run test:e2e:ui  # Run E2E tests with UI
```

## Environment Configuration

Create a `.env.local` file (copy from `.env.local.example`):

```bash
# Enable admin panel (optional)
NEXT_PUBLIC_ENABLE_ADMIN=false

# Admin access key (optional additional protection)
ADMIN_ACCESS_KEY=your-secret-admin-key-here
```

## Architecture

### Tech Stack
- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: styled-components with SSR support
- **State Management**: Zustand with persistence
- **Charts**: Recharts for radar visualization
- **Forms**: React Hook Form with Zod validation
- **Testing**: Jest + React Testing Library + Playwright
- **Storage**: localStorage (no backend required)

### Project Structure
```
src/
├── app/                    # Next.js 14 App Router pages
│   ├── assessment/         # Assessment flow
│   ├── results/           # Results display
│   ├── shared/[results]/  # Shareable results
│   ├── about/             # About page
│   └── admin/             # Admin panel (optional)
├── components/            # React components
├── lib/                   # Core logic and utilities
│   ├── types.ts          # TypeScript definitions
│   ├── questions.ts      # Question bank and validation
│   ├── scoring.ts        # Assessment scoring engine
│   ├── profiles.ts       # DISC personality profiles
│   ├── store.ts          # Zustand state management
│   └── theme.ts          # Design system
└── __tests__/            # Unit and integration tests
```

## Question Bank Management

### Current Question Bank
The application includes 28 professionally crafted questions:
- **Dominance (D)**: 7 questions (1 reverse-keyed)
- **Influence (I)**: 7 questions (2 reverse-keyed)
- **Steadiness (S)**: 7 questions (2 reverse-keyed)
- **Conscientiousness (C)**: 7 questions (1 reverse-keyed)

### Editing Questions

#### Method 1: Direct File Editing
Edit `src/lib/questions.ts` to modify the question bank:

```typescript
export const questionBank: QuestionBank = {
  version: '1.0',
  questions: [
    {
      id: 'D1',
      text: 'Your question text here.',
      discType: 'D',
      isReverse: false,
      weight: 1.0,
    },
    // ... more questions
  ],
};
```

#### Method 2: Admin Panel (if enabled)
1. Set `NEXT_PUBLIC_ENABLE_ADMIN=true` in `.env.local`
2. Navigate to `/admin`
3. Use import/export functionality for bulk changes
4. View validation status and question statistics

### Question Guidelines
- Keep statements clear and behavior-focused
- Avoid double-barreled statements
- Use present tense ("I am..." vs "I would...")
- Ensure reverse questions truly invert the concept
- Target 15-25 words per statement
- Maintain professional, neutral tone

### Validation
The system validates:
- Correct total count (28 questions)
- Balanced distribution (7 per DISC type)
- Appropriate reverse question count (5-7)
- Unique question IDs
- Valid score ranges (1-5)

## Scoring Algorithm

### Raw Score Calculation
1. Sum responses for each DISC type
2. Apply reverse scoring (6 - original_score)
3. Apply question weights (currently all 1.0)

### Normalization
Convert raw scores to percentages:
```
normalized_score = (raw_score / max_possible_score) × 100
```
Where max_possible_score = 7 questions × 5 points = 35

### Primary/Secondary Identification
1. Rank types by normalized score
2. Apply tie-breaking rules (D > I > S > C)
3. Secondary type must score ≥60% to be significant

### Score Interpretation
- **80-100%**: Very High
- **70-79%**: High  
- **60-69%**: Moderate-High
- **40-59%**: Moderate
- **30-39%**: Low-Moderate
- **0-29%**: Low

## Accessibility Features

### WCAG AA Compliance
- High contrast ratios (4.5:1 minimum)
- Keyboard navigation support
- ARIA labels and roles
- Focus indicators
- Screen reader compatibility

### Keyboard Navigation
- **Assessment**: 1-5 (select rating), ←/→ (navigation), Enter (proceed)
- **General**: Tab/Shift+Tab (focus), Space/Enter (activate)
- **Skip Links**: Jump to main content

### Responsive Design
- Mobile-first approach
- Touch-friendly targets (44px minimum)
- Readable fonts and spacing
- Print-optimized layouts

## Privacy & Security

### Data Handling
- **Local Storage Only**: All data stored in browser
- **No Analytics**: No tracking or data collection
- **No Backend**: Purely client-side application
- **Shareable URLs**: User-controlled result sharing

### Security Considerations
- Input validation on all user data
- XSS protection through proper encoding
- Admin panel behind environment flags
- No sensitive data in localStorage

## Testing Strategy

### Unit Tests
Located in `src/lib/__tests__/`:
- Scoring algorithm validation
- Question bank structure verification
- Input validation functions
- Edge case handling

Run tests:
```bash
npm test              # Single run
npm run test:watch    # Watch mode
npm run test:coverage # With coverage
```

### E2E Tests  
Located in `tests/`:
- Complete assessment flow
- Progress persistence
- Keyboard navigation
- Mobile responsiveness
- Accessibility features

Run E2E tests:
```bash
npm run test:e2e     # Headless mode
npm run test:e2e:ui  # With UI
```

## Deployment

### Build Process
```bash
npm run build    # Creates optimized production build
npm run start    # Runs production server locally
```

### Environment Setup
For production deployment:
1. Set environment variables
2. Configure domain for shareable URLs
3. Set up CDN for static assets (optional)
4. Enable admin panel if needed

### Platforms
The application can be deployed to:
- **Vercel** (recommended for Next.js)
- **Netlify**
- **AWS Amplify**
- **Any static hosting** (after `npm run build && npm run export`)

### Build Optimization
- Automatic code splitting
- Image optimization
- Font optimization
- Tree shaking
- Minification

## Customization

### Theming
Modify `src/lib/theme.ts` to customize:
- Color palette (including DISC type colors)
- Typography scale
- Spacing system
- Border radius and shadows

### Content
Update personality profiles in `src/lib/profiles.ts`:
- Descriptions and titles
- Strengths and watch-outs
- Communication tips
- Work preferences

### Branding
- Replace logo in Navigation component
- Update metadata in `app/layout.tsx`
- Modify color scheme in theme
- Add custom fonts if desired

## Troubleshooting

### Common Issues

**Build Errors**:
- Clear `.next` folder and `node_modules`
- Run `npm install` again
- Check TypeScript errors

**Tests Failing**:
- Run `npm run test:coverage` to identify gaps
- Check test environment setup
- Verify mock data matches actual structure

**Styling Issues**:
- Ensure styled-components is properly configured
- Check SSR registry setup
- Verify theme imports

**Performance Issues**:
- Use React DevTools Profiler
- Check bundle size with `npm run build`
- Consider code splitting for large components

### Support

For issues and questions:
1. Check existing GitHub issues
2. Review this documentation
3. Run diagnostic tests
4. Create detailed issue reports

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make changes with tests
4. Run full test suite
5. Submit pull request with description

### Development Guidelines
- Follow TypeScript strict mode
- Write tests for new features
- Maintain accessibility standards
- Update documentation
- Use semantic commit messages

## License

This project is licensed under the MIT License - see the LICENSE file for details.
