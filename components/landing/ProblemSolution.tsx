'use client';

import { AlertCircle, CheckCircle2, ArrowRight } from 'lucide-react';

export default function ProblemSolution() {
  const problems = [
    {
      title: 'Free filing tools hide surprises',
      description: 'You enter everything, wait an hour, then discover you owe money—or made mistakes.',
    },
    {
      title: 'Job changes mess up withholding',
      description: 'Multiple W-2s or mid-year switches can create unexpected tax bills at filing time.',
    },
    {
      title: 'Filing status decisions are confusing',
      description: 'Should you file jointly or separately? The wrong choice can cost you hundreds.',
    },
  ];

  const solutions = [
    {
      title: 'We simulate before you commit',
      description: 'See your exact tax outcome without entering a filing pipeline or creating accounts.',
    },
    {
      title: 'Handle complex W-2 scenarios',
      description: 'Multiple jobs, spouse income, mid-year changes—we handle it all accurately.',
    },
    {
      title: 'Make confident decisions',
      description: 'Compare filing statuses, understand deductions, and know your refund in advance.',
    },
  ];

  return (
    <section className="bg-slate-50 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 mb-4">
            Tax season shouldn't feel like a gamble
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Most people discover their tax situation only after spending hours in filing software. 
            There's a better way.
          </p>
        </div>

        {/* Problem → Solution Grid */}
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12 items-start">
          {/* Problems Column */}
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-50 text-red-700 text-sm font-medium mb-6">
              <AlertCircle className="h-4 w-4" />
              Common Problems
            </div>
            
            <div className="space-y-6">
              {problems.map((problem, index) => (
                <div key={index} className="bg-white border border-red-100 rounded-xl p-6">
                  <h3 className="text-lg font-semibold text-slate-900 mb-2">
                    {problem.title}
                  </h3>
                  <p className="text-slate-600">
                    {problem.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Solutions Column */}
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-sm font-medium mb-6">
              <CheckCircle2 className="h-4 w-4" />
              Our Solution
            </div>
            
            <div className="space-y-6">
              {solutions.map((solution, index) => (
                <div key={index} className="bg-white border border-emerald-100 rounded-xl p-6 shadow-sm">
                  <h3 className="text-lg font-semibold text-slate-900 mb-2">
                    {solution.title}
                  </h3>
                  <p className="text-slate-600">
                    {solution.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 text-center">
          <p className="text-lg font-medium text-slate-900 mb-4">
            Know before you file, not after
          </p>
          <div className="inline-flex items-center gap-2 text-emerald-600 font-medium hover:gap-3 transition-all cursor-pointer">
            See how it works
            <ArrowRight className="h-5 w-5" />
          </div>
        </div>
      </div>
    </section>
  );
}

