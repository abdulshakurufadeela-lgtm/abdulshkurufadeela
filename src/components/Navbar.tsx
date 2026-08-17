import React from 'react';
import { Sparkles, MessageCircle, Phone, FileText, Settings2, Globe } from 'lucide-react';
import { UserProfile } from '../types';

interface NavbarProps {
  profile: UserProfile;
  currency: 'GHS' | 'USD';
  onToggleCurrency: () => void;
  onOpenPromptKit: () => void;
  onOpenProfileSettings: () => void;
  onNavigate: (sectionId: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  profile,
  currency,
  onToggleCurrency,
  onOpenPromptKit,
  onOpenProfileSettings,
  onNavigate,
}) => {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-stone-200/80 bg-stone-50/90 backdrop-blur-md transition-all">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        
        {/* Brand / Logo */}
        <div className="flex items-center gap-3">
          <button 
            onClick={() => onNavigate('hero')} 
            className="group flex items-center gap-2.5 text-left focus:outline-none"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-600 text-white font-bold shadow-sm shadow-amber-600/20 group-hover:bg-amber-700 transition-colors">
              <span className="text-lg tracking-tight">W</span>
            </div>
            <div>
              <div className="flex items-center gap-1.5 font-bold tracking-tight text-stone-900 text-base">
                <span>{profile.name.split(' ')[0]}</span>
                <span className="text-amber-600 font-semibold">Studio</span>
              </div>
              <p className="text-xs text-stone-500 flex items-center gap-1 font-medium">
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                Available in Tamale, GH 🇬🇭
              </p>
            </div>
          </button>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-stone-600">
          <button 
            onClick={() => onNavigate('services')} 
            className="hover:text-stone-900 transition-colors"
          >
            3 Core Services
          </button>
          <button 
            onClick={() => onNavigate('portfolio')} 
            className="hover:text-stone-900 transition-colors"
          >
            Portfolio Work
          </button>
          <button 
            onClick={() => onNavigate('calculator')} 
            className="hover:text-stone-900 transition-colors"
          >
            Cost Estimator
          </button>
          <button 
            onClick={() => onNavigate('pricing')} 
            className="hover:text-stone-900 transition-colors"
          >
            Packages
          </button>
          <button 
            onClick={() => onNavigate('contact')} 
            className="hover:text-stone-900 transition-colors"
          >
            Contact
          </button>
        </nav>

        {/* Right Action Tools */}
        <div className="flex items-center gap-2 sm:gap-3">
          
          {/* Currency Toggle */}
          <button
            onClick={onToggleCurrency}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-stone-200 bg-white text-xs font-semibold text-stone-700 hover:bg-stone-100 transition-colors shadow-2xs"
            title="Switch currency between Ghanaian Cedis (GH₵) and US Dollars ($)"
          >
            <Globe className="h-3.5 w-3.5 text-stone-500" />
            <span>{currency === 'GHS' ? 'GH₵ (Cedis)' : '$ (USD)'}</span>
          </button>

          {/* AI Prompt & Pitch Kit */}
          <button
            onClick={onOpenPromptKit}
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-50 border border-amber-200/80 text-amber-800 text-xs font-semibold hover:bg-amber-100 transition-colors"
          >
            <Sparkles className="h-3.5 w-3.5 text-amber-600" />
            <span>AI Studio Prompt</span>
          </button>

          {/* Edit Profile */}
          <button
            onClick={onOpenProfileSettings}
            className="p-2 rounded-lg border border-stone-200 bg-white text-stone-600 hover:bg-stone-100 hover:text-stone-900 transition-colors"
            title="Edit creator profile, contact info & name"
          >
            <Settings2 className="h-4 w-4" />
          </button>

          {/* Quick WhatsApp CTA */}
          <a
            href={`https://wa.me/${profile.whatsapp}?text=${encodeURIComponent("Hi " + profile.name + ", I saw your portfolio and would like to discuss a digital project for my business.")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3.5 py-2 text-xs font-semibold text-white shadow-sm hover:bg-emerald-700 transition-colors"
          >
            <MessageCircle className="h-4 w-4" />
            <span className="hidden sm:inline">WhatsApp</span>
            <span className="sm:hidden">Chat</span>
          </a>
        </div>

      </div>
    </header>
  );
};
