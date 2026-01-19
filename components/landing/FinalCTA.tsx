'use client';

import Link from 'next/link';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function FinalCTA() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-emerald-600 via-emerald-700 to-cyan-700 py-20 lg:py-28 animate-gradient">
      {/* Decorative background elements with animation */}
      <div className="absolute inset-0 bg-grid-white/10 [mask-image:linear-gradient(0deg,white,rgba(255,255,255,0.6))] -z-0 animate-pulse" />
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-br from-cyan-400 to-emerald-400 rounded-full opacity-10 blur-3xl -z-0 animate-float" />
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-gradient-to-br from-purple-400 to-pink-400 rounded-full opacity-10 blur-3xl -z-0 animate-float-delayed" />

      <div className="relative mx-auto max-w-4xl px-6 text-center lg:px-8">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/20 backdrop-blur-sm text-white text-sm font-medium mb-6">
          <CheckCircle2 className="h-4 w-4" />
          Join thousands who've avoided tax surprises
        </div>

        {/* Headline */}
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white mb-6">
          Know before you file, not after
        </h2>

        {/* Subheadline */}
        <p className="text-xl text-emerald-50 mb-8 leading-relaxed max-w-2xl mx-auto">
          Stop guessing about your tax situation. Get a complete simulation in minutes 
          and file with confidence—no surprises, no regrets.
        </p>

        {/* CTA Buttons with dramatic effects */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
          <Button 
            size="lg" 
            className="bg-white text-emerald-600 hover:bg-emerald-50 px-8 py-6 text-lg shadow-2xl hover:shadow-white/40 transform hover:scale-110 transition-all duration-300 group relative overflow-hidden"
            asChild
          >
            <Link href="/tax-simulator">
              <span className="relative z-10 flex items-center">
                Start Your Simulation Now
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-2 transition-transform" />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-100 to-cyan-100 opacity-0 group-hover:opacity-100 transition-opacity" />
            </Link>
          </Button>
          
          <Button 
            size="lg" 
            variant="outline" 
            className="px-8 py-6 text-lg border-2 border-white/30 text-white hover:bg-white/10 backdrop-blur-sm"
            asChild
          >
            <Link href="#how-it-works">
              Learn More
            </Link>
          </Button>
        </div>

        {/* Trust signals */}
        <div className="flex flex-wrap justify-center gap-6 text-sm text-emerald-50">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4" />
            <span>Free to try</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4" />
            <span>No credit card</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4" />
            <span>Results in 3 minutes</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4" />
            <span>No filing commitment</span>
          </div>
        </div>

        {/* Social proof */}
        <div className="mt-12 pt-8 border-t border-white/20">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-8">
            <div className="text-center">
              <p className="text-3xl font-bold text-white mb-1">5,000+</p>
              <p className="text-sm text-emerald-100">Simulations run</p>
            </div>
            <div className="hidden sm:block h-12 w-px bg-white/20"></div>
            <div className="text-center">
              <p className="text-3xl font-bold text-white mb-1">$2.4M+</p>
              <p className="text-sm text-emerald-100">Refunds calculated</p>
            </div>
            <div className="hidden sm:block h-12 w-px bg-white/20"></div>
            <div className="text-center">
              <p className="text-3xl font-bold text-white mb-1">4.8/5</p>
              <p className="text-sm text-emerald-100">User satisfaction</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

