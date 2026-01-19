'use client';

/**
 * Step 2: W-2 Income Information
 * 
 * Collects W-2 forms from:
 * - Taxpayer (multiple jobs supported)
 * - Spouse (if married filing jointly)
 * 
 * Each W-2 includes:
 * - Employer name
 * - Wages (Box 1)
 * - Federal withholding (Box 2)
 * - Optional: employment dates
 */

import React from 'react';
import { Plus, Trash2, Briefcase, Calendar } from 'lucide-react';
import type { FilingStatus, W2Form, W2Owner } from '@/lib/tax/types';

interface Step2Props {
  filingStatus: FilingStatus;
  w2Forms: W2Form[];
  onW2FormsChange: (forms: W2Form[]) => void;
  onNext: () => void;
  onBack: () => void;
}

export default function Step2W2Income({
  filingStatus,
  w2Forms,
  onW2FormsChange,
  onNext,
  onBack,
}: Step2Props) {
  
  const addW2Form = (owner: W2Owner) => {
    onW2FormsChange([
      ...w2Forms,
      {
        owner,
        employer_name: '',
        wages: 0,
        federal_withholding: 0,
        start_date: null,
        end_date: null,
      },
    ]);
  };

  const removeW2Form = (index: number) => {
    onW2FormsChange(w2Forms.filter((_, i) => i !== index));
  };

  const updateW2Form = (index: number, field: keyof W2Form, value: string | number | null) => {
    const updated = [...w2Forms];
    updated[index] = { ...updated[index], [field]: value };
    onW2FormsChange(updated);
  };

  const isValid = () => {
    if (w2Forms.length === 0) return false;
    
    for (const w2 of w2Forms) {
      if (!w2.employer_name || w2.wages <= 0 || w2.federal_withholding < 0) {
        return false;
      }
    }
    return true;
  };

  const taxpayerW2s = w2Forms.filter((w2) => w2.owner === 'taxpayer');
  const spouseW2s = w2Forms.filter((w2) => w2.owner === 'spouse');

  return (
    <div className="max-w-5xl mx-auto">
      <div className="bg-white rounded-lg shadow-md p-8">
        <h2 className="text-3xl font-bold mb-2" style={{ color: 'var(--primary-dark)' }}>
          W-2 Income Information
        </h2>
        <p className="text-gray-600 mb-8">
          Add all W-2 forms from employers. You can add multiple W-2s if you changed jobs during the year.
        </p>

        {/* Taxpayer W-2s */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <label className="block text-lg font-semibold" style={{ color: 'var(--primary-dark)' }}>
              Taxpayer W-2 Forms
            </label>
            <button
              onClick={() => addW2Form('taxpayer')}
              className="flex items-center gap-2 px-4 py-2 text-white rounded-lg hover:opacity-90 transition"
              style={{ backgroundColor: 'var(--primary)' }}
            >
              <Plus className="w-4 h-4" />
              Add W-2
            </button>
          </div>

          {taxpayerW2s.length === 0 ? (
            <div className="text-center py-8 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
              <Briefcase className="w-12 h-12 mx-auto mb-3 text-gray-400" />
              <p className="text-gray-500">No W-2 forms added. Click "Add W-2" to get started.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {w2Forms.map((w2, index) => {
                if (w2.owner !== 'taxpayer') return null;
                
                return (
                  <div key={index} className="border-2 border-gray-300 rounded-lg p-6 bg-white">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-2">
                        <Briefcase className="w-5 h-5" style={{ color: 'var(--primary)' }} />
                        <h4 className="font-semibold text-gray-700">
                          W-2 Form {taxpayerW2s.findIndex((w) => w === w2) + 1}
                        </h4>
                      </div>
                      <button
                        onClick={() => removeW2Form(index)}
                        className="text-red-600 hover:text-red-800 transition"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                      <div className="md:col-span-2">
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Employer Name *
                        </label>
                        <input
                          type="text"
                          value={w2.employer_name}
                          onChange={(e) => updateW2Form(index, 'employer_name', e.target.value)}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent text-lg"
                          placeholder="e.g., Acme Corporation"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Wages, Tips, Other Compensation (Box 1) *
                        </label>
                        <div className="relative">
                          <span className="absolute left-4 top-3 text-gray-500 text-lg">$</span>
                          <input
                            type="number"
                            value={w2.wages || ''}
                            onChange={(e) => updateW2Form(index, 'wages', parseFloat(e.target.value) || 0)}
                            className="w-full pl-8 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent text-lg"
                            placeholder="0.00"
                            step="0.01"
                            min="0"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Federal Income Tax Withheld (Box 2) *
                        </label>
                        <div className="relative">
                          <span className="absolute left-4 top-3 text-gray-500 text-lg">$</span>
                          <input
                            type="number"
                            value={w2.federal_withholding || ''}
                            onChange={(e) =>
                              updateW2Form(index, 'federal_withholding', parseFloat(e.target.value) || 0)
                            }
                            className="w-full pl-8 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent text-lg"
                            placeholder="0.00"
                            step="0.01"
                            min="0"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Optional: Employment dates */}
                    <div className="border-t border-gray-200 pt-4">
                      <div className="flex items-center gap-2 mb-3">
                        <Calendar className="w-4 h-4 text-gray-500" />
                        <span className="text-sm font-medium text-gray-700">
                          Employment Dates (Optional)
                        </span>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm text-gray-600 mb-1">Start Date</label>
                          <input
                            type="date"
                            value={w2.start_date || ''}
                            onChange={(e) => updateW2Form(index, 'start_date', e.target.value || null)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                          />
                        </div>
                        <div>
                          <label className="block text-sm text-gray-600 mb-1">End Date</label>
                          <input
                            type="date"
                            value={w2.end_date || ''}
                            onChange={(e) => updateW2Form(index, 'end_date', e.target.value || null)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Spouse W-2s (if married filing jointly) */}
        {filingStatus === 'married_joint' && (
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <label className="block text-lg font-semibold" style={{ color: 'var(--primary-dark)' }}>
                Spouse W-2 Forms
              </label>
              <button
                onClick={() => addW2Form('spouse')}
                className="flex items-center gap-2 px-4 py-2 text-white rounded-lg hover:opacity-90 transition"
                style={{ backgroundColor: 'var(--primary)' }}
              >
                <Plus className="w-4 h-4" />
                Add W-2
              </button>
            </div>

            {spouseW2s.length === 0 ? (
              <div className="text-center py-8 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
                <Briefcase className="w-12 h-12 mx-auto mb-3 text-gray-400" />
                <p className="text-gray-500">No spouse W-2 forms added. Click "Add W-2" if spouse has income.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {w2Forms.map((w2, index) => {
                  if (w2.owner !== 'spouse') return null;
                  
                  return (
                    <div key={index} className="border-2 border-gray-300 rounded-lg p-6 bg-white">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center gap-2">
                          <Briefcase className="w-5 h-5" style={{ color: 'var(--primary)' }} />
                          <h4 className="font-semibold text-gray-700">
                            Spouse W-2 Form {spouseW2s.findIndex((w) => w === w2) + 1}
                          </h4>
                        </div>
                        <button
                          onClick={() => removeW2Form(index)}
                          className="text-red-600 hover:text-red-800 transition"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                        <div className="md:col-span-2">
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Employer Name *
                          </label>
                          <input
                            type="text"
                            value={w2.employer_name}
                            onChange={(e) => updateW2Form(index, 'employer_name', e.target.value)}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent text-lg"
                            placeholder="e.g., Tech Innovations Inc."
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Wages, Tips, Other Compensation (Box 1) *
                          </label>
                          <div className="relative">
                            <span className="absolute left-4 top-3 text-gray-500 text-lg">$</span>
                            <input
                              type="number"
                              value={w2.wages || ''}
                              onChange={(e) => updateW2Form(index, 'wages', parseFloat(e.target.value) || 0)}
                              className="w-full pl-8 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent text-lg"
                              placeholder="0.00"
                              step="0.01"
                              min="0"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Federal Income Tax Withheld (Box 2) *
                          </label>
                          <div className="relative">
                            <span className="absolute left-4 top-3 text-gray-500 text-lg">$</span>
                            <input
                              type="number"
                              value={w2.federal_withholding || ''}
                              onChange={(e) =>
                                updateW2Form(index, 'federal_withholding', parseFloat(e.target.value) || 0)
                              }
                              className="w-full pl-8 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent text-lg"
                              placeholder="0.00"
                              step="0.01"
                              min="0"
                            />
                          </div>
                        </div>
                      </div>

                      {/* Optional: Employment dates */}
                      <div className="border-t border-gray-200 pt-4">
                        <div className="flex items-center gap-2 mb-3">
                          <Calendar className="w-4 h-4 text-gray-500" />
                          <span className="text-sm font-medium text-gray-700">
                            Employment Dates (Optional)
                          </span>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm text-gray-600 mb-1">Start Date</label>
                            <input
                              type="date"
                              value={w2.start_date || ''}
                              onChange={(e) => updateW2Form(index, 'start_date', e.target.value || null)}
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                            />
                          </div>
                          <div>
                            <label className="block text-sm text-gray-600 mb-1">End Date</label>
                            <input
                              type="date"
                              value={w2.end_date || ''}
                              onChange={(e) => updateW2Form(index, 'end_date', e.target.value || null)}
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* Navigation */}
        <div className="flex justify-between pt-6 border-t border-gray-200">
          <button
            onClick={onBack}
            className="px-8 py-3 border-2 border-gray-300 text-gray-700 font-semibold rounded-lg hover:bg-gray-50 transition"
          >
            Back
          </button>
          <button
            onClick={onNext}
            disabled={!isValid()}
            className={`
              px-8 py-3 text-white font-semibold rounded-lg transition-all
              ${
                isValid()
                  ? 'hover:opacity-90 shadow-md'
                  : 'opacity-50 cursor-not-allowed'
              }
            `}
            style={{ backgroundColor: 'var(--primary)' }}
          >
            Continue to Review
          </button>
        </div>
      </div>
    </div>
  );
}

