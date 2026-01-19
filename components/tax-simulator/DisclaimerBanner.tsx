'use client';

/**
 * Disclaimer Banner Component
 * 
 * Displays prominent disclaimers to ensure users understand this is a simulation tool,
 * not actual tax filing software. This is critical for legal protection.
 */

import { AlertTriangle, Info } from 'lucide-react';
import React from 'react';

interface DisclaimerBannerProps {
  variant?: 'warning' | 'info';
  compact?: boolean;
}

export default function DisclaimerBanner({ 
  variant = 'warning',
  compact = false 
}: DisclaimerBannerProps) {
  if (compact) {
    return (
      <div className="bg-amber-50 border-l-4 border-amber-400 p-3 mb-4 rounded-r">
        <div className="flex items-center gap-2">
          <Info className="w-4 h-4 text-amber-600 flex-shrink-0" />
          <p className="text-xs text-amber-800">
            <strong>Simulation Only:</strong> This is an estimated calculation for educational purposes. 
            Not an official tax filing.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div 
      className={`
        border-l-4 p-6 mb-6 rounded-r shadow-sm
        ${variant === 'warning' 
          ? 'bg-amber-50 border-amber-400' 
          : 'bg-blue-50 border-blue-400'
        }
      `}
    >
      <div className="flex gap-4">
        {variant === 'warning' ? (
          <AlertTriangle className="w-6 h-6 text-amber-600 flex-shrink-0 mt-1" />
        ) : (
          <Info className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
        )}
        <div className="flex-1">
          <h3 
            className={`
              text-lg font-bold mb-2
              ${variant === 'warning' ? 'text-amber-900' : 'text-blue-900'}
            `}
          >
            Important: Tax Simulation Tool
          </h3>
          <div 
            className={`
              space-y-2 text-sm
              ${variant === 'warning' ? 'text-amber-800' : 'text-blue-800'}
            `}
          >
            <p>
              <strong>This is an ESTIMATED SIMULATION for educational and pre-filing planning purposes only.</strong>
            </p>
            <p>
              This tool <strong>does NOT file taxes</strong> with the IRS and <strong>does NOT constitute 
              professional tax advice</strong>. The calculations are based on 2024 IRS tax tables and 
              standard scenarios.
            </p>
            <p className="text-xs mt-3">
              For actual tax filing, please use official IRS-approved tax software or consult with a 
              qualified tax professional.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

