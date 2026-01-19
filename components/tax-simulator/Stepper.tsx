'use client';

/**
 * Stepper Component
 * 
 * A visual step indicator for the multi-step tax simulation form.
 * Shows users where they are in the process and allows navigation between completed steps.
 */

import { Check } from 'lucide-react';
import React from 'react';

export interface Step {
  id: number;
  title: string;
  description: string;
}

interface StepperProps {
  steps: Step[];
  currentStep: number;
  onStepClick?: (stepId: number) => void;
}

export default function Stepper({ steps, currentStep, onStepClick }: StepperProps) {
  return (
    <div className="w-full py-8">
      <div className="flex items-center justify-between max-w-4xl mx-auto px-4">
        {steps.map((step, index) => {
          const isCompleted = currentStep > step.id;
          const isCurrent = currentStep === step.id;
          const isClickable = isCompleted && onStepClick;
          
          return (
            <React.Fragment key={step.id}>
              {/* Step Circle and Content */}
              <div className="flex flex-col items-center relative">
                {/* Circle */}
                <button
                  onClick={() => isClickable && onStepClick(step.id)}
                  disabled={!isClickable}
                  className={`
                    w-12 h-12 rounded-full flex items-center justify-center font-semibold
                    transition-all duration-300 relative z-10
                    ${
                      isCompleted
                        ? 'bg-primary text-white cursor-pointer hover:bg-primary-hover'
                        : isCurrent
                        ? 'bg-primary text-white shadow-lg scale-110'
                        : 'bg-gray-200 text-gray-500'
                    }
                    ${isClickable ? 'hover:shadow-md' : ''}
                  `}
                  style={{
                    backgroundColor: isCompleted || isCurrent ? 'var(--primary)' : undefined,
                  }}
                >
                  {isCompleted ? (
                    <Check className="w-6 h-6" />
                  ) : (
                    <span>{step.id}</span>
                  )}
                </button>
                
                {/* Step Info */}
                <div className="mt-3 text-center max-w-[120px]">
                  <div
                    className={`
                      text-sm font-medium
                      ${isCurrent ? 'text-primary font-bold' : isCompleted ? 'text-gray-700' : 'text-gray-400'}
                    `}
                    style={{ color: isCurrent ? 'var(--primary)' : undefined }}
                  >
                    {step.title}
                  </div>
                  <div className="text-xs text-gray-500 mt-1 hidden sm:block">
                    {step.description}
                  </div>
                </div>
              </div>
              
              {/* Connecting Line */}
              {index < steps.length - 1 && (
                <div className="flex-1 h-1 mx-2 relative top-[-40px]">
                  <div
                    className={`
                      h-full rounded transition-all duration-300
                      ${isCompleted ? 'bg-primary' : 'bg-gray-200'}
                    `}
                    style={{
                      backgroundColor: isCompleted ? 'var(--primary)' : undefined,
                    }}
                  />
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
}

