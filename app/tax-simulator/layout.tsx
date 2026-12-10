import { redirect } from 'next/navigation';
import { auth } from '@/lib/auth';
import { hasActiveSubscription } from '@/lib/subscription';
import Link from 'next/link';
import { AlertCircle } from 'lucide-react';

export default async function TaxSimulatorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();
  const userId = session?.user?.id;

  if (!userId) {
    redirect('/api/auth/signin?callbackUrl=/tax-simulator');
  }

  // Verificar si tiene suscripción activa
  const hasAccess = await hasActiveSubscription(userId);

  // Si no tiene acceso, mostrar mensaje de upgrade
  if (!hasAccess) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white flex items-center justify-center p-6">
        <div className="max-w-2xl w-full bg-white rounded-2xl shadow-xl border-2 border-slate-200 p-8">
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-yellow-100 mb-6">
              <AlertCircle className="h-8 w-8 text-yellow-600" />
            </div>
            
            <h1 className="text-3xl font-bold text-slate-900 mb-4">
              Upgrade Required
            </h1>
            
            <p className="text-lg text-slate-600 mb-8">
              To access the W-2 Tax Simulator, you need an active subscription. 
              Upgrade now to get complete tax insights and simulations.
            </p>

            <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-6 mb-8">
              <h3 className="font-semibold text-emerald-900 mb-3">What you'll get:</h3>
              <ul className="text-left space-y-2 text-emerald-800">
                <li className="flex items-start gap-2">
                  <span className="text-emerald-600 mt-1">✓</span>
                  <span>Multi W-2 support (you + spouse)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-600 mt-1">✓</span>
                  <span>Joint vs Separate filing comparison</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-600 mt-1">✓</span>
                  <span>Complete Form 1040 draft</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-600 mt-1">✓</span>
                  <span>Smart tax flags & insights</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-600 mt-1">✓</span>
                  <span>PDF export & save simulations</span>
                </li>
              </ul>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/#pricing"
                className="inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
              >
                View Pricing Plans
              </Link>
              
              <Link
                href="/"
                className="inline-flex items-center justify-center px-8 py-4 bg-white border-2 border-slate-300 hover:border-emerald-300 hover:bg-emerald-50 text-slate-700 font-semibold rounded-lg transition-all duration-300"
              >
                Back to Home
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Si tiene acceso, renderizar el simulador
  return <>{children}</>;
}

