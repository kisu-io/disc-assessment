import type { Metadata } from "next";
import StyledComponentsRegistry from '@/lib/registry';
import Navigation from '@/components/Navigation';

export const metadata: Metadata = {
  title: "DISC Personality Assessment",
  description: "Discover your DISC personality type with our professional assessment tool",
  keywords: "DISC, personality, assessment, Dominance, Influence, Steadiness, Conscientiousness",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <StyledComponentsRegistry>
          <Navigation />
          <main id="main-content">
            {children}
          </main>
        </StyledComponentsRegistry>
      </body>
    </html>
  );
}
