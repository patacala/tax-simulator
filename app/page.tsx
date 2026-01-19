import Link from "next/link";
import Pricing from "@/components/Pricing";
import SignIn from "@/components/sign-in";
import UserMenu from "@/components/user/UserMenu";

import config from "@/config";
import { auth } from "@/lib/auth";

export default async function Home() {
  const session = await auth();
  const user = session?.user;
  return (
    <div className="flex flex-col">
      {/* Navigation Menu */}
      <nav className="bg-[var(--background)] shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            {/* Left side - Logo and navigation links */}
            <div className="flex items-center space-x-8">
              <Link href="/" className="text-2xl font-bold text-gray-800">
                {config.metadata.title}
              </Link>
              <div className="flex space-x-6">
                <Link href="/" className="text-lg text-gray-600 hover:text-gray-900 link-hover">
                  Home
                </Link>
                <Link href="/tax-simulator" className="text-lg text-gray-600 hover:text-gray-900 link-hover">
                  Tax Simulator
                </Link>
                <Link href="#pricing" className="text-lg text-gray-600 hover:text-gray-900 link-hover">
                  Pricing
                </Link>
                {user && (
                  <Link href="/app/" className="text-lg text-gray-600 hover:text-gray-900 link-hover">
                    App
                  </Link>
                )}
              </div>
            </div>

            {/* Right side - Auth buttons */}
            <div className="flex items-center gap-2">
              {user ? (
                <UserMenu />
              ) : (
                <div className="flex items-center">
                  <SignIn />
                </div>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="flex-1 flex flex-col items-center justify-center p-8">
        <div className="max-w-4xl w-full space-y-8">
          <div className="text-center">
            <h1 className="text-5xl font-bold mb-4">{config.metadata.title}</h1>
            <p className="text-xl text-gray-600 mb-8">{config.metadata.description}</p>
          </div>

          {/* Tax Simulator Feature Card */}
          <div className="bg-gradient-to-br from-green-50 to-white border-2 border-green-500 rounded-2xl p-8 shadow-xl">
            <div className="text-center mb-6">
              <h2 className="text-3xl font-bold mb-3" style={{ color: 'var(--primary-dark)' }}>
                W-2 Tax Pre-Filing Simulator
              </h2>
              <p className="text-lg text-gray-700">
                Get an estimated preview of your 2024 federal tax return before filing
              </p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-4 mb-8">
              <div className="bg-white p-4 rounded-lg shadow-sm">
                <div className="text-2xl mb-2">📊</div>
                <h3 className="font-semibold mb-1">Step-by-Step</h3>
                <p className="text-sm text-gray-600">Simple guided process</p>
              </div>
              <div className="bg-white p-4 rounded-lg shadow-sm">
                <div className="text-2xl mb-2">💰</div>
                <h3 className="font-semibold mb-1">Estimate Tax</h3>
                <p className="text-sm text-gray-600">See potential refund or owe</p>
              </div>
              <div className="bg-white p-4 rounded-lg shadow-sm">
                <div className="text-2xl mb-2">📄</div>
                <h3 className="font-semibold mb-1">Form 1040 Preview</h3>
                <p className="text-sm text-gray-600">Simulated form output</p>
              </div>
            </div>

            <div className="text-center">
              <Link
                href="/tax-simulator"
                className="inline-flex items-center gap-2 text-white font-bold text-lg py-4 px-8 rounded-lg shadow-lg hover:opacity-90 transition"
                style={{ backgroundColor: 'var(--primary)' }}
              >
                Start Tax Simulator
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
              <p className="text-xs text-gray-500 mt-3">
                ⚠️ Educational simulation only • Not for actual filing
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-4 items-center">
            {!user ? (
              <>
              </>
            ) : (
              <Link
                href="/app/"
                className="inline-flex items-center gap-2 bg-white border border-gray-300 text-gray-800 hover:bg-[var(--background)] hover:border-gray-400 font-semibold py-2.5 px-6 rounded-full "
              >
                Go to App
              </Link>
            )}
          </div>
        </div>
      </div>

      <Pricing />
    </div>
  );
}
