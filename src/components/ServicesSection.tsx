import React from 'react';
import { Globe, Palette, Video, CheckCircle, ArrowUpRight, Clock, Tag, MessageCircle } from 'lucide-react';
import { SERVICES } from '../data/portfolioData';
import { UserProfile } from '../types';

interface ServicesSectionProps {
  profile: UserProfile;
  currency: 'GHS' | 'USD';
  onSelectService: (serviceTitle: string) => void;
  onNavigateToCalculator: () => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  profile,
  currency,
  onSelectService,
  onNavigateToCalculator,
}) => {
  return (
    <section id="services" className="py-16 md:py-24 bg-white border-b border-stone-200/70">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center mb-16">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-800 mb-3">
            <span>Specialized In-Demand Offerings</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-stone-900">
            3 High-Impact Services for Local Businesses
          </h2>
          <p className="mt-4 text-base sm:text-lg text-stone-600">
            Instead of offering 20 confusing services, I focus strictly on the <span className="font-semibold text-stone-900">3 foundational digital assets</span> that directly generate paying customers, foot traffic, and online credibility for local shops and enterprises in Ghana and beyond.
          </p>
        </div>

        {/* 3 Services Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {SERVICES.map((service, index) => {
            const isWeb = service.id === 'web-development';
            const isDesign = service.id === 'graphic-design';
            const isVideo = service.id === 'video-editing';

            const startingPrice = currency === 'GHS' 
              ? `GH₵ ${service.startingPriceGHS.toLocaleString()}` 
              : `$${service.startingPriceUSD}`;

            return (
              <div
                key={service.id}
                id={`service-${service.id}`}
                className={`relative flex flex-col rounded-2xl border transition-all duration-200 ${
                  isWeb
                    ? 'border-amber-300 bg-stone-50/50 shadow-md ring-1 ring-amber-400/20'
                    : 'border-stone-200 bg-white hover:border-stone-300 hover:shadow-md'
                } p-6 sm:p-7`}
              >
                {/* Popular Badge for Web */}
                {isWeb && (
                  <div className="absolute -top-3 left-6 rounded-full bg-amber-600 px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider text-white shadow-2xs">
                    #1 Client Favorite
                  </div>
                )}

                {/* Service Icon and Number */}
                <div className="flex items-center justify-between mb-4">
                  <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${
                    isWeb ? 'bg-amber-600 text-white' : isDesign ? 'bg-emerald-600 text-white' : 'bg-indigo-600 text-white'
                  }`}>
                    {isWeb && <Globe className="h-6 w-6" />}
                    {isDesign && <Palette className="h-6 w-6" />}
                    {isVideo && <Video className="h-6 w-6" />}
                  </div>
                  <span className="text-xs font-mono font-bold text-stone-400">0{index + 1}</span>
                </div>

                {/* Title and Tagline */}
                <h3 className="text-xl font-bold text-stone-900 mb-2">{service.title}</h3>
                <p className="text-xs font-semibold text-amber-800 mb-3">{service.tagline}</p>
                <p className="text-sm text-stone-600 mb-5 leading-relaxed">{service.description}</p>

                {/* Why It's In High Demand in Tamale & Ghana */}
                <div className="mb-5 rounded-xl border border-stone-200/80 bg-stone-100/60 p-3.5 text-xs text-stone-700">
                  <span className="font-bold text-stone-900 block mb-1">💡 Why Local Businesses Need This:</span>
                  <span>{service.whyInDemand}</span>
                </div>

                {/* Key Deliverables */}
                <div className="mb-6 grow">
                  <p className="text-xs font-bold uppercase tracking-wider text-stone-500 mb-3">Included Deliverables:</p>
                  <ul className="space-y-2">
                    {service.deliverables.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs text-stone-700">
                        <CheckCircle className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Turnaround & Starting Rate */}
                <div className="border-t border-stone-200/80 pt-4 mb-5 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-1.5 text-stone-600">
                    <Clock className="h-4 w-4 text-stone-400" />
                    <span>{service.turnaround}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-stone-500 block text-[10px]">Starting from</span>
                    <span className="font-extrabold text-stone-900 text-sm">{startingPrice}</span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="space-y-2">
                  <button
                    onClick={() => onSelectService(service.title)}
                    className="w-full flex items-center justify-center gap-1.5 rounded-xl bg-stone-900 py-2.5 px-4 text-xs font-semibold text-white hover:bg-stone-800 transition-colors"
                  >
                    <span>Request This Service</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </button>

                  <a
                    href={`https://wa.me/${profile.whatsapp}?text=${encodeURIComponent(`Hi ${profile.name}, I am interested in your ${service.title} service for my business.`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-center gap-1.5 rounded-xl border border-stone-200 py-2 px-4 text-xs font-semibold text-stone-700 hover:bg-stone-50 hover:text-stone-900 transition-colors"
                  >
                    <MessageCircle className="h-3.5 w-3.5 text-emerald-600" />
                    <span>Chat on WhatsApp</span>
                  </a>
                </div>

              </div>
            );
          })}
        </div>

        {/* Bottom Banner to Calculate custom bundle */}
        <div className="mt-12 rounded-2xl bg-amber-50 border border-amber-200/80 p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h4 className="text-lg font-bold text-amber-950">Need a custom combination of Website + Flyers + Video?</h4>
            <p className="text-sm text-amber-900/80 mt-1 max-w-xl">
              Use the interactive calculator to pick and mix your exact project scope and receive an instant price estimate in Ghanaian Cedis or USD.
            </p>
          </div>
          <button
            onClick={onNavigateToCalculator}
            className="shrink-0 inline-flex items-center gap-2 rounded-xl bg-amber-700 px-5 py-3 text-xs sm:text-sm font-semibold text-white shadow-sm hover:bg-amber-800 transition-colors"
          >
            <span>Launch Price Calculator</span>
            <Tag className="h-4 w-4" />
          </button>
        </div>

      </div>
    </section>
  );
};
