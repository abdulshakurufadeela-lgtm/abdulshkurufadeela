import React, { useState } from 'react';
import { X, Copy, Check, Sparkles, MessageSquare, BookOpen, Send, DollarSign } from 'lucide-react';
import { AI_STUDIO_PROMPT_TEMPLATE, PITCH_SCRIPTS } from '../data/portfolioData';
import { UserProfile } from '../types';

interface PromptKitModalProps {
  profile: UserProfile;
  onClose: () => void;
}

export const PromptKitModal: React.FC<PromptKitModalProps> = ({ profile, onClose }) => {
  const [copiedPrompt, setCopiedPrompt] = useState(false);
  const [copiedScript, setCopiedScript] = useState(false);
  const [activeTab, setActiveTab] = useState<'prompt' | 'whatsapp' | 'strategy'>('prompt');

  const handleCopyPrompt = () => {
    navigator.clipboard.writeText(AI_STUDIO_PROMPT_TEMPLATE);
    setCopiedPrompt(true);
    setTimeout(() => setCopiedPrompt(false), 2500);
  };

  const handleCopyScript = () => {
    navigator.clipboard.writeText(PITCH_SCRIPTS.whatsapp);
    setCopiedScript(true);
    setTimeout(() => setCopiedScript(false), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 bg-stone-950/75 backdrop-blur-sm overflow-y-auto animate-in fade-in duration-200">
      
      <div 
        className="relative w-full max-w-3xl rounded-2xl bg-white shadow-2xl overflow-hidden border border-stone-200 max-h-[90vh] flex flex-col my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-stone-200 bg-stone-50 sticky top-0 z-10">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-600 text-white shadow-2xs">
              <Sparkles className="h-4 w-4" />
            </div>
            <div>
              <h2 className="font-bold text-stone-900 text-base">Google AI Studio Master Prompt & Monetization Kit</h2>
              <p className="text-xs text-stone-500">Copy the prompt & outreach strategies to start landing paying clients</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-stone-400 hover:text-stone-700 hover:bg-stone-200/60 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-stone-200 bg-stone-100/60 px-6 pt-2">
          <button
            onClick={() => setActiveTab('prompt')}
            className={`pb-2.5 px-3 text-xs font-bold border-b-2 transition-colors flex items-center gap-1.5 ${
              activeTab === 'prompt'
                ? 'border-amber-600 text-amber-900'
                : 'border-transparent text-stone-600 hover:text-stone-900'
            }`}
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>AI Studio Prompt</span>
          </button>
          
          <button
            onClick={() => setActiveTab('whatsapp')}
            className={`pb-2.5 px-3 text-xs font-bold border-b-2 transition-colors flex items-center gap-1.5 ${
              activeTab === 'whatsapp'
                ? 'border-amber-600 text-amber-900'
                : 'border-transparent text-stone-600 hover:text-stone-900'
            }`}
          >
            <MessageSquare className="h-3.5 w-3.5" />
            <span>WhatsApp Pitch Script</span>
          </button>

          <button
            onClick={() => setActiveTab('strategy')}
            className={`pb-2.5 px-3 text-xs font-bold border-b-2 transition-colors flex items-center gap-1.5 ${
              activeTab === 'strategy'
                ? 'border-amber-600 text-amber-900'
                : 'border-transparent text-stone-600 hover:text-stone-900'
            }`}
          >
            <DollarSign className="h-3.5 w-3.5" />
            <span>Local Monetization Guide</span>
          </button>
        </div>

        {/* Modal Body */}
        <div className="overflow-y-auto p-6 space-y-6">
          
          {/* TAB 1: AI STUDIO PROMPT */}
          {activeTab === 'prompt' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <p className="text-xs text-stone-600 font-medium">
                  Copy and paste this prompt directly into Google AI Studio to recreate or expand your portfolio app:
                </p>
                <button
                  onClick={handleCopyPrompt}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-600 text-white text-xs font-bold shadow-xs hover:bg-amber-700 transition-colors"
                >
                  {copiedPrompt ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      <span>Copied to Clipboard!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy AI Studio Prompt</span>
                    </>
                  )}
                </button>
              </div>

              <div className="relative rounded-xl border border-stone-200 bg-stone-900 p-4 text-xs font-mono text-stone-200 leading-relaxed max-h-96 overflow-y-auto select-all">
                {AI_STUDIO_PROMPT_TEMPLATE}
              </div>

              <div className="rounded-xl bg-amber-50 border border-amber-200/80 p-3.5 text-xs text-amber-900 space-y-1">
                <span className="font-bold block">✨ Why this prompt works so well:</span>
                <p>
                  It gives Google AI Studio concrete boundaries (single-page, 3 specific in-demand services, real client email dispatch, and rich media samples) without ambiguous buzzwords.
                </p>
              </div>
            </div>
          )}

          {/* TAB 2: WHATSAPP OUTREACH SCRIPT */}
          {activeTab === 'whatsapp' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <p className="text-xs text-stone-600 font-medium">
                  Use this cold outreach message when messaging shop owners and managers in Tamale/Ghana on WhatsApp:
                </p>
                <button
                  onClick={handleCopyScript}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-bold shadow-xs hover:bg-emerald-700 transition-colors"
                >
                  {copiedScript ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      <span>Copied Script!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy WhatsApp Pitch</span>
                    </>
                  )}
                </button>
              </div>

              <div className="relative rounded-xl border border-stone-200 bg-stone-50 p-4 text-xs text-stone-800 leading-relaxed whitespace-pre-line font-sans">
                {PITCH_SCRIPTS.whatsapp}
              </div>

              <div className="rounded-xl bg-stone-100 p-3.5 text-xs text-stone-700 space-y-1.5">
                <span className="font-bold text-stone-900 block">💡 Pro Tip for Tamale / Northern Ghana:</span>
                <p>
                  Always mention their exact business name and complement something specific you noticed (e.g. "I love your restaurant's grilled chicken but noticed you don't have an online menu for WhatsApp orders").
                </p>
              </div>
            </div>
          )}

          {/* TAB 3: LOCAL MONETIZATION STRATEGY */}
          {activeTab === 'strategy' && (
            <div className="space-y-4 text-xs text-stone-700 leading-relaxed">
              <h3 className="font-bold text-stone-900 text-sm">How to Make Your First GH₵ 5,000 - 10,000 in Tamale:</h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="p-3.5 rounded-xl bg-stone-50 border border-stone-200">
                  <span className="font-bold text-amber-800 text-xs block mb-1">Target #1: Food & Lounges</span>
                  <p className="text-[11px] text-stone-600">
                    Pitch weekly WhatsApp flyers for weekend grills + 1-page menu websites. Price: GH₵ 250/flyer or GH₵ 1,200 for web.
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-stone-50 border border-stone-200">
                  <span className="font-bold text-emerald-800 text-xs block mb-1">Target #2: Private Clinics & Schools</span>
                  <p className="text-[11px] text-stone-600">
                    Pitch a clean appointment booking portal & admission announcements. Price: GH₵ 1,800 - 3,500.
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-stone-50 border border-stone-200">
                  <span className="font-bold text-indigo-800 text-xs block mb-1">Target #3: Fashion & Cosmetics</span>
                  <p className="text-[11px] text-stone-600">
                    Pitch 30-second product showcase reels for TikTok + high-res packaging graphics. Price: GH₵ 450/reel.
                  </p>
                </div>
              </div>

              <div className="rounded-xl border border-stone-200 bg-stone-50 p-4 space-y-2">
                <h4 className="font-bold text-stone-900">In-Person Pitch Blueprint:</h4>
                <ol className="list-decimal pl-4 space-y-1.5 text-stone-600">
                  <li>Walk into the business during non-rush hours (e.g. 10:00 AM or 3:00 PM).</li>
                  <li>Open your phone and show your live portfolio (<span className="font-mono text-stone-800">https://waheedportfoliosite.vercel.app/</span>).</li>
                  <li>Show the 3 in-demand services and interactive cost calculator.</li>
                  <li>Offer to create their first promotional flyer for free or build a 24h preview mockup.</li>
                  <li>Close the deal by collecting a 50% deposit via Mobile Money (MTN MoMo/Telecel Cash).</li>
                </ol>
              </div>

            </div>
          )}

        </div>

        {/* Footer */}
        <div className="flex items-center justify-end px-6 py-3.5 border-t border-stone-200 bg-stone-50">
          <button
            onClick={onClose}
            className="rounded-xl bg-stone-900 px-4 py-2 text-xs font-bold text-white hover:bg-stone-800 transition-colors"
          >
            Done
          </button>
        </div>

      </div>
    </div>
  );
};
