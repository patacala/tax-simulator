'use client';

import { Shield, Lock, BookOpen, Users } from 'lucide-react';

export default function TrustSignals() {
  return (
    <section className="bg-white border-y border-slate-200 py-12">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Main trust headline */}
        <div className="text-center mb-12">
          <p className="text-base font-medium text-emerald-600 mb-2">
            Trusted by W-2 workers across the U.S.
          </p>
          <p className="text-sm text-slate-600 max-w-2xl mx-auto">
            Our simulation tool helps thousands understand their taxes before filing—no commitment required
          </p>
        </div>

        {/* Trust badges grid */}
        <div className="grid grid-cols-2 gap-6 lg:grid-cols-4 lg:gap-8">
          {/* Privacy & Security */}
          <div className="flex flex-col items-center text-center">
            <div className="mb-3 rounded-full bg-emerald-50 p-3">
              <Lock className="h-6 w-6 text-emerald-600" />
            </div>
            <h3 className="text-sm font-semibold text-slate-900 mb-1">Bank-Level Security</h3>
            <p className="text-xs text-slate-600">Your data is encrypted and never shared</p>
          </div>

          {/* Educational Only */}
          <div className="flex flex-col items-center text-center">
            <div className="mb-3 rounded-full bg-blue-50 p-3">
              <BookOpen className="h-6 w-6 text-blue-600" />
            </div>
            <h3 className="text-sm font-semibold text-slate-900 mb-1">Educational Tool</h3>
            <p className="text-xs text-slate-600">Simulation only—not tax filing software</p>
          </div>

          {/* No Lock-in */}
          <div className="flex flex-col items-center text-center">
            <div className="mb-3 rounded-full bg-purple-50 p-3">
              <Shield className="h-6 w-6 text-purple-600" />
            </div>
            <h3 className="text-sm font-semibold text-slate-900 mb-1">No Lock-In</h3>
            <p className="text-xs text-slate-600">File anywhere after seeing results</p>
          </div>

          {/* Real Users */}
          <div className="flex flex-col items-center text-center">
            <div className="mb-3 rounded-full bg-orange-50 p-3">
              <Users className="h-6 w-6 text-orange-600" />
            </div>
            <h3 className="text-sm font-semibold text-slate-900 mb-1">Built for W-2s</h3>
            <p className="text-xs text-slate-600">Perfect for employees and job changers</p>
          </div>
        </div>

        {/* Disclaimer micro-copy */}
        <div className="mt-12 text-center">
          <p className="text-xs text-slate-500 max-w-3xl mx-auto">
            <strong className="font-medium text-slate-600">Important:</strong> This is a tax simulation tool for educational purposes. 
            It does not file your taxes. Always consult a tax professional for personalized advice.
          </p>
        </div>
      </div>
    </section>
  );
}

