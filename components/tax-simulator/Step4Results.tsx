'use client';

/**
 * Step 4: Results & Form 1040 Simulation
 * 
 * Displays:
 * - Calculation results
 * - Form 1040 simulation
 * - Educational flags and insights
 * - Copy/download options
 */

import React, { useState } from 'react';
import { 
  Copy, 
  Download, 
  AlertCircle, 
  Info, 
  Lightbulb, 
  CheckCircle,
  RefreshCw,
  FileText 
} from 'lucide-react';
import type { SimulationInput, SimulationResult } from '@/lib/tax/types';
import { formatCurrency } from '@/lib/tax/calculator';
import { generateForm1040Simulation, generateForm1040Text, generateSimpleSummary } from '@/lib/tax/form1040';
import { downloadPDFDocument } from '@/lib/tax/pdf-export';
import { TAX_YEAR } from '@/lib/tax/constants';

interface Step4Props {
  input: SimulationInput;
  result: SimulationResult;
  onStartNew: () => void;
  onBack: () => void;
}

export default function Step4Results({ input, result, onStartNew, onBack }: Step4Props) {
  const [copied, setCopied] = useState(false);
  const [viewMode, setViewMode] = useState<'summary' | 'full'>('summary');

  const { breakdown, flags } = result;
  const form1040 = generateForm1040Simulation(input, result);

  const handleCopy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const handleDownload = () => {
    const text = generateForm1040Text(form1040);
    const blob = new Blob([text], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `tax-simulation-${TAX_YEAR}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const isRefund = breakdown.refund_or_balance > 0;
  const isOwed = breakdown.refund_or_balance < 0;

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'warning':
        return <AlertCircle className="w-5 h-5 text-amber-600" />;
      case 'suggestion':
        return <Lightbulb className="w-5 h-5 text-blue-600" />;
      case 'info':
      default:
        return <Info className="w-5 h-5 text-gray-600" />;
    }
  };

  return (
    <div className="max-w-6xl mx-auto">
      {/* Results Header */}
      <div 
        className="bg-gradient-to-r from-green-600 to-green-700 rounded-lg shadow-lg p-8 mb-8 text-white"
        style={{ background: 'linear-gradient(135deg, var(--primary) 0%, var(--primary-dark) 100%)' }}
      >
        <div className="flex items-center gap-3 mb-4">
          <CheckCircle className="w-8 h-8" />
          <h2 className="text-3xl font-bold">
            Your Tax Simulation is Ready!
          </h2>
        </div>
        <p className="text-green-100 text-lg">
          Below is your estimated {TAX_YEAR} federal tax calculation based on the information you provided.
        </p>
      </div>

      {/* Main Result Card */}
      <div className="bg-white rounded-lg shadow-md p-8 mb-6">
        <div className="text-center mb-8">
          <h3 className="text-2xl font-bold mb-4" style={{ color: 'var(--primary-dark)' }}>
            Estimated Result
          </h3>
          
          {isRefund && (
            <div className="inline-block bg-green-50 border-2 border-green-500 rounded-lg p-6">
              <div className="text-sm font-medium text-green-700 mb-2">ESTIMATED REFUND</div>
              <div className="text-5xl font-bold text-green-600">
                {formatCurrency(breakdown.refund_or_balance)}
              </div>
            </div>
          )}
          
          {isOwed && (
            <div className="inline-block bg-red-50 border-2 border-red-500 rounded-lg p-6">
              <div className="text-sm font-medium text-red-700 mb-2">ESTIMATED AMOUNT OWED</div>
              <div className="text-5xl font-bold text-red-600">
                {formatCurrency(Math.abs(breakdown.refund_or_balance))}
              </div>
            </div>
          )}
          
          {!isRefund && !isOwed && (
            <div className="inline-block bg-gray-50 border-2 border-gray-400 rounded-lg p-6">
              <div className="text-sm font-medium text-gray-700 mb-2">TAX EXACTLY MATCHES WITHHOLDING</div>
              <div className="text-4xl font-bold text-gray-600">
                No Refund or Balance Due
              </div>
            </div>
          )}
        </div>

        {/* Breakdown */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div className="border border-gray-200 rounded-lg p-4">
            <div className="text-sm font-medium text-gray-600 mb-2">Gross Income</div>
            <div className="text-2xl font-bold text-gray-900">{formatCurrency(breakdown.gross_income)}</div>
          </div>
          
          <div className="border border-gray-200 rounded-lg p-4">
            <div className="text-sm font-medium text-gray-600 mb-2">Standard Deduction</div>
            <div className="text-2xl font-bold text-gray-900">{formatCurrency(breakdown.standard_deduction)}</div>
          </div>
          
          <div className="border border-gray-200 rounded-lg p-4">
            <div className="text-sm font-medium text-gray-600 mb-2">Taxable Income</div>
            <div className="text-2xl font-bold text-gray-900">{formatCurrency(breakdown.taxable_income)}</div>
          </div>
          
          <div className="border border-gray-200 rounded-lg p-4">
            <div className="text-sm font-medium text-gray-600 mb-2">Estimated Tax</div>
            <div className="text-2xl font-bold text-gray-900">{formatCurrency(breakdown.estimated_tax)}</div>
          </div>
          
          {breakdown.total_credits > 0 && (
            <div className="border border-green-200 rounded-lg p-4 bg-green-50">
              <div className="text-sm font-medium text-green-700 mb-2">Total Credits</div>
              <div className="text-2xl font-bold text-green-600">{formatCurrency(breakdown.total_credits)}</div>
            </div>
          )}
          
          <div className="border border-gray-200 rounded-lg p-4">
            <div className="text-sm font-medium text-gray-600 mb-2">Federal Withholding</div>
            <div className="text-2xl font-bold text-gray-900">{formatCurrency(breakdown.total_withholding)}</div>
          </div>
        </div>
      </div>

      {/* Flags & Insights */}
      {flags.length > 0 && (
        <div className="bg-white rounded-lg shadow-md p-8 mb-6">
          <h3 className="text-2xl font-bold mb-4" style={{ color: 'var(--primary-dark)' }}>
            Insights & Educational Notes
          </h3>
          <div className="space-y-4">
            {flags.map((flag, index) => (
              <div
                key={index}
                className={`
                  border-l-4 p-4 rounded-r
                  ${flag.severity === 'warning' ? 'bg-amber-50 border-amber-400' : ''}
                  ${flag.severity === 'suggestion' ? 'bg-blue-50 border-blue-400' : ''}
                  ${flag.severity === 'info' ? 'bg-gray-50 border-gray-400' : ''}
                `}
              >
                <div className="flex items-start gap-3">
                  {getSeverityIcon(flag.severity)}
                  <div className="flex-1">
                    <h4 className="font-semibold mb-1">{flag.title}</h4>
                    <p className="text-sm text-gray-700">{flag.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Form 1040 Simulation */}
      <div className="bg-white rounded-lg shadow-md p-8 mb-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <FileText className="w-6 h-6" style={{ color: 'var(--primary)' }} />
            <h3 className="text-2xl font-bold" style={{ color: 'var(--primary-dark)' }}>
              Form 1040 Simulation
            </h3>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setViewMode('summary')}
              className={`
                px-4 py-2 rounded-lg font-medium transition
                ${viewMode === 'summary' ? 'bg-primary text-white' : 'bg-gray-200 text-gray-700'}
              `}
              style={{ backgroundColor: viewMode === 'summary' ? 'var(--primary)' : undefined }}
            >
              Summary
            </button>
            <button
              onClick={() => setViewMode('full')}
              className={`
                px-4 py-2 rounded-lg font-medium transition
                ${viewMode === 'full' ? 'bg-primary text-white' : 'bg-gray-200 text-gray-700'}
              `}
              style={{ backgroundColor: viewMode === 'full' ? 'var(--primary)' : undefined }}
            >
              Full Form
            </button>
          </div>
        </div>

        <div className="bg-gray-50 rounded-lg p-6 border-2 border-gray-300">
          <div className="bg-amber-100 border border-amber-300 rounded p-3 mb-4 text-center">
            <p className="text-sm font-bold text-amber-900">
              ★ ESTIMATED SIMULATION ONLY - NOT AN OFFICIAL IRS DOCUMENT ★
            </p>
          </div>
          
          <pre className="whitespace-pre-wrap font-mono text-sm bg-white p-6 rounded border border-gray-300 overflow-x-auto">
            {viewMode === 'summary' 
              ? generateSimpleSummary(form1040)
              : generateForm1040Text(form1040)
            }
          </pre>

          <div className="flex gap-3 mt-4 flex-wrap">
            <button
              onClick={() => handleCopy(viewMode === 'summary' ? generateSimpleSummary(form1040) : generateForm1040Text(form1040))}
              className="flex items-center gap-2 px-4 py-2 bg-gray-700 text-white rounded-lg hover:bg-gray-800 transition"
            >
              {copied ? <CheckCircle className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              {copied ? 'Copied!' : 'Copy to Clipboard'}
            </button>
            
            <button
              onClick={handleDownload}
              className="flex items-center gap-2 px-4 py-2 text-white rounded-lg hover:opacity-90 transition"
              style={{ backgroundColor: 'var(--primary)' }}
            >
              <Download className="w-4 h-4" />
              Download as Text
            </button>

            <button
              onClick={() => downloadPDFDocument(form1040)}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
            >
              <FileText className="w-4 h-4" />
              Download PDF Format
            </button>
          </div>
        </div>
      </div>

      {/* Disclaimer */}
      <div className="bg-red-50 border-2 border-red-300 rounded-lg p-6 mb-6">
        <h4 className="font-bold text-red-900 mb-2">Important Legal Disclaimer</h4>
        <p className="text-sm text-red-800 mb-2">
          This is an <strong>ESTIMATED SIMULATION</strong> for educational purposes only. 
          This tool does NOT file taxes with the IRS and does NOT constitute professional tax advice.
        </p>
        <p className="text-sm text-red-800">
          For actual tax filing, please use official IRS-approved software or consult with a qualified tax professional.
        </p>
      </div>

      {/* Navigation */}
      <div className="flex justify-between">
        <button
          onClick={onBack}
          className="px-8 py-3 border-2 border-gray-300 text-gray-700 font-semibold rounded-lg hover:bg-gray-50 transition"
        >
          Back to Review
        </button>
        <button
          onClick={onStartNew}
          className="flex items-center gap-2 px-8 py-3 text-white font-semibold rounded-lg hover:opacity-90 transition"
          style={{ backgroundColor: 'var(--primary)' }}
        >
          <RefreshCw className="w-5 h-5" />
          Start New Simulation
        </button>
      </div>
    </div>
  );
}

