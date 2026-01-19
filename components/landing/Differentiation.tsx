'use client';

import { X, CheckCircle2 } from 'lucide-react';

export default function Differentiation() {
  const comparisons = [
    {
      category: 'Purpose',
      them: 'File your taxes and lock you in',
      us: 'Simulate before you commit—file anywhere',
    },
    {
      category: 'Commitment',
      them: 'Create account, answer 100+ questions',
      us: 'Enter W-2 info, get results—no account needed',
    },
    {
      category: 'Pricing',
      them: 'Free start, then surprise fees at filing',
      us: 'Transparent pricing upfront—no surprises',
    },
    {
      category: 'Control',
      them: 'See results only after hours of input',
      us: 'See outcomes in 3 minutes, change inputs anytime',
    },
    {
      category: 'Focus',
      them: 'Upsells, add-ons, upgrade prompts',
      us: 'Just your tax simulation—no upsells',
    },
  ];

  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 mb-4">
            Why we're different from filing software
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            We're not trying to file your taxes—we're helping you understand them first
          </p>
        </div>

        {/* Comparison Table */}
        <div className="max-w-5xl mx-auto">
          {/* Table Header */}
          <div className="grid grid-cols-[1fr,1.2fr,1.2fr] gap-4 mb-6 pb-4 border-b-2 border-slate-200">
            <div></div>
            <div className="text-center">
              <p className="text-sm font-medium text-slate-500 mb-1">Traditional Filing Software</p>
            </div>
            <div className="text-center">
              <p className="text-sm font-medium text-emerald-600 mb-1">W-2 Tax Simulator</p>
            </div>
          </div>

          {/* Comparison Rows */}
          <div className="space-y-4">
            {comparisons.map((item, index) => (
              <div
                key={index}
                className="grid grid-cols-[1fr,1.2fr,1.2fr] gap-4 items-center p-4 rounded-xl hover:bg-slate-50 transition-colors"
              >
                {/* Category */}
                <div>
                  <p className="font-semibold text-slate-900">{item.category}</p>
                </div>

                {/* Them */}
                <div className="flex items-start gap-3 p-4 bg-red-50 rounded-lg border border-red-100">
                  <X className="h-5 w-5 text-red-600 flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-slate-700">{item.them}</p>
                </div>

                {/* Us */}
                <div className="flex items-start gap-3 p-4 bg-emerald-50 rounded-lg border border-emerald-200">
                  <CheckCircle2 className="h-5 w-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-slate-700">{item.us}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom emphasis */}
          <div className="mt-12 text-center p-6 bg-gradient-to-br from-emerald-50 to-cyan-50 rounded-2xl border border-emerald-200">
            <p className="text-lg font-semibold text-slate-900 mb-2">
              Still file wherever you want
            </p>
            <p className="text-slate-600 max-w-2xl mx-auto">
              Use TurboTax, H&R Block, FreeTaxUSA, or a CPA—our simulation doesn't lock you in. 
              We just help you know what to expect before you start.
            </p>
          </div>
        </div>

        {/* Mobile-optimized version (hidden on desktop) */}
        <div className="max-w-2xl mx-auto space-y-6 lg:hidden">
          {comparisons.map((item, index) => (
            <div key={index} className="bg-slate-50 rounded-xl p-6 border border-slate-200">
              <h3 className="font-semibold text-slate-900 mb-4">{item.category}</h3>
              
              <div className="space-y-3">
                {/* Them */}
                <div className="flex items-start gap-3">
                  <X className="h-5 w-5 text-red-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-medium text-slate-500 mb-1">Traditional Software</p>
                    <p className="text-sm text-slate-700">{item.them}</p>
                  </div>
                </div>

                {/* Us */}
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-medium text-emerald-600 mb-1">Our Approach</p>
                    <p className="text-sm text-slate-700">{item.us}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

