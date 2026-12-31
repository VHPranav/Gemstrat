import React from 'react';
import type { Metadata } from 'next';
import {
  Hero,
  Statement,
  FilmSection,
  AboutIntro,
  GemstratAdvantage,
  ScalingExpertise,
  ReviewsSection,
} from '@/components/sections';

export const metadata: Metadata = {
  title: 'Gemstrat | Global Strategic Business Consulting Firm',
  description: 'Gemstrat is a strategic business consulting firm helping companies across the US, Canada, India, the Middle East and Africa to transform scale and grow.',
};

export default function HomePage() {
  return (
    <main className="bg-[#090909] min-h-screen">
      {/* The Statement scrolls in over the hero's 3D scene */}
      <Hero>
        <Statement />
      </Hero>
      <FilmSection />
      <AboutIntro />
      <GemstratAdvantage />
      <ScalingExpertise />
      <ReviewsSection />
    </main>
  );
}


