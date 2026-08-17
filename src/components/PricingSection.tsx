import React from 'react';
import { Check, Zap, Sparkles, ArrowRight, MessageCircle } from 'lucide-react';
import { PRICING_PLANS } from '../data/portfolioData';
import { PricingPlan, UserProfile } from '../types';

interface PricingSectionProps {
  profile: UserProfile;
  currency: 'GHS' | 'USD';
  onSelectPlan: (planName: string) => void;
}

export const PricingSection: React.FC<PricingSectionProps> = ({
  profile,
  currency,
  onSelectPlan,
}) => {
  return (
    <section id="pricing" className="py-16 md:py-24 bg-stone-50/70 border-b border-stone-200/70">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center mb-16">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-800 mb-3">
            <span>Transparent Pricing</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-stone-900">
            Fixed-Price Service Packages
          </h2>
          <p className="mt-3 text-base text-stone-600">
            Clear, honest rates tailored for businesses in Tamale, Ghana and worldwide. No surprise bills.
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {PRICING_PLANS.map((plan) => {
            const price = currency === 'GHS'
              ? `GH₵ ${plan.priceGHS.toLocaleString()}`
              : `$${plan.priceUSD}`;

            return (
              <div
                key={plan.id}
                id={`plan-${plan.id}`}
                className={`relative flex flex-col rounded-2xl border transition-all duration-200 p-6 sm:p-8 ${
                  plan.popular
                    ? 'border-amber-600 bg-white shadow-xl ring-2 ring-amber-600/20'
                    : 'border-stone-200 bg-white hover:border-stone-300 shadow-xs'
                }`}
              >
                {/* Popular Pill */}
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-amber-600 px-4 py-0.5 text-xs font-bold uppercase tracking-wider text-white shadow-sm flex items-center gap-1">
                    <Sparkles className="h-3 w-3" />
                    <span>Most Popular Choice</span>
                  </div>
                )}

                {/* Plan Header */}
                <div className="mb-6">
                  <h3 className="text-xl font-bold text-stone-900">{plan.name}</h3>
                  <p className="text-xs text-stone-500 mt-1 min-h-[32px]">{plan.tagline}</p>
                </div>

                {/* Price Display */}
                <div className="mb-6 pb-6 border-b border-stone-100">
                  <div className="flex items-baseline gap-1">
                    <span className="text-3xl sm:text-4xl font-extrabold text-stone-900 tracking-tight">
                      {price}
                    </span>
                    <span className="text-xs text-stone-500 font-medium">/ flat fee</span>
                  </div>
                  <span className="inline-block mt-2 text-xs font-semibold text-amber-800 bg-amber-50 border border-amber-200/60 px-2.5 py-0.5 rounded-md">
                    ⏱ {plan.timeline}
                  </span>
                </div>

                {/* Best For */}
                <div className="mb-6 rounded-xl bg-stone-50 p-3 text-xs text-stone-700">
                  <span className="font-bold text-stone-900 block mb-0.5">Best For:</span>
                  <span>{plan.bestFor}</span>
                </div>

                {/* Features List */}
                <div className="mb-8 grow space-y-3">
                  <p className="text-xs font-bold uppercase tracking-wider text-stone-500">What is included:</p>
                  <ul className="space-y-2.5">
                    {plan.features.map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-xs text-stone-700">
                        <Check className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Action CTA */}
                <div className="space-y-2">
                  <button
                    onClick={() => onSelectPlan(plan.name)}
                    className={`w-full flex items-center justify-center gap-2 rounded-xl py-3 px-4 text-xs font-bold transition-colors ${
                      plan.popular
                        ? 'bg-amber-600 text-white hover:bg-amber-700 shadow-md shadow-amber-600/20'
                        : 'bg-stone-900 text-white hover:bg-stone-800'
                    }`}
                  >
                    <span>Choose {plan.name}</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>

                  <a
                    href={`https://wa.me/${profile.whatsapp}?text=${encodeURIComponent(`Hi ${profile.name}, I want to book the "${plan.name}" package (${price}) for my business.`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-center gap-1.5 rounded-xl border border-stone-200 py-2 px-4 text-xs font-semibold text-stone-700 hover:bg-stone-50 hover:text-stone-900 transition-colors"
                  >
                    <MessageCircle className="h-3.5 w-3.5 text-emerald-600" />
                    <span>Quick Order on WhatsApp</span>
                  </a>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
