import { Metadata } from 'next';
import {
  HeroSection,
  TrustSignals,
  ProblemSolution,
  HowItWorks,
  ProductPreview,
  Differentiation,
  PricingSection,
  FAQSection,
  FinalCTA,
  LandingFooter,
} from '@/components/landing';

export const metadata: Metadata = {
  title: 'W-2 Tax Simulator - See Your Tax Return Before You File',
  description: 'Avoid surprises before filing. Know your refund or balance in minutes. Built for W-2 employees and job changers. No filing. Just clarity.',
};

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-white">
      <HeroSection />
      <TrustSignals />
      <ProblemSolution />
      <HowItWorks />
      <ProductPreview />
      <Differentiation />
      <PricingSection />
      <FAQSection />
      <FinalCTA />
      <LandingFooter />
    </main>
  );
}

