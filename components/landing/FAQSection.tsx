'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: 'Is this actually filing my taxes?',
      answer: 'No. This is a simulation tool that shows you what your tax return would look like. It does not submit anything to the IRS. After seeing your results, you can file with any service you choose—TurboTax, H&R Block, a CPA, or anywhere else.',
    },
    {
      question: 'How accurate is the simulation?',
      answer: 'Our calculations follow current IRS tax tables and standard deduction rules for federal returns. For W-2 income with standard deductions, the simulation is highly accurate. However, this tool is educational—not professional tax advice. Always consult a tax professional for complex situations or final filing decisions.',
    },
    {
      question: 'Is my data secure and private?',
      answer: 'Yes. We use bank-level encryption to protect your information. Your data is never shared, sold, or used for marketing. You can delete your information at any time. We only store what\'s necessary to provide your simulation.',
    },
    {
      question: 'Can I still file with TurboTax or another service?',
      answer: 'Absolutely. Our tool doesn\'t lock you in. Use our simulation to understand your tax situation, then file wherever you\'re most comfortable. Many users simulate here first, then confidently file elsewhere knowing what to expect.',
    },
    {
      question: 'Does this work if I changed jobs mid-year?',
      answer: 'Yes! This is one of the main reasons people use our tool. Multiple W-2s from job changes can create withholding issues. Our simulation handles multiple employers and helps you spot potential problems before filing.',
    },
    {
      question: 'What if I have self-employment income or investments?',
      answer: 'Currently, our tool is designed specifically for W-2 wage income with standard deductions. If you have self-employment income, significant investment income, or itemized deductions, this tool may not be suitable. We recommend consulting a tax professional.',
    },
    {
      question: 'What do I get with the paid version?',
      answer: 'The paid version includes: multi-W-2 support (you + spouse), joint vs separate filing comparison, complete Form 1040 draft, smart tax flags, PDF export, and the ability to save and edit your simulation. Perfect for complex scenarios or joint filers.',
    },
    {
      question: 'Is there a refund policy?',
      answer: 'Yes. If you\'re not satisfied with your simulation, contact us within 7 days for a full refund—no questions asked. We want you to feel confident in your purchase.',
    },
    {
      question: 'When should I use this tool?',
      answer: 'Use it anytime during or after the tax year—especially if you changed jobs, got married, or have multiple W-2s. It\'s perfect for planning before filing season starts or for getting clarity before spending hours in filing software.',
    },
    {
      question: 'Do you offer customer support?',
      answer: 'Yes. We provide email support for all users. Paid users get priority support with faster response times. We\'re here to help you understand your simulation results and answer questions about the tool.',
    },
  ];

  return (
    <section id="faq" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-4xl px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 mb-4">
            Frequently asked questions
          </h2>
          <p className="text-lg text-slate-600">
            Everything you need to know about tax simulation
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="border border-slate-200 rounded-xl overflow-hidden hover:border-emerald-200 transition-colors"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between p-6 text-left bg-white hover:bg-slate-50 transition-colors"
              >
                <span className="text-lg font-semibold text-slate-900 pr-8">
                  {faq.question}
                </span>
                <ChevronDown
                  className={`h-5 w-5 text-slate-400 flex-shrink-0 transition-transform ${
                    openIndex === index ? 'transform rotate-180' : ''
                  }`}
                />
              </button>
              
              {openIndex === index && (
                <div className="px-6 pb-6 bg-slate-50">
                  <p className="text-slate-700 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Still have questions CTA */}
        <div className="mt-12 text-center p-8 bg-gradient-to-br from-emerald-50 to-cyan-50 rounded-2xl border border-emerald-200">
          <h3 className="text-xl font-semibold text-slate-900 mb-3">
            Still have questions?
          </h3>
          <p className="text-slate-600 mb-4">
            We're here to help you understand how tax simulation works
          </p>
          <a
            href="mailto:support@w2taxsim.com"
            className="inline-flex items-center gap-2 text-emerald-600 font-medium hover:text-emerald-700 transition-colors"
          >
            Contact Support
            <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}

