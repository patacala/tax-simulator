'use client';

/**
 * Tax Simulator Main Page
 * 
 * This is the main entry point for the W-2 Tax Pre-Filing Simulator.
 * It manages the multi-step form flow and state for the entire simulation process.
 */

import React, { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import Stepper, { Step } from '@/components/tax-simulator/Stepper';
import DisclaimerBanner from '@/components/tax-simulator/DisclaimerBanner';
import Step1FilingStatus from '@/components/tax-simulator/Step1FilingStatus';
import Step2W2Income from '@/components/tax-simulator/Step2W2Income';
import Step3Review from '@/components/tax-simulator/Step3Review';
import Step4Results from '@/components/tax-simulator/Step4Results';
import type { 
  FilingStatus, 
  TaxpayerInfo, 
  SpouseInfo, 
  Dependent, 
  W2Form,
  SimulationInput,
  SimulationResult 
} from '@/lib/tax/types';
import { calculateTax } from '@/lib/tax/calculator';

// Define the steps for the stepper
const STEPS: Step[] = [
  { id: 1, title: 'Basic Info', description: 'Filing status & names' },
  { id: 2, title: 'Income', description: 'W-2 forms' },
  { id: 3, title: 'Review', description: 'Verify & calculate' },
  { id: 4, title: 'Results', description: 'Your simulation' },
];

export default function TaxSimulatorPage() {
  // Current step in the flow
  const [currentStep, setCurrentStep] = useState(1);

  // Step 1: Filing status and taxpayer info
  const [filingStatus, setFilingStatus] = useState<FilingStatus>('single');
  const [taxpayer, setTaxpayer] = useState<TaxpayerInfo>({
    first_name: '',
    last_name: '',
  });
  const [spouse, setSpouse] = useState<SpouseInfo | null>(null);
  const [dependents, setDependents] = useState<Dependent[]>([]);

  // Step 2: W-2 Income
  const [w2Forms, setW2Forms] = useState<W2Form[]>([]);

  // Step 4: Calculation results
  const [simulationResult, setSimulationResult] = useState<SimulationResult | null>(null);

  // Handle step navigation
  const goToStep = (step: number) => {
    if (step >= 1 && step <= 4) {
      setCurrentStep(step);
    }
  };

  const handleNext = () => {
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  // Handle calculation (called from Step 3)
  const handleCalculate = () => {
    const input: SimulationInput = {
      filing_status: filingStatus,
      taxpayer,
      spouse: filingStatus === 'married_joint' ? spouse : null,
      dependents,
      w2Forms,
    };

    const result = calculateTax(input);
    setSimulationResult(result);
    setCurrentStep(4);
  };

  // Render the current step
  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <Step1FilingStatus
            filingStatus={filingStatus}
            taxpayer={taxpayer}
            spouse={spouse}
            dependents={dependents}
            onFilingStatusChange={setFilingStatus}
            onTaxpayerChange={setTaxpayer}
            onSpouseChange={setSpouse}
            onDependentsChange={setDependents}
            onNext={handleNext}
          />
        );
      case 2:
        return (
          <Step2W2Income
            filingStatus={filingStatus}
            w2Forms={w2Forms}
            onW2FormsChange={setW2Forms}
            onNext={handleNext}
            onBack={handleBack}
          />
        );
      case 3:
        return (
          <Step3Review
            filingStatus={filingStatus}
            taxpayer={taxpayer}
            spouse={spouse}
            dependents={dependents}
            w2Forms={w2Forms}
            onCalculate={handleCalculate}
            onBack={handleBack}
            onEdit={(step) => setCurrentStep(step)}
          />
        );
      case 4:
        return simulationResult ? (
          <Step4Results
            input={{
              filing_status: filingStatus,
              taxpayer,
              spouse: filingStatus === 'married_joint' ? spouse : null,
              dependents,
              w2Forms,
            }}
            result={simulationResult}
            onStartNew={() => {
              // Reset everything
              setCurrentStep(1);
              setFilingStatus('single');
              setTaxpayer({ first_name: '', last_name: '' });
              setSpouse(null);
              setDependents([]);
              setW2Forms([]);
              setSimulationResult(null);
            }}
            onBack={handleBack}
          />
        ) : null;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header 
        className="bg-white shadow-sm border-b border-gray-200"
        style={{ backgroundColor: 'var(--primary-dark)' }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <Link 
              href="/"
              className="flex items-center gap-2 text-white hover:text-gray-200 transition"
            >
              <ArrowLeft className="w-5 h-5" />
              <span className="text-sm font-medium">Back to Home</span>
            </Link>
            <h1 className="text-2xl font-bold text-white">
              W-2 Tax Pre-Filing Simulator
            </h1>
            <div className="w-24"></div> {/* Spacer for centering */}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Disclaimer - Always Visible */}
        <DisclaimerBanner variant="warning" compact={currentStep > 1} />

        {/* Stepper */}
        <Stepper 
          steps={STEPS} 
          currentStep={currentStep}
          onStepClick={(stepId) => {
            // Allow going back to previous steps
            if (stepId < currentStep) {
              goToStep(stepId);
            }
          }}
        />

        {/* Step Content */}
        <div className="mt-8">
          {renderStep()}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-12 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-sm text-gray-500">
            <p>
              Tax Year 2024 • Federal Taxes Only • Educational Purposes Only
            </p>
            <p className="mt-2">
              This tool does not file taxes. For official filing, visit{' '}
              <a 
                href="https://www.irs.gov" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-primary hover:underline font-medium"
                style={{ color: 'var(--primary)' }}
              >
                IRS.gov
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

