'use client';

import { CheckCircle2, FileText, Download, AlertTriangle, Users, DollarSign } from 'lucide-react';

export default function ProductPreview() {
  const features = [
    {
      icon: Users,
      title: 'Multi W-2 Support',
      description: 'Add income from multiple jobs—yours and your spouse. Perfect for job changes or dual-income households.',
      highlight: 'For job changers',
    },
    {
      icon: DollarSign,
      title: 'Joint Filing Simulation',
      description: 'See exactly how married filing jointly vs separately affects your refund or balance.',
      highlight: 'Compare scenarios',
    },
    {
      icon: FileText,
      title: 'Form 1040 Draft',
      description: 'Get a complete Form 1040 simulation with all lines filled out—ready to copy or reference.',
      highlight: 'Copy-paste friendly',
    },
    {
      icon: AlertTriangle,
      title: 'Smart Tax Flags',
      description: 'We highlight potential issues like under-withholding, job changes, or filing status mismatches.',
      highlight: 'Avoid mistakes',
    },
    {
      icon: CheckCircle2,
      title: 'Refund Breakdown',
      description: 'Understand exactly where your refund (or balance) comes from—income, withholding, credits.',
      highlight: 'Full transparency',
    },
    {
      icon: Download,
      title: 'PDF Export',
      description: 'Download your simulation as a PDF clearly marked "SIMULATION" for your records.',
      highlight: 'Save for later',
    },
  ];

  return (
    <section className="bg-slate-50 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 mb-4">
            Everything you need to understand your taxes
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Built specifically for W-2 employees with straightforward income—no complex schedules or self-employment
          </p>
        </div>

        {/* Features Grid with staggered animations */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-xl border border-slate-200 p-6 hover:shadow-2xl hover:shadow-emerald-500/10 transition-all duration-300 hover:border-emerald-300 hover:-translate-y-2 transform cursor-pointer card-entrance group"
              >
                {/* Icon with hover effect */}
                <div className="mb-4 rounded-full bg-gradient-to-br from-emerald-50 to-cyan-50 w-12 h-12 flex items-center justify-center group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 group-hover:shadow-lg">
                  <Icon className="h-6 w-6 text-emerald-600 group-hover:text-emerald-700" strokeWidth={1.5} />
                </div>

                {/* Title & Highlight */}
                <div className="mb-3">
                  <h3 className="text-lg font-semibold text-slate-900 mb-1">
                    {feature.title}
                  </h3>
                  <span className="inline-block px-2 py-0.5 rounded text-xs font-medium bg-emerald-50 text-emerald-700">
                    {feature.highlight}
                  </span>
                </div>

                {/* Description */}
                <p className="text-slate-600 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Product Preview Mockup */}
        <div className="mt-16 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-800 p-8 shadow-2xl">
          <div className="bg-white rounded-lg p-6 max-w-4xl mx-auto">
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-200">
              <h4 className="text-lg font-semibold text-slate-900">Your Simulated Tax Return</h4>
              <span className="px-3 py-1 bg-yellow-50 text-yellow-700 text-sm font-medium rounded border border-yellow-200">
                SIMULATION ONLY
              </span>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {/* Left: Income Summary */}
              <div className="space-y-3">
                <h5 className="text-sm font-medium text-slate-600 mb-3">Income & Withholding</h5>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-600">Total W-2 Income</span>
                  <span className="font-semibold text-slate-900">$85,430</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-600">Standard Deduction</span>
                  <span className="font-semibold text-slate-900">-$29,200</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-600">Taxable Income</span>
                  <span className="font-semibold text-slate-900">$56,230</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-600">Federal Tax Owed</span>
                  <span className="font-semibold text-slate-900">$6,340</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-600">Total Withholding</span>
                  <span className="font-semibold text-emerald-600">$7,890</span>
                </div>
              </div>

              {/* Right: Result */}
              <div className="bg-emerald-50 rounded-lg p-6 flex flex-col justify-center items-center border border-emerald-200">
                <div className="text-center">
                  <p className="text-sm font-medium text-emerald-700 mb-2">Estimated Refund</p>
                  <p className="text-4xl font-bold text-emerald-600 mb-3">$1,550</p>
                  <div className="flex items-center gap-2 text-sm text-emerald-700">
                    <CheckCircle2 className="h-4 w-4" />
                    <span>Ready to file</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Smart Flags */}
            <div className="mt-6 pt-6 border-t border-slate-200">
              <div className="flex items-start gap-3 bg-blue-50 rounded-lg p-4 border border-blue-200">
                <AlertTriangle className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-blue-900 mb-1">Job Change Detected</p>
                  <p className="text-sm text-blue-700">
                    You had 2 employers this year. We've accounted for potential withholding differences.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

