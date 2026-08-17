import React, { useState } from 'react';
import { Calculator, Check, Plus, Minus, ArrowRight, Sparkles, Tag, ShoppingCart } from 'lucide-react';
import { QUOTE_CALCULATOR_ITEMS } from '../data/portfolioData';
import { QuoteItem, UserProfile } from '../types';

interface QuoteCalculatorProps {
  profile: UserProfile;
  currency: 'GHS' | 'USD';
  onSelectBundle: (bundleSummary: string, totalGHS: number, totalUSD: number) => void;
}

export const QuoteCalculator: React.FC<QuoteCalculatorProps> = ({
  profile,
  currency,
  onSelectBundle,
}) => {
  const [selectedItemIds, setSelectedItemIds] = useState<string[]>([
    'web-onepage',
    'flyer-single',
    'video-reel'
  ]);

  const toggleItem = (id: string) => {
    setSelectedItemIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const selectedItems = QUOTE_CALCULATOR_ITEMS.filter((item) =>
    selectedItemIds.includes(item.id)
  );

  const totalGHS = selectedItems.reduce((sum, item) => sum + item.priceGHS, 0);
  const totalUSD = selectedItems.reduce((sum, item) => sum + item.priceUSD, 0);

  const handleApplyToContact = () => {
    const summary = selectedItems.map((i) => i.name).join(' + ');
    onSelectBundle(summary, totalGHS, totalUSD);
  };

  return (
    <section id="calculator" className="py-16 md:py-24 bg-white border-b border-stone-200/70">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center mb-14">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-800 mb-3">
            <Calculator className="h-3.5 w-3.5" />
            <span>Interactive Cost Estimator</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-stone-900">
            Build Your Custom Service Package
          </h2>
          <p className="mt-3 text-base text-stone-600">
            Select the exact services your business needs right now. Get an instant, transparent price estimate with no hidden costs.
          </p>
        </div>

        {/* Calculator Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Service Items Selection (8 cols) */}
          <div className="lg:col-span-8 space-y-3">
            <p className="text-xs font-bold uppercase tracking-wider text-stone-500 mb-2">
              Select Services & Deliverables:
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {QUOTE_CALCULATOR_ITEMS.map((item) => {
                const isSelected = selectedItemIds.includes(item.id);
                const priceDisplay = currency === 'GHS'
                  ? `GH₵ ${item.priceGHS.toLocaleString()}`
                  : `$${item.priceUSD}`;

                return (
                  <div
                    key={item.id}
                    onClick={() => toggleItem(item.id)}
                    className={`relative p-4 rounded-xl border cursor-pointer transition-all duration-200 select-none ${
                      isSelected
                        ? 'border-amber-600 bg-amber-50/40 shadow-xs ring-1 ring-amber-600/30'
                        : 'border-stone-200 bg-white hover:border-stone-300 hover:bg-stone-50/50'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2 mb-1.5">
                      <div className="flex items-center gap-2">
                        <div className={`flex h-5 w-5 items-center justify-center rounded-md border text-xs ${
                          isSelected
                            ? 'bg-amber-600 border-amber-600 text-white'
                            : 'border-stone-300 bg-white text-transparent'
                        }`}>
                          <Check className="h-3.5 w-3.5 stroke-[3]" />
                        </div>
                        <h4 className="font-bold text-sm text-stone-900 leading-tight">
                          {item.name}
                        </h4>
                      </div>

                      <span className="font-extrabold text-xs text-amber-900 shrink-0">
                        {priceDisplay}
                      </span>
                    </div>

                    <p className="text-xs text-stone-500 pl-7">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Realtime Estimate Summary Card (4 cols) */}
          <div className="lg:col-span-4 sticky top-24">
            <div className="rounded-2xl border border-stone-200 bg-stone-50 p-6 shadow-sm">
              <div className="flex items-center justify-between pb-4 border-b border-stone-200">
                <h3 className="font-bold text-base text-stone-900 flex items-center gap-2">
                  <ShoppingCart className="h-4 w-4 text-amber-600" />
                  <span>Estimated Investment</span>
                </h3>
                <span className="text-xs text-stone-500">
                  {selectedItems.length} {selectedItems.length === 1 ? 'item' : 'items'}
                </span>
              </div>

              {/* Items List */}
              <div className="py-4 space-y-2.5 max-h-56 overflow-y-auto">
                {selectedItems.length === 0 ? (
                  <p className="text-xs text-stone-400 italic py-4 text-center">
                    No items selected yet. Click on the options to build your bundle.
                  </p>
                ) : (
                  selectedItems.map((item) => (
                    <div key={item.id} className="flex items-center justify-between text-xs">
                      <span className="text-stone-700 font-medium truncate max-w-[65%]">
                        {item.name}
                      </span>
                      <span className="font-bold text-stone-900">
                        {currency === 'GHS' ? `GH₵ ${item.priceGHS}` : `$${item.priceUSD}`}
                      </span>
                    </div>
                  ))
                )}
              </div>

              {/* Total Calculation */}
              <div className="pt-4 border-t border-stone-200 space-y-2">
                <div className="flex items-baseline justify-between">
                  <span className="text-sm font-bold text-stone-700">Estimated Total:</span>
                  <div className="text-right">
                    <span className="text-2xl font-black text-amber-900 tracking-tight">
                      {currency === 'GHS' ? `GH₵ ${totalGHS.toLocaleString()}` : `$${totalUSD}`}
                    </span>
                    <span className="block text-[10px] text-stone-500">
                      {currency === 'GHS' ? `(approx. $${totalUSD} USD)` : `(approx. GH₵ ${totalGHS.toLocaleString()} GHS)`}
                    </span>
                  </div>
                </div>

                <div className="rounded-lg bg-emerald-50 border border-emerald-200 p-2 text-[11px] text-emerald-800 flex items-center gap-1.5 font-medium">
                  <Sparkles className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                  <span>Includes free revisions & 30 days post-launch support</span>
                </div>

                {/* Submit Action */}
                <button
                  disabled={selectedItems.length === 0}
                  onClick={handleApplyToContact}
                  className="w-full mt-3 flex items-center justify-center gap-2 rounded-xl bg-amber-600 py-3 px-4 text-xs font-bold text-white shadow-sm hover:bg-amber-700 disabled:opacity-50 disabled:pointer-events-none transition-all"
                >
                  <span>Inquire With This Package</span>
                  <ArrowRight className="h-4 w-4" />
                </button>

                <p className="text-[11px] text-stone-400 text-center mt-2">
                  This will pre-fill your contact inquiry with the exact services selected above.
                </p>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
