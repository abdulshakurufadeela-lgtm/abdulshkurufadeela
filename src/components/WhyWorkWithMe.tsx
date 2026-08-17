import React from 'react';
import { Smartphone, Zap, MessageSquare, ShieldCheck, MapPin, Award, CheckCircle } from 'lucide-react';
import { UserProfile } from '../types';
import { TESTIMONIALS } from '../data/portfolioData';

interface WhyWorkWithMeProps {
  profile: UserProfile;
}

export const WhyWorkWithMe: React.FC<WhyWorkWithMeProps> = ({ profile }) => {
  const advantages = [
    {
      icon: Smartphone,
      title: '100% Mobile & WhatsApp First',
      description: 'Over 85% of shoppers in Ghana discover businesses on smartphones and order through WhatsApp. Every asset I create is engineered to convert mobile visitors instantly.'
    },
    {
      icon: Zap,
      title: 'Rapid 24–72 Hour Turnaround',
      description: 'Local businesses move fast. Get your flyers within 24 hours and your complete business website launched in under a week.'
    },
    {
      icon: MapPin,
      title: 'Local Context & On-Ground Support',
      description: 'Based directly in Tamale, Northern Region. I understand local customer behaviors, northern market dynamics, and how to position your business to stand out against competitors.'
    },
    {
      icon: ShieldCheck,
      title: 'Transparent Pricing with Zero Hassle',
      description: 'Clear pricing in Ghanaian Cedis (GH₵) and USD ($), with revisions included and 30 days of post-delivery assistance.'
    }
  ];

  return (
    <section className="py-16 md:py-24 bg-white border-b border-stone-200/70">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center mb-16">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-800 mb-3">
            <span>The Local Advantage</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-stone-900">
            Why Local Businesses Trust My Work
          </h2>
          <p className="mt-3 text-base text-stone-600">
            Combining international digital standards with practical local execution in Tamale and across Ghana.
          </p>
        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {advantages.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="rounded-2xl border border-stone-200/90 bg-stone-50/50 p-6 flex flex-col items-start hover:border-amber-300 hover:bg-stone-50 transition-all"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-600 text-white mb-4 shadow-xs">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-bold text-base text-stone-900 mb-2">{item.title}</h3>
                <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">{item.description}</p>
              </div>
            );
          })}
        </div>

        {/* Testimonials */}
        <div>
          <div className="text-center mb-10">
            <h3 className="text-xl font-bold text-stone-900">What Local Business Owners Say</h3>
            <p className="text-xs text-stone-500 mt-1">Real feedback from clients in Tamale and Ghana</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-stone-200 bg-white p-6 shadow-xs flex flex-col justify-between"
              >
                <p className="text-xs sm:text-sm text-stone-700 italic leading-relaxed mb-6">
                  "{t.text}"
                </p>
                <div className="flex items-center gap-3 pt-4 border-t border-stone-100">
                  <img
                    src={t.avatar}
                    alt={t.name}
                    referrerPolicy="no-referrer"
                    className="h-10 w-10 rounded-full object-cover border border-stone-200"
                  />
                  <div>
                    <h4 className="font-bold text-xs text-stone-900">{t.name}</h4>
                    <p className="text-[11px] text-amber-800 font-medium">{t.role}</p>
                    <p className="text-[10px] text-stone-500">{t.company}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
