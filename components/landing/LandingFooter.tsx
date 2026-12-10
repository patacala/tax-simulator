'use client';

import Link from 'next/link';
import { Shield, Lock, Mail } from 'lucide-react';

export default function LandingFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8 lg:py-16">
        {/* Main footer content */}
        <div className="grid gap-12 lg:grid-cols-4 mb-12">
          {/* Brand column */}
          <div className="lg:col-span-2">
            <h3 className="text-xl font-bold text-white mb-4">W-2 Tax Simulator</h3>
            <p className="text-slate-400 leading-relaxed mb-6 max-w-md">
              See exactly what your tax return will look like before you file. 
              Built for W-2 employees who want clarity and confidence.
            </p>
            
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 text-sm text-slate-400">
                <Shield className="h-4 w-4 text-emerald-400" />
                <span>Secure</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-400">
                <Lock className="h-4 w-4 text-emerald-400" />
                <span>Private</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-400">
                <Mail className="h-4 w-4 text-emerald-400" />
                <span>Support</span>
              </div>
            </div>
          </div>

          {/* Product links */}
          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Product
            </h4>
            <ul className="space-y-3">
              <li>
                <Link href="/tax-simulator" className="text-slate-400 hover:text-white transition-colors">
                  Start Simulation
                </Link>
              </li>
              <li>
                <Link href="/landing#how-it-works" className="text-slate-400 hover:text-white transition-colors">
                  How It Works
                </Link>
              </li>
              <li>
                <Link href="/landing#pricing" className="text-slate-400 hover:text-white transition-colors">
                  Pricing
                </Link>
              </li>
              <li>
                <Link href="/landing#faq" className="text-slate-400 hover:text-white transition-colors">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          {/* Company links */}
          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Company
            </h4>
            <ul className="space-y-3">
              <li>
                <Link href="/about" className="text-slate-400 hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="text-slate-400 hover:text-white transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-slate-400 hover:text-white transition-colors">
                  Terms of Service
                </Link>
              </li>
              <li>
                <a href="mailto:support@w2taxsim.com" className="text-slate-400 hover:text-white transition-colors">
                  Contact Support
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Disclaimer section */}
        <div className="border-t border-slate-800 pt-8 mb-8">
          <div className="bg-slate-800/50 rounded-lg p-6 border border-slate-700">
            <h4 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
              <Shield className="h-4 w-4 text-yellow-400" />
              Important Disclaimer
            </h4>
            <p className="text-sm text-slate-400 leading-relaxed">
              <strong className="text-slate-300">This is a tax simulation tool, not tax filing software.</strong> 
              {' '}Our calculator provides educational estimates based on your input and current federal tax rules. 
              It does not file your taxes with the IRS. Results should not be considered professional tax advice. 
              Tax laws are complex and individual circumstances vary. Always consult a qualified tax professional 
              or CPA for personalized guidance. We make no guarantees about the accuracy of simulations or their 
              suitability for your specific situation. By using this tool, you acknowledge it is for educational purposes only.
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-slate-800 pt-8">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-sm text-slate-500">
              © {currentYear} W-2 Tax Simulator. Licensed under the MIT License.
            </p>
            
            <div className="flex gap-6 text-sm text-slate-500">
              <Link href="/privacy" className="hover:text-slate-300 transition-colors">
                Privacy
              </Link>
              <Link href="/terms" className="hover:text-slate-300 transition-colors">
                Terms
              </Link>
              <Link href="/security" className="hover:text-slate-300 transition-colors">
                Security
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

