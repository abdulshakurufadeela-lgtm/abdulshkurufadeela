import React from 'react';
import { ArrowRight, MessageCircle, Mail, CheckCircle2, Star, ShieldCheck, MapPin, Zap, Eye, Download } from 'lucide-react';
import { UserProfile } from '../types';

interface HeroProps {
  profile: UserProfile;
  onNavigate: (sectionId: string) => void;
  onOpenPromptKit: () => void;
}

export const Hero: React.FC<HeroProps> = ({ profile, onNavigate, onOpenPromptKit }) => {
  return (
    <section id="hero" className="relative overflow-hidden pt-8 pb-16 md:pt-14 md:pb-24 border-b border-stone-200/60 bg-linear-to-b from-stone-100/70 via-stone-50 to-white">
      
      {/* Decorative subtle background grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#e7e5e4_1px,transparent_1px),linear-gradient(to_bottom,#e7e5e4_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-40 pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Core Value Proposition */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            
            {/* Location & Availability Badge */}
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-300/80 bg-amber-50/90 px-3.5 py-1.5 text-xs font-semibold text-amber-900 shadow-2xs mb-6">
              <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-ping" />
              <MapPin className="h-3.5 w-3.5 text-amber-700" />
              <span>Based in Tamale, Ghana 🇬🇭 • Open for Local & Remote Projects</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-stone-900 leading-[1.15] mb-5">
              Helping Local Businesses Grow with{' '}
              <span className="bg-linear-to-r from-amber-600 via-amber-700 to-amber-800 bg-clip-text text-transparent">
                High-Converting Websites
              </span>
              , Promotional Flyers & Video Content.
            </h1>

            {/* Sub-headline / Pitch */}
            <p className="text-base sm:text-lg text-stone-600 leading-relaxed mb-8 max-w-2xl">
              Hello! I am <span className="font-semibold text-stone-900">{profile.name}</span>. I bridge the digital gap for enterprises, shops, clinics, and creators in Ghana and worldwide by providing the <span className="font-semibold text-amber-800">3 most in-demand digital services</span> that turn everyday social viewers into paying customers.
            </p>

            {/* Key Value Checklist */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8 w-full">
              <div className="flex items-center gap-2 text-sm text-stone-700 font-medium">
                <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                <span>1-Click WhatsApp Ordering & Chat</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-stone-700 font-medium">
                <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                <span>High-Impact Flyers in 24–48 Hours</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-stone-700 font-medium">
                <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                <span>Viral Reels & Video Subtitling</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-stone-700 font-medium">
                <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                <span>100% Mobile & Google Maps Ready</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
              <button
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-amber-600 px-6 py-3.5 text-sm font-semibold text-white shadow-md shadow-amber-600/20 hover:bg-amber-700 hover:shadow-lg transition-all"
              >
                <span>Send Direct Inquiry</span>
                <Mail className="h-4 w-4" />
              </button>

              <button
                onClick={() => onNavigate('portfolio')}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-stone-300 bg-white px-5 py-3.5 text-sm font-semibold text-stone-700 hover:bg-stone-50 hover:text-stone-900 transition-colors shadow-2xs"
              >
                <span>Explore Showcase</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <a
                href={`https://wa.me/${profile.whatsapp}?text=${encodeURIComponent("Hello " + profile.name + ", I would like to get a quote for a digital project for my business.")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3.5 text-sm font-semibold text-white hover:bg-emerald-700 transition-colors shadow-2xs"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp Me</span>
              </a>
            </div>

            {/* Prompt Kit Trigger Note */}
            <div className="mt-8 pt-6 border-t border-stone-200/80 w-full flex items-center justify-between text-xs text-stone-500">
              <span className="flex items-center gap-1.5">
                <Zap className="h-3.5 w-3.5 text-amber-600" />
                Need to reuse or customize this AI prompt?
              </span>
              <button
                onClick={onOpenPromptKit}
                className="text-amber-700 font-semibold hover:underline"
              >
                View AI Studio Prompt Kit →
              </button>
            </div>

          </div>

          {/* Right Column: Visual Showcase Preview Card */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md rounded-2xl border border-stone-200/90 bg-white p-5 shadow-xl shadow-stone-200/50">
              
              {/* Top Creator Header */}
              <div className="flex items-center gap-3.5 pb-4 border-b border-stone-100">
                <div className="relative">
                  <div className="h-14 w-14 rounded-full bg-linear-to-tr from-amber-600 to-amber-400 p-0.5 shadow-sm">
                    <div className="h-full w-full rounded-full bg-stone-900 flex items-center justify-center text-amber-300 font-bold text-xl">
                      W
                    </div>
                  </div>
                  <span className="absolute bottom-0 right-0 h-4 w-4 rounded-full bg-emerald-500 border-2 border-white" />
                </div>
                <div>
                  <h2 className="font-bold text-stone-900 text-base">{profile.name}</h2>
                  <p className="text-xs text-amber-800 font-medium">{profile.title}</p>
                  <p className="text-xs text-stone-500 flex items-center gap-1 mt-0.5">
                    <MapPin className="h-3 w-3 text-stone-400" />
                    Tamale, Ghana
                  </p>
                </div>
              </div>

              {/* 3 Core Services Preview Pill Grid */}
              <div className="my-4 space-y-2.5">
                <div className="rounded-xl border border-stone-100 bg-stone-50/80 p-3 flex items-center justify-between hover:border-amber-200 transition-colors">
                  <div className="flex items-center gap-2.5">
                    <div className="h-8 w-8 rounded-lg bg-amber-100 text-amber-700 flex items-center justify-center font-bold text-xs">
                      01
                    </div>
                    <div>
                      <p className="text-xs font-bold text-stone-900">Modern Business Websites</p>
                      <p className="text-[11px] text-stone-500">Mobile-friendly • Fast • WhatsApp ordering</p>
                    </div>
                  </div>
                  <span className="text-[11px] font-semibold text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                    High Demand
                  </span>
                </div>

                <div className="rounded-xl border border-stone-100 bg-stone-50/80 p-3 flex items-center justify-between hover:border-amber-200 transition-colors">
                  <div className="flex items-center gap-2.5">
                    <div className="h-8 w-8 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-xs">
                      02
                    </div>
                    <div>
                      <p className="text-xs font-bold text-stone-900">Flyers & Social Media Graphics</p>
                      <p className="text-[11px] text-stone-500">Weekly promos • Event posters • Brand kits</p>
                    </div>
                  </div>
                  <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                    24h Turnaround
                  </span>
                </div>

                <div className="rounded-xl border border-stone-100 bg-stone-50/80 p-3 flex items-center justify-between hover:border-amber-200 transition-colors">
                  <div className="flex items-center gap-2.5">
                    <div className="h-8 w-8 rounded-lg bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold text-xs">
                      03
                    </div>
                    <div>
                      <p className="text-xs font-bold text-stone-900">Commercial Video & Reels</p>
                      <p className="text-[11px] text-stone-500">Dynamic 9:16 cuts • Subtitles • Sound effects</p>
                    </div>
                  </div>
                  <span className="text-[11px] font-semibold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded border border-indigo-200">
                    Viral Reach
                  </span>
                </div>
              </div>

              {/* Sample Portfolio Teaser Box */}
              <div className="rounded-xl bg-stone-900 p-4 text-white">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[11px] font-medium tracking-wide uppercase text-amber-400">Featured Showcase</span>
                  <span className="text-[10px] bg-stone-800 text-stone-300 px-2 py-0.5 rounded">Tamale, GH</span>
                </div>
                <h3 className="font-bold text-sm text-stone-100">Savanna AgroHub Web Platform</h3>
                <p className="text-xs text-stone-400 mt-1 line-clamp-2">
                  Enabled northern farmers and agricultural traders to connect with buyers nationwide via WhatsApp order checkout.
                </p>
                <div className="mt-3 flex items-center justify-between pt-2 border-t border-stone-800 text-xs">
                  <span className="text-emerald-400 font-semibold">+140% Weekly Leads</span>
                  <button
                    onClick={() => onNavigate('portfolio')}
                    className="text-amber-300 font-semibold hover:underline flex items-center gap-1"
                  >
                    View Project <Eye className="h-3 w-3" />
                  </button>
                </div>
              </div>

              {/* Bottom Quick Stats */}
              <div className="mt-4 grid grid-cols-3 gap-2 text-center pt-3 border-t border-stone-100">
                <div>
                  <div className="text-base font-extrabold text-stone-900">35+</div>
                  <div className="text-[10px] font-medium text-stone-500 uppercase">Projects Done</div>
                </div>
                <div>
                  <div className="text-base font-extrabold text-stone-900">100%</div>
                  <div className="text-[10px] font-medium text-stone-500 uppercase">Mobile-First</div>
                </div>
                <div>
                  <div className="text-base font-extrabold text-emerald-600">5.0 ★</div>
                  <div className="text-[10px] font-medium text-stone-500 uppercase">Client Rating</div>
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
