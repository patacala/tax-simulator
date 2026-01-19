import { Metadata } from 'next';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export const metadata: Metadata = {
  title: 'W-2 Tax Simulator - See Your Tax Return Before You File',
  description: 'Avoid surprises before filing. Know your refund or balance in minutes. Built for W-2 employees and job changers. No filing. Just clarity.',
  keywords: 'tax simulator, W-2 tax calculator, tax refund estimator, federal tax calculator, pre-filing tax tool',
};

export default function LandingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Glassmorphism header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-slate-200/50 shadow-sm">
        <nav className="mx-auto max-w-7xl px-6 py-4 lg:px-8">
          <div className="flex items-center justify-between">
            <Link href="/landing" className="flex items-center gap-2 group">
              <span className="text-2xl font-bold bg-gradient-to-r from-emerald-600 to-cyan-600 bg-clip-text text-transparent group-hover:from-emerald-700 group-hover:to-cyan-700 transition-all">W-2 Tax Simulator</span>
            </Link>

            <div className="hidden md:flex items-center gap-8">
              <Link href="/landing#how-it-works" className="text-slate-600 hover:text-emerald-600 transition-all duration-300 font-medium hover:scale-105 transform">
                How It Works
              </Link>
              <Link href="/landing#pricing" className="text-slate-600 hover:text-emerald-600 transition-all duration-300 font-medium hover:scale-105 transform">
                Pricing
              </Link>
              <Link href="/landing#faq" className="text-slate-600 hover:text-emerald-600 transition-all duration-300 font-medium hover:scale-105 transform">
                FAQ
              </Link>
            </div>

            <div className="flex items-center gap-4">
              <Button variant="ghost" asChild className="hidden sm:inline-flex hover:bg-emerald-50 transition-colors">
                <Link href="/app">Sign In</Link>
              </Button>
              <Button asChild className="bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 shadow-lg hover:shadow-xl hover:scale-105 transform transition-all duration-300">
                <Link href="/tax-simulator">Start Free</Link>
              </Button>
            </div>
          </div>
        </nav>
      </header>

      {/* Main content */}
      <div className="flex-1">
        {children}
      </div>
    </div>
  );
}

