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
} from '@/components/landing';
import LandingHeader from '@/components/landing/LandingHeader';

export const metadata: Metadata = {
  title: 'W-2 Tax Simulator - See Your Tax Return Before You File',
  description: 'Avoid surprises before filing. Know your refund or balance in minutes. Built for W-2 employees and job changers. No filing. Just clarity.',
  keywords: ['tax simulator', 'W-2 tax calculator', 'tax refund estimator', 'federal tax calculator', 'pre-filing tax tool'],
};

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white">
      <LandingHeader />
      <HeroSection />
      <TrustSignals />
      <ProblemSolution />
      <HowItWorks />
      <ProductPreview />
      <Differentiation />
      <PricingSection />
      <FAQSection />
      <FinalCTA />
    </div>
  );
}
