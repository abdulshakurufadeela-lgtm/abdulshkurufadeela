import React, { useState, useEffect } from 'react';
import { Mail, MessageCircle, Globe, MapPin, Sparkles, ArrowUp, Heart } from 'lucide-react';
import { UserProfile } from '../types';

interface FooterProps {
  profile: UserProfile;
  onNavigate: (sectionId: string) => void;
  onOpenPromptKit: () => void;
}

export const Footer: React.FC<FooterProps> = ({ profile, onNavigate, onOpenPromptKit }) => {
  const [ghanaTime, setGhanaTime] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const options: Intl.DateTimeFormatOptions = {
        timeZone: 'Africa/Accra',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
      };
      setGhanaTime(new Intl.DateTimeFormat('en-GB', options).format(new Date()));
    };

    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-stone-950 text-stone-400 border-t border-stone-800 text-xs">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-12 border-b border-stone-800">
          
          {/* Col 1: Brand & Location (5 cols) */}
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-center gap-2 text-white font-bold text-base">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-600 text-white text-sm">
                W
              </div>
              <span>{profile.name}</span>
            </div>
            
            <p className="text-stone-400 max-w-sm text-xs leading-relaxed">
              Helping local enterprises and modern brands in Tamale, Ghana and worldwide turn everyday social attention into sales through high-converting websites, promotional flyers, and commercial videos.
            </p>

            <div className="pt-2 flex flex-col gap-1.5 text-stone-400">
              <span className="flex items-center gap-2 text-stone-300">
                <MapPin className="h-3.5 w-3.5 text-amber-500" />
                {profile.location}
              </span>
              <span className="flex items-center gap-2 text-stone-400 text-[11px]">
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse inline-block" />
                Tamale Local Time (GMT): <span className="font-mono text-stone-200 font-bold">{ghanaTime || 'Loading...'}</span>
              </span>
            </div>
          </div>

          {/* Col 2: Navigation Links (3 cols) */}
          <div className="md:col-span-3 space-y-2">
            <h4 className="font-bold text-white uppercase tracking-wider text-[11px] mb-3">Quick Navigation</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => onNavigate('services')} className="hover:text-amber-400 transition-colors">
                  3 Core Services
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('portfolio')} className="hover:text-amber-400 transition-colors">
                  Portfolio Showcase
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('calculator')} className="hover:text-amber-400 transition-colors">
                  Custom Cost Estimator
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('pricing')} className="hover:text-amber-400 transition-colors">
                  Pricing Packages
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('contact')} className="hover:text-amber-400 transition-colors">
                  Send Direct Inquiry
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Direct Connect & Links (4 cols) */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="font-bold text-white uppercase tracking-wider text-[11px] mb-3">Direct Connect</h4>
            <div className="space-y-2 text-xs">
              <a
                href={`mailto:${profile.email}`}
                className="flex items-center gap-2 text-stone-300 hover:text-amber-400 transition-colors"
              >
                <Mail className="h-3.5 w-3.5 text-amber-500" />
                <span className="truncate">{profile.email}</span>
              </a>

              <a
                href={`https://wa.me/${profile.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-stone-300 hover:text-emerald-400 transition-colors"
              >
                <MessageCircle className="h-3.5 w-3.5 text-emerald-500" />
                <span>WhatsApp: {profile.phone}</span>
              </a>

              <a
                href={profile.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-stone-300 hover:text-amber-400 transition-colors"
              >
                <Globe className="h-3.5 w-3.5 text-indigo-400" />
                <span className="truncate">{profile.websiteUrl}</span>
              </a>
            </div>

            <button
              onClick={onOpenPromptKit}
              className="mt-3 w-full inline-flex items-center justify-center gap-1.5 rounded-xl border border-stone-800 bg-stone-900 px-3 py-2 text-xs font-semibold text-amber-400 hover:bg-stone-800 transition-colors"
            >
              <Sparkles className="h-3.5 w-3.5 text-amber-400" />
              <span>Copy AI Studio Prompt & Pitch Kit</span>
            </button>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px]">
          <p>© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <span>Crafted for Local Businesses in Tamale, Ghana 🇬🇭</span>
            <button
              onClick={scrollToTop}
              className="p-1.5 rounded-lg bg-stone-900 border border-stone-800 text-stone-400 hover:text-white transition-colors"
              title="Back to top"
            >
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
