'use client';

import Link from 'next/link';
import { ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-slate-50 to-white">
      {/* Animated background decoration */}
      <div className="absolute inset-0 bg-grid-slate-100 [mask-image:linear-gradient(0deg,white,rgba(255,255,255,0.6))] -z-10 animate-pulse" />
      
      {/* Floating gradient orbs */}
      <div className="absolute top-20 -left-40 h-96 w-96 bg-gradient-to-br from-emerald-300 to-cyan-300 rounded-full opacity-20 blur-3xl animate-float" />
      <div className="absolute -bottom-20 -right-40 h-96 w-96 bg-gradient-to-br from-blue-300 to-purple-300 rounded-full opacity-20 blur-3xl animate-float-delayed" />
      
      <div className="mx-auto max-w-7xl px-6 py-16 sm:py-24 lg:px-8 lg:py-32">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
          {/* Left: Copy */}
          <div className="flex flex-col justify-center">
            {/* Badge with shine effect */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r from-emerald-50 to-cyan-50 text-emerald-700 text-sm font-medium w-fit mb-6 border border-emerald-200 shadow-sm hover:shadow-md transition-all duration-300 hover:scale-105">
              <Sparkles className="h-4 w-4 animate-pulse" />
              No filing · No surprises
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 mb-6">
              See exactly what your tax return will look like—
              <span className="text-emerald-600">before you file</span>
            </h1>

            {/* Subheadline */}
            <p className="text-xl text-slate-600 mb-8 leading-relaxed">
              We simulate your federal tax return so you can avoid surprises, 
              understand your refund, and file with confidence. No commitment. No filing. Just clarity.
            </p>

            {/* CTA Buttons with enhanced effects */}
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <Button 
                size="lg" 
                className="bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 text-white px-8 py-6 text-lg shadow-xl shadow-emerald-600/40 hover:shadow-2xl hover:shadow-emerald-600/50 transform hover:scale-105 transition-all duration-300 relative overflow-hidden group"
                asChild
              >
                <Link href="/tax-simulator">
                  <span className="relative z-10 flex items-center">
                    Start Free Simulation
                    <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-emerald-400 to-cyan-400 opacity-0 group-hover:opacity-20 transition-opacity" />
                </Link>
              </Button>
              
              <Button 
                size="lg" 
                variant="outline" 
                className="px-8 py-6 text-lg border-2 border-slate-300 hover:border-emerald-300 hover:bg-emerald-50 transform hover:scale-105 transition-all duration-300"
                asChild
              >
                <Link href="#how-it-works">
                  See How It Works
                </Link>
              </Button>
            </div>

            {/* Trust micro-copy */}
            <div className="flex flex-wrap gap-6 text-sm text-slate-600">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                <span>No credit card required</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                <span>Federal tax only</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                <span>Results in 3 minutes</span>
              </div>
            </div>
          </div>

          {/* Right: Product mockup with animations */}
          <div className="relative">
            <div className="relative rounded-2xl bg-gradient-to-br from-slate-900 to-slate-800 p-8 shadow-2xl hover:shadow-emerald-500/20 transition-all duration-500 hover:scale-105 transform">
              {/* Mock browser chrome */}
              <div className="flex gap-2 mb-6">
                <div className="h-3 w-3 rounded-full bg-red-400 animate-pulse"></div>
                <div className="h-3 w-3 rounded-full bg-yellow-400 animate-pulse" style={{ animationDelay: '0.2s' }}></div>
                <div className="h-3 w-3 rounded-full bg-green-400 animate-pulse" style={{ animationDelay: '0.4s' }}></div>
              </div>

              {/* Mock content with hover effects */}
              <div className="bg-white rounded-lg p-6 space-y-4 hover:shadow-lg transition-shadow">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm font-medium text-slate-600">Your Tax Summary</span>
                  <span className="px-2 py-1 bg-emerald-50 text-emerald-700 text-xs font-medium rounded">SIMULATION</span>
                </div>

                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-slate-600">Total Income</span>
                    <span className="font-semibold text-slate-900">$85,430</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-slate-600">Withholding</span>
                    <span className="font-semibold text-slate-900">$12,340</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-slate-600">Tax Owed</span>
                    <span className="font-semibold text-slate-900">$11,240</span>
                  </div>
                  <div className="h-px bg-slate-200 my-3"></div>
                  <div className="flex justify-between items-center">
                    <span className="text-base font-medium text-slate-900">Estimated Refund</span>
                    <span className="text-2xl font-bold text-emerald-600">$1,100</span>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-200">
                  <div className="flex items-center gap-2 text-sm text-emerald-700">
                    <CheckCircle2 className="h-4 w-4" />
                    <span>Ready to export as Form 1040 draft</span>
                  </div>
                </div>
              </div>

              {/* Decorative gradient orb */}
              <div className="absolute -top-12 -right-12 h-64 w-64 bg-gradient-to-br from-emerald-400 to-cyan-400 rounded-full opacity-20 blur-3xl -z-10"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

