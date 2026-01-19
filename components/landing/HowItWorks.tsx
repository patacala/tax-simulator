'use client';

import Link from 'next/link';
import { FileText, Calculator, Download, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function HowItWorks() {
  const steps = [
    {
      number: '01',
      icon: FileText,
      title: 'Enter your W-2 info',
      description: 'Add income from all jobs—yours and your spouse. We support multiple W-2s and mid-year job changes.',
      color: 'emerald',
    },
    {
      number: '02',
      icon: Calculator,
      title: 'We simulate your return',
      description: 'Our engine calculates your federal tax liability, standard deduction, and withholding in real-time.',
      color: 'blue',
    },
    {
      number: '03',
      icon: Download,
      title: 'Get your draft & insights',
      description: 'Receive a Form 1040 simulation, refund estimate, and smart flags about your tax situation.',
      color: 'purple',
    },
  ];

  return (
    <section id="how-it-works" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 mb-4">
            How it works
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Get clarity on your taxes in three simple steps—no account creation, no complicated forms
          </p>
        </div>

        {/* Steps */}
        <div className="grid gap-8 md:grid-cols-3 mb-12">
          {steps.map((step, index) => {
            const Icon = step.icon;
            const colorClasses = {
              emerald: {
                bg: 'bg-emerald-50',
                text: 'text-emerald-600',
                border: 'border-emerald-200',
                numberBg: 'bg-emerald-100',
                numberText: 'text-emerald-700',
              },
              blue: {
                bg: 'bg-blue-50',
                text: 'text-blue-600',
                border: 'border-blue-200',
                numberBg: 'bg-blue-100',
                numberText: 'text-blue-700',
              },
              purple: {
                bg: 'bg-purple-50',
                text: 'text-purple-600',
                border: 'border-purple-200',
                numberBg: 'bg-purple-100',
                numberText: 'text-purple-700',
              },
            }[step.color];

            return (
              <div
                key={index}
                className={`relative rounded-2xl border ${colorClasses.border} ${colorClasses.bg} p-8 transition-all hover:shadow-lg`}
              >
                {/* Connector arrow (hidden on mobile, shown on desktop for middle steps) */}
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2 z-10">
                    <ArrowRight className="h-6 w-6 text-slate-300" />
                  </div>
                )}

                {/* Step number */}
                <div className={`inline-flex items-center justify-center px-3 py-1 rounded-full ${colorClasses.numberBg} ${colorClasses.numberText} text-sm font-bold mb-4`}>
                  {step.number}
                </div>

                {/* Icon */}
                <div className={`mb-4 ${colorClasses.text}`}>
                  <Icon className="h-10 w-10" strokeWidth={1.5} />
                </div>

                {/* Content */}
                <h3 className="text-xl font-semibold text-slate-900 mb-3">
                  {step.title}
                </h3>
                <p className="text-slate-600 leading-relaxed">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center">
          <Button 
            size="lg" 
            className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-6 text-lg shadow-lg shadow-emerald-600/30"
            asChild
          >
            <Link href="/tax-simulator">
              Start Your Simulation Now
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
          
          <p className="mt-4 text-sm text-slate-600">
            Takes about 3 minutes · No credit card required
          </p>
        </div>
      </div>
    </section>
  );
}

