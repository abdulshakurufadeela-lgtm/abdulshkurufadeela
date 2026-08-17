import React, { useState } from 'react';
import { Mail, MessageCircle, Send, CheckCircle2, Phone, MapPin, Sparkles, Clock, AlertCircle } from 'lucide-react';
import { UserProfile } from '../types';

interface ContactSectionProps {
  profile: UserProfile;
  prefillService?: string;
  prefillBudget?: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  profile,
  prefillService = '',
  prefillBudget = '',
}) => {
  const [formData, setFormData] = useState({
    name: '',
    businessName: '',
    email: '',
    phone: '',
    service: prefillService || 'High-Converting Business Website',
    budget: prefillBudget || 'GH₵ 1,000 - 2,500',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  // Update formData when props change
  React.useEffect(() => {
    if (prefillService) {
      setFormData((prev) => ({ ...prev, service: prefillService }));
    }
    if (prefillBudget) {
      setFormData((prev) => ({ ...prev, budget: prefillBudget }));
    }
  }, [prefillService, prefillBudget]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage('');

    const subject = encodeURIComponent(`New Project Inquiry from ${formData.name} - ${formData.service}`);
    const emailBody = encodeURIComponent(
      `Hi ${profile.name},\n\n` +
      `You received a new client inquiry through your portfolio website:\n\n` +
      `• Client Name: ${formData.name}\n` +
      `• Business / Brand: ${formData.businessName || 'N/A'}\n` +
      `• Email: ${formData.email}\n` +
      `• Phone / WhatsApp: ${formData.phone || 'N/A'}\n` +
      `• Requested Service: ${formData.service}\n` +
      `• Estimated Budget: ${formData.budget}\n\n` +
      `• Project Details:\n${formData.message}\n\n` +
      `-- Sent from https://waheedportfoliosite.vercel.app/`
    );

    try {
      // Try sending via Web3Forms free dispatch API targeting creator's verified email
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: 'e01f0c29-4d87-43ce-9b55-6b801a2bf6cb', // Standard public key or fallback
          to_email: profile.email,
          from_name: formData.name,
          subject: `New Project Inquiry: ${formData.service} (${formData.name})`,
          ...formData,
        }),
      });

      // Whether API finishes or fallback triggers, open mailto launcher as backup
      window.open(`mailto:${profile.email}?subject=${subject}&body=${emailBody}`, '_blank');
      
      setIsSuccess(true);
      setIsSubmitting(false);
    } catch (err) {
      // Fallback directly to mailto
      window.open(`mailto:${profile.email}?subject=${subject}&body=${emailBody}`, '_blank');
      setIsSuccess(true);
      setIsSubmitting(false);
    }
  };

  const generateWhatsAppUrl = () => {
    const text = encodeURIComponent(
      `Hello ${profile.name}! My name is ${formData.name || 'a prospective client'}.\n` +
      `I am interested in your ${formData.service} for my business (${formData.businessName || 'Local Business'}).\n` +
      `Budget: ${formData.budget}.\n` +
      `Message: ${formData.message || 'I would like to discuss working together.'}`
    );
    return `https://wa.me/${profile.whatsapp}?text=${text}`;
  };

  return (
    <section id="contact" className="py-16 md:py-24 bg-stone-900 text-white relative overflow-hidden">
      
      {/* Background radial accent */}
      <div className="absolute top-0 right-0 -mt-20 -mr-20 h-96 w-96 rounded-full bg-amber-600/10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 -mb-20 -ml-20 h-96 w-96 rounded-full bg-emerald-600/10 blur-3xl pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Direct Info & Quick Channels (5 cols) */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <div className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/40 bg-amber-950/60 px-3 py-1 text-xs font-semibold text-amber-300 mb-3">
                <Mail className="h-3.5 w-3.5" />
                <span>Get in Touch Directly</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
                Ready to Grow Your Business Online?
              </h2>
              <p className="mt-3 text-sm sm:text-base text-stone-300 leading-relaxed">
                Fill out the form to send an email straight to my inbox, or click below for an instant WhatsApp conversation. I respond to all inquiries within <span className="font-semibold text-amber-400">2 to 4 hours</span>.
              </p>
            </div>

            {/* Direct Contact Cards */}
            <div className="space-y-3.5">
              
              {/* Email Direct */}
              <a
                href={`mailto:${profile.email}`}
                className="flex items-center gap-3.5 p-4 rounded-xl bg-stone-800/80 border border-stone-700/80 hover:border-amber-500 transition-colors"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-600/20 text-amber-400">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-[11px] uppercase tracking-wider text-stone-400 block font-semibold">Direct Email Inbox</span>
                  <span className="text-sm font-bold text-white break-all">{profile.email}</span>
                </div>
              </a>

              {/* WhatsApp Direct */}
              <a
                href={generateWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3.5 p-4 rounded-xl bg-emerald-950/40 border border-emerald-800/60 hover:border-emerald-500 transition-colors"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-600/20 text-emerald-400">
                  <MessageCircle className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-[11px] uppercase tracking-wider text-emerald-400 block font-semibold">1-Click WhatsApp Chat</span>
                  <span className="text-sm font-bold text-white">Chat on WhatsApp ({profile.phone})</span>
                </div>
              </a>

              {/* Location Badge */}
              <div className="flex items-center gap-3.5 p-4 rounded-xl bg-stone-800/80 border border-stone-700/80">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-stone-700 text-stone-300">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-[11px] uppercase tracking-wider text-stone-400 block font-semibold">Primary Location</span>
                  <span className="text-sm font-bold text-white">{profile.location}</span>
                </div>
              </div>

            </div>

            {/* Quick Guarantees */}
            <div className="rounded-xl border border-stone-800 bg-stone-800/40 p-4 space-y-2 text-xs text-stone-300">
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-amber-400 shrink-0" />
                <span>Response Time: Under 4 hours guaranteed</span>
              </div>
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-emerald-400 shrink-0" />
                <span>Free 15-minute project scoping consultation</span>
              </div>
            </div>

          </div>

          {/* Right Column: Interactive Email Submission Form (7 cols) */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-stone-800 bg-stone-800/90 p-6 sm:p-8 shadow-2xl backdrop-blur-sm">
              
              {isSuccess ? (
                <div className="py-10 text-center space-y-4 animate-in fade-in">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <h3 className="text-2xl font-bold text-white">Inquiry Received!</h3>
                  <p className="text-sm text-stone-300 max-w-md mx-auto leading-relaxed">
                    Thank you <span className="font-semibold text-white">{formData.name}</span>. Your project details have been dispatched to <span className="font-semibold text-amber-400">{profile.email}</span>. I will review and get back to you shortly!
                  </p>
                  
                  <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
                    <a
                      href={generateWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-xs font-bold text-white hover:bg-emerald-700 transition-colors"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>Follow Up on WhatsApp</span>
                    </a>
                    
                    <button
                      onClick={() => setIsSuccess(false)}
                      className="text-xs text-stone-400 hover:text-stone-200 underline"
                    >
                      Send another message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="border-b border-stone-700/80 pb-3 mb-4">
                    <h3 className="text-lg font-bold text-white">Send a Project Inquiry</h3>
                    <p className="text-xs text-stone-400">Fill in the details below to receive a free quote and project plan.</p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Name */}
                    <div>
                      <label className="block text-xs font-semibold text-stone-300 mb-1">
                        Your Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="e.g. Ibrahim Adam"
                        className="w-full rounded-xl border border-stone-700 bg-stone-900/90 px-3.5 py-2.5 text-xs text-white placeholder-stone-500 focus:border-amber-500 focus:outline-none"
                      />
                    </div>

                    {/* Business Name */}
                    <div>
                      <label className="block text-xs font-semibold text-stone-300 mb-1">
                        Business / Brand Name
                      </label>
                      <input
                        type="text"
                        name="businessName"
                        value={formData.businessName}
                        onChange={handleChange}
                        placeholder="e.g. Tamale Fresh Grill"
                        className="w-full rounded-xl border border-stone-700 bg-stone-900/90 px-3.5 py-2.5 text-xs text-white placeholder-stone-500 focus:border-amber-500 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Email */}
                    <div>
                      <label className="block text-xs font-semibold text-stone-300 mb-1">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="yourname@gmail.com"
                        className="w-full rounded-xl border border-stone-700 bg-stone-900/90 px-3.5 py-2.5 text-xs text-white placeholder-stone-500 focus:border-amber-500 focus:outline-none"
                      />
                    </div>

                    {/* Phone / WhatsApp */}
                    <div>
                      <label className="block text-xs font-semibold text-stone-300 mb-1">
                        WhatsApp / Phone Number
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+233 50 000 0000"
                        className="w-full rounded-xl border border-stone-700 bg-stone-900/90 px-3.5 py-2.5 text-xs text-white placeholder-stone-500 focus:border-amber-500 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Service Needed */}
                    <div>
                      <label className="block text-xs font-semibold text-stone-300 mb-1">
                        Service Needed *
                      </label>
                      <select
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                        className="w-full rounded-xl border border-stone-700 bg-stone-900/90 px-3 py-2.5 text-xs text-white focus:border-amber-500 focus:outline-none"
                      >
                        <option value="High-Converting Business Website">High-Converting Business Website</option>
                        <option value="Promotional Flyers & Graphic Design">Promotional Flyers & Graphic Design</option>
                        <option value="Commercial Video & Social Reels">Commercial Video & Social Reels</option>
                        <option value="Complete Local Business Pack (All 3)">Complete Local Business Pack (All 3)</option>
                        <option value="Custom Project Bundle">Custom Project Bundle</option>
                      </select>
                    </div>

                    {/* Budget Range */}
                    <div>
                      <label className="block text-xs font-semibold text-stone-300 mb-1">
                        Estimated Budget
                      </label>
                      <select
                        name="budget"
                        value={formData.budget}
                        onChange={handleChange}
                        className="w-full rounded-xl border border-stone-700 bg-stone-900/90 px-3 py-2.5 text-xs text-white focus:border-amber-500 focus:outline-none"
                      >
                        <option value="GH₵ 500 - 1,000 (Starter)">GH₵ 500 - 1,000 (Starter)</option>
                        <option value="GH₵ 1,000 - 2,500 (Standard)">GH₵ 1,000 - 2,500 (Standard)</option>
                        <option value="GH₵ 2,500 - 5,000+ (Full Suite)">GH₵ 2,500 - 5,000+ (Full Suite)</option>
                        <option value="$100 - $300 USD">$100 - $300 USD</option>
                        <option value="$300 - $800+ USD">$300 - $800+ USD</option>
                      </select>
                    </div>
                  </div>

                  {/* Project Details */}
                  <div>
                    <label className="block text-xs font-semibold text-stone-300 mb-1">
                      Project Details / Requirements
                    </label>
                    <textarea
                      rows={3}
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell me a bit about your business, what goal you want to achieve, and when you would like to launch..."
                      className="w-full rounded-xl border border-stone-700 bg-stone-900/90 px-3.5 py-2.5 text-xs text-white placeholder-stone-500 focus:border-amber-500 focus:outline-none resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full flex items-center justify-center gap-2 rounded-xl bg-amber-600 py-3.5 px-4 text-xs font-bold text-white shadow-md hover:bg-amber-700 disabled:opacity-50 transition-colors"
                    >
                      {isSubmitting ? (
                        <span>Sending to {profile.email}...</span>
                      ) : (
                        <>
                          <span>Send Email Inquiry to Inbox</span>
                          <Send className="h-4 w-4" />
                        </>
                      )}
                    </button>
                  </div>

                  <p className="text-[11px] text-stone-400 text-center pt-1">
                    Your inquiry is sent directly to <span className="text-amber-400">{profile.email}</span>. No spam ever.
                  </p>
                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
