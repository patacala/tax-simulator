'use client';

import Link from 'next/link';
import { CheckCircle2, ArrowRight, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function PricingSection() {
  const freeFeatures = [
    'Basic tax calculation',
    'Single filing status',
    'One W-2 entry',
    'Refund estimate',
  ];

  const paidFeatures = [
    'Multi W-2 support (you + spouse)',
    'Joint vs Separate comparison',
    'Form 1040 draft with all lines',
    'Smart tax flags & insights',
    'PDF export (clearly marked simulation)',
    'Job change detection',
    'Save & edit simulations',
    'Priority support',
  ];

  return (
    <section id="pricing" className="bg-slate-50 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 mb-4">
            Simple, transparent pricing
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Try for free, upgrade for complete insights—no hidden fees, no surprises
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid gap-8 lg:grid-cols-2 max-w-5xl mx-auto">
          {/* Free Plan */}
          <div className="bg-white rounded-2xl border-2 border-slate-200 p-8 hover:border-emerald-300 hover:shadow-xl transition-all duration-300 transform hover:scale-105">
            <div className="mb-6">
              <h3 className="text-2xl font-bold text-slate-900 mb-2">Free Preview</h3>
              <div className="flex items-baseline gap-2 mb-4">
                <span className="text-5xl font-bold text-slate-900">$0</span>
              </div>
              <p className="text-slate-600">
                Perfect for simple W-2 situations—see if this tool works for you
              </p>
            </div>

            <div className="mb-8">
              <p className="text-sm font-medium text-slate-900 mb-4">What's included:</p>
              <ul className="space-y-3">
                {freeFeatures.map((feature, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <span className="text-slate-700">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Button 
              size="lg" 
              variant="outline" 
              className="w-full py-6 text-lg border-slate-300"
              asChild
            >
              <Link href="/tax-simulator">
                Try Free
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>

          {/* Paid Plan - Emphasized with animations */}
          <div className="relative bg-gradient-to-br from-emerald-600 via-emerald-700 to-cyan-700 rounded-2xl border-2 border-emerald-400 p-8 shadow-2xl hover:shadow-emerald-500/50 transform hover:scale-105 transition-all duration-300 animate-gradient">
            {/* Popular badge with pulse */}
            <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 animate-bounce">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-yellow-400 to-orange-400 text-yellow-900 text-sm font-bold shadow-xl hover:shadow-2xl transition-shadow">
                <Sparkles className="h-4 w-4 animate-pulse" />
                Most Popular
              </span>
            </div>

            <div className="mb-6 text-white">
              <h3 className="text-2xl font-bold mb-2">Complete Simulation</h3>
              <div className="flex items-baseline gap-2 mb-4">
                <span className="text-5xl font-bold">$29</span>
                <span className="text-emerald-100">one-time</span>
              </div>
              <p className="text-emerald-50">
                Everything you need for complex W-2 scenarios and confident filing
              </p>
            </div>

            <div className="mb-8">
              <p className="text-sm font-medium text-white mb-4">Everything in Free, plus:</p>
              <ul className="space-y-3">
                {paidFeatures.map((feature, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-emerald-200 flex-shrink-0 mt-0.5" />
                    <span className="text-white">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Button 
              size="lg" 
              className="w-full py-6 text-lg bg-white text-emerald-600 hover:bg-emerald-50 shadow-2xl hover:shadow-white/30 transform hover:scale-105 transition-all duration-300 group relative overflow-hidden"
              asChild
            >
              <Link href="/tax-simulator">
                <span className="relative z-10 flex items-center justify-center">
                  Start Simulation
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-emerald-100 to-cyan-100 opacity-0 group-hover:opacity-100 transition-opacity" />
              </Link>
            </Button>

            <p className="mt-4 text-center text-sm text-emerald-100">
              One-time payment · No subscription · Use for current tax year
            </p>
          </div>
        </div>

        {/* Bottom reassurance */}
        <div className="mt-12 text-center">
          <div className="inline-flex flex-col sm:flex-row gap-6 items-center text-sm text-slate-600">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-600" />
              <span>No hidden fees</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-600" />
              <span>No recurring charges</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-600" />
              <span>File anywhere after</span>
            </div>
          </div>
        </div>

        {/* Refund policy */}
        <div className="mt-8 max-w-2xl mx-auto text-center">
          <p className="text-sm text-slate-500">
            <strong className="font-medium text-slate-600">Money-back guarantee:</strong> If you're not satisfied with your simulation, 
            contact us within 7 days for a full refund—no questions asked.
          </p>
        </div>
      </div>
    </section>
  );
}

