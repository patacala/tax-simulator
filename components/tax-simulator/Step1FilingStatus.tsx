'use client';

/**
 * Step 1: Filing Status & Taxpayer Information
 * 
 * Collects:
 * - Filing status (Single or Married Filing Jointly)
 * - Taxpayer name
 * - Spouse name (if married)
 * - Dependents (optional)
 */

import React from 'react';
import { Plus, Trash2, Users, User } from 'lucide-react';
import type { FilingStatus, TaxpayerInfo, SpouseInfo, Dependent } from '@/lib/tax/types';

interface Step1Props {
  filingStatus: FilingStatus;
  taxpayer: TaxpayerInfo;
  spouse: SpouseInfo | null;
  dependents: Dependent[];
  onFilingStatusChange: (status: FilingStatus) => void;
  onTaxpayerChange: (taxpayer: TaxpayerInfo) => void;
  onSpouseChange: (spouse: SpouseInfo | null) => void;
  onDependentsChange: (dependents: Dependent[]) => void;
  onNext: () => void;
}

export default function Step1FilingStatus({
  filingStatus,
  taxpayer,
  spouse,
  dependents,
  onFilingStatusChange,
  onTaxpayerChange,
  onSpouseChange,
  onDependentsChange,
  onNext,
}: Step1Props) {
  
  // Validation
  const isValid = () => {
    if (!taxpayer.first_name || !taxpayer.last_name) return false;
    if (filingStatus === 'married_joint' && (!spouse?.first_name || !spouse?.last_name)) {
      return false;
    }
    // Check all dependents have complete info
    for (const dep of dependents) {
      if (!dep.first_name || !dep.last_name || !dep.relationship || !dep.age) {
        return false;
      }
    }
    return true;
  };

  const handleFilingStatusChange = (status: FilingStatus) => {
    onFilingStatusChange(status);
    if (status === 'single') {
      onSpouseChange(null);
    } else if (status === 'married_joint' && !spouse) {
      onSpouseChange({ first_name: '', last_name: '' });
    }
  };

  const addDependent = () => {
    onDependentsChange([
      ...dependents,
      { first_name: '', last_name: '', relationship: '', age: 0 },
    ]);
  };

  const removeDependent = (index: number) => {
    onDependentsChange(dependents.filter((_, i) => i !== index));
  };

  const updateDependent = (index: number, field: keyof Dependent, value: string | number) => {
    const updated = [...dependents];
    updated[index] = { ...updated[index], [field]: value };
    onDependentsChange(updated);
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-lg shadow-md p-8">
        <h2 className="text-3xl font-bold mb-2" style={{ color: 'var(--primary-dark)' }}>
          Basic Information
        </h2>
        <p className="text-gray-600 mb-8">
          Let's start with your filing status and basic information
        </p>

        {/* Filing Status */}
        <div className="mb-8">
          <label className="block text-lg font-semibold mb-4" style={{ color: 'var(--primary-dark)' }}>
            Filing Status
          </label>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <button
              onClick={() => handleFilingStatusChange('single')}
              className={`
                p-6 rounded-lg border-2 transition-all duration-200
                flex items-center gap-4
                ${
                  filingStatus === 'single'
                    ? 'border-primary bg-green-50 shadow-md'
                    : 'border-gray-300 hover:border-gray-400 bg-white'
                }
              `}
              style={{
                borderColor: filingStatus === 'single' ? 'var(--primary)' : undefined,
              }}
            >
              <User 
                className="w-8 h-8" 
                style={{ color: filingStatus === 'single' ? 'var(--primary)' : undefined }}
              />
              <div className="text-left">
                <div className="font-semibold text-lg">Single</div>
                <div className="text-sm text-gray-600">Filing as an individual</div>
              </div>
            </button>

            <button
              onClick={() => handleFilingStatusChange('married_joint')}
              className={`
                p-6 rounded-lg border-2 transition-all duration-200
                flex items-center gap-4
                ${
                  filingStatus === 'married_joint'
                    ? 'border-primary bg-green-50 shadow-md'
                    : 'border-gray-300 hover:border-gray-400 bg-white'
                }
              `}
              style={{
                borderColor: filingStatus === 'married_joint' ? 'var(--primary)' : undefined,
              }}
            >
              <Users 
                className="w-8 h-8" 
                style={{ color: filingStatus === 'married_joint' ? 'var(--primary)' : undefined }}
              />
              <div className="text-left">
                <div className="font-semibold text-lg">Married Filing Jointly</div>
                <div className="text-sm text-gray-600">Filing with your spouse</div>
              </div>
            </button>
          </div>
        </div>

        {/* Taxpayer Information */}
        <div className="mb-8">
          <label className="block text-lg font-semibold mb-4" style={{ color: 'var(--primary-dark)' }}>
            Taxpayer Information
          </label>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                First Name *
              </label>
              <input
                type="text"
                value={taxpayer.first_name}
                onChange={(e) => onTaxpayerChange({ ...taxpayer, first_name: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent text-lg"
                placeholder="John"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Last Name *
              </label>
              <input
                type="text"
                value={taxpayer.last_name}
                onChange={(e) => onTaxpayerChange({ ...taxpayer, last_name: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent text-lg"
                placeholder="Doe"
                required
              />
            </div>
          </div>
        </div>

        {/* Spouse Information (if married) */}
        {filingStatus === 'married_joint' && (
          <div className="mb-8">
            <label className="block text-lg font-semibold mb-4" style={{ color: 'var(--primary-dark)' }}>
              Spouse Information
            </label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  First Name *
                </label>
                <input
                  type="text"
                  value={spouse?.first_name || ''}
                  onChange={(e) =>
                    onSpouseChange({ ...spouse, first_name: e.target.value, last_name: spouse?.last_name || '' })
                  }
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent text-lg"
                  placeholder="Jane"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Last Name *
                </label>
                <input
                  type="text"
                  value={spouse?.last_name || ''}
                  onChange={(e) =>
                    onSpouseChange({ ...spouse, first_name: spouse?.first_name || '', last_name: e.target.value })
                  }
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent text-lg"
                  placeholder="Doe"
                  required
                />
              </div>
            </div>
          </div>
        )}

        {/* Dependents Section */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <label className="block text-lg font-semibold" style={{ color: 'var(--primary-dark)' }}>
              Dependents (Optional)
            </label>
            <button
              onClick={addDependent}
              className="flex items-center gap-2 px-4 py-2 text-white rounded-lg hover:opacity-90 transition"
              style={{ backgroundColor: 'var(--primary)' }}
            >
              <Plus className="w-4 h-4" />
              Add Dependent
            </button>
          </div>

          {dependents.length === 0 ? (
            <div className="text-center py-8 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
              <p className="text-gray-500">No dependents added. Click "Add Dependent" to add one.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {dependents.map((dependent, index) => (
                <div key={index} className="border border-gray-300 rounded-lg p-4 bg-gray-50">
                  <div className="flex items-start justify-between mb-4">
                    <h4 className="font-semibold text-gray-700">Dependent {index + 1}</h4>
                    <button
                      onClick={() => removeDependent(index)}
                      className="text-red-600 hover:text-red-800 transition"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        First Name
                      </label>
                      <input
                        type="text"
                        value={dependent.first_name}
                        onChange={(e) => updateDependent(index, 'first_name', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                        placeholder="First name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Last Name
                      </label>
                      <input
                        type="text"
                        value={dependent.last_name}
                        onChange={(e) => updateDependent(index, 'last_name', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                        placeholder="Last name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Relationship
                      </label>
                      <input
                        type="text"
                        value={dependent.relationship}
                        onChange={(e) => updateDependent(index, 'relationship', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                        placeholder="e.g., Son, Daughter"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Age
                      </label>
                      <input
                        type="number"
                        value={dependent.age || ''}
                        onChange={(e) => updateDependent(index, 'age', parseInt(e.target.value) || 0)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                        placeholder="Age"
                        min="0"
                        max="100"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Navigation */}
        <div className="flex justify-end pt-6 border-t border-gray-200">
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
            Continue to Income
          </button>
        </div>
      </div>
    </div>
  );
}

