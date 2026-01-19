'use client';

/**
 * Step 3: Review & Calculate
 * 
 * Shows a summary of all entered information and allows the user to:
 * - Review all data
 * - Edit any section
 * - Calculate the tax simulation
 */

import React from 'react';
import { Edit, Users, Briefcase, DollarSign, Calculator } from 'lucide-react';
import type { FilingStatus, TaxpayerInfo, SpouseInfo, Dependent, W2Form } from '@/lib/tax/types';
import { FILING_STATUS_LABELS } from '@/lib/tax/constants';
import { formatCurrency } from '@/lib/tax/calculator';

interface Step3Props {
  filingStatus: FilingStatus;
  taxpayer: TaxpayerInfo;
  spouse: SpouseInfo | null;
  dependents: Dependent[];
  w2Forms: W2Form[];
  onCalculate: () => void;
  onBack: () => void;
  onEdit: (step: number) => void;
}

export default function Step3Review({
  filingStatus,
  taxpayer,
  spouse,
  dependents,
  w2Forms,
  onCalculate,
  onBack,
  onEdit,
}: Step3Props) {
  
  const totalWages = w2Forms.reduce((sum, w2) => sum + w2.wages, 0);
  const totalWithholding = w2Forms.reduce((sum, w2) => sum + w2.federal_withholding, 0);
  const taxpayerW2s = w2Forms.filter((w2) => w2.owner === 'taxpayer');
  const spouseW2s = w2Forms.filter((w2) => w2.owner === 'spouse');

  return (
    <div className="max-w-5xl mx-auto">
      <div className="bg-white rounded-lg shadow-md p-8">
        <h2 className="text-3xl font-bold mb-2" style={{ color: 'var(--primary-dark)' }}>
          Review Your Information
        </h2>
        <p className="text-gray-600 mb-8">
          Please review all information before calculating your estimated tax simulation
        </p>

        {/* Filing Status & Personal Info Section */}
        <div className="mb-6 border border-gray-300 rounded-lg p-6 bg-gray-50">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <Users className="w-6 h-6" style={{ color: 'var(--primary)' }} />
              <h3 className="text-xl font-semibold" style={{ color: 'var(--primary-dark)' }}>
                Personal Information
              </h3>
            </div>
            <button
              onClick={() => onEdit(1)}
              className="flex items-center gap-2 px-4 py-2 text-primary hover:bg-white rounded-lg transition"
              style={{ color: 'var(--primary)' }}
            >
              <Edit className="w-4 h-4" />
              Edit
            </button>
          </div>

          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <span className="text-sm font-medium text-gray-600">Filing Status:</span>
                <p className="text-lg font-semibold text-gray-900">
                  {FILING_STATUS_LABELS[filingStatus]}
                </p>
              </div>
              <div>
                <span className="text-sm font-medium text-gray-600">Taxpayer Name:</span>
                <p className="text-lg font-semibold text-gray-900">
                  {taxpayer.first_name} {taxpayer.last_name}
                </p>
              </div>
            </div>

            {filingStatus === 'married_joint' && spouse && (
              <div>
                <span className="text-sm font-medium text-gray-600">Spouse Name:</span>
                <p className="text-lg font-semibold text-gray-900">
                  {spouse.first_name} {spouse.last_name}
                </p>
              </div>
            )}

            {dependents.length > 0 && (
              <div className="mt-4 pt-4 border-t border-gray-300">
                <span className="text-sm font-medium text-gray-600">
                  Dependents ({dependents.length}):
                </span>
                <div className="mt-2 space-y-1">
                  {dependents.map((dep, index) => (
                    <div key={index} className="text-gray-900">
                      {dep.first_name} {dep.last_name} - {dep.relationship}, Age {dep.age}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* W-2 Income Section */}
        <div className="mb-6 border border-gray-300 rounded-lg p-6 bg-gray-50">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <Briefcase className="w-6 h-6" style={{ color: 'var(--primary)' }} />
              <h3 className="text-xl font-semibold" style={{ color: 'var(--primary-dark)' }}>
                W-2 Income
              </h3>
            </div>
            <button
              onClick={() => onEdit(2)}
              className="flex items-center gap-2 px-4 py-2 text-primary hover:bg-white rounded-lg transition"
              style={{ color: 'var(--primary)' }}
            >
              <Edit className="w-4 h-4" />
              Edit
            </button>
          </div>

          {/* Taxpayer W-2s */}
          {taxpayerW2s.length > 0 && (
            <div className="mb-4">
              <h4 className="font-semibold text-gray-700 mb-2">Taxpayer W-2s ({taxpayerW2s.length})</h4>
              <div className="space-y-2">
                {taxpayerW2s.map((w2, index) => (
                  <div
                    key={index}
                    className="flex justify-between items-center p-3 bg-white rounded border border-gray-200"
                  >
                    <div>
                      <div className="font-medium text-gray-900">{w2.employer_name}</div>
                      <div className="text-sm text-gray-600">
                        Wages: {formatCurrency(w2.wages)} | Withholding: {formatCurrency(w2.federal_withholding)}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Spouse W-2s */}
          {spouseW2s.length > 0 && (
            <div>
              <h4 className="font-semibold text-gray-700 mb-2">Spouse W-2s ({spouseW2s.length})</h4>
              <div className="space-y-2">
                {spouseW2s.map((w2, index) => (
                  <div
                    key={index}
                    className="flex justify-between items-center p-3 bg-white rounded border border-gray-200"
                  >
                    <div>
                      <div className="font-medium text-gray-900">{w2.employer_name}</div>
                      <div className="text-sm text-gray-600">
                        Wages: {formatCurrency(w2.wages)} | Withholding: {formatCurrency(w2.federal_withholding)}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Summary Totals */}
        <div className="mb-8 border-2 rounded-lg p-6 bg-gradient-to-br from-green-50 to-white" style={{ borderColor: 'var(--primary)' }}>
          <div className="flex items-center gap-3 mb-4">
            <DollarSign className="w-6 h-6" style={{ color: 'var(--primary)' }} />
            <h3 className="text-xl font-semibold" style={{ color: 'var(--primary-dark)' }}>
              Income Summary
            </h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <div className="text-sm font-medium text-gray-600 mb-1">Total Wages</div>
              <div className="text-2xl font-bold" style={{ color: 'var(--primary-dark)' }}>
                {formatCurrency(totalWages)}
              </div>
            </div>
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <div className="text-sm font-medium text-gray-600 mb-1">Total Federal Withholding</div>
              <div className="text-2xl font-bold" style={{ color: 'var(--primary-dark)' }}>
                {formatCurrency(totalWithholding)}
              </div>
            </div>
          </div>
        </div>

        {/* Important Notice */}
        <div className="mb-8 bg-amber-50 border-l-4 border-amber-400 p-4 rounded-r">
          <div className="flex items-start gap-3">
            <Calculator className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
            <div className="text-sm text-amber-800">
              <p className="font-semibold mb-1">Ready to Calculate</p>
              <p>
                Click "Calculate My Estimated Tax" below to generate your simulated Form 1040. 
                Remember, this is an educational estimate only and not an official tax filing.
              </p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex justify-between pt-6 border-t border-gray-200">
          <button
            onClick={onBack}
            className="px-8 py-3 border-2 border-gray-300 text-gray-700 font-semibold rounded-lg hover:bg-gray-50 transition"
          >
            Back
          </button>
          <button
            onClick={onCalculate}
            className="px-8 py-4 text-white font-bold text-lg rounded-lg hover:opacity-90 shadow-lg transition-all flex items-center gap-3"
            style={{ backgroundColor: 'var(--primary)' }}
          >
            <Calculator className="w-6 h-6" />
            Calculate My Estimated Tax
          </button>
        </div>
      </div>
    </div>
  );
}

