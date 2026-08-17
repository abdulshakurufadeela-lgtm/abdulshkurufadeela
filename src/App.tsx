/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ServicesSection } from './components/ServicesSection';
import { PortfolioShowcase } from './components/PortfolioShowcase';
import { ProjectModal } from './components/ProjectModal';
import { QuoteCalculator } from './components/QuoteCalculator';
import { PricingSection } from './components/PricingSection';
import { WhyWorkWithMe } from './components/WhyWorkWithMe';
import { ContactSection } from './components/ContactSection';
import { PromptKitModal } from './components/PromptKitModal';
import { ProfileEditModal } from './components/ProfileEditModal';
import { Footer } from './components/Footer';
import { DEFAULT_PROFILE } from './data/portfolioData';
import { PortfolioProject, UserProfile } from './types';

export default function App() {
  const [currency, setCurrency] = useState<'GHS' | 'USD'>('GHS');
  const [profile, setProfile] = useState<UserProfile>(() => {
    const saved = localStorage.getItem('creator_profile_data');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return DEFAULT_PROFILE;
      }
    }
    return DEFAULT_PROFILE;
  });

  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);
  const [isPromptKitOpen, setIsPromptKitOpen] = useState(false);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  
  const [contactPrefillService, setContactPrefillService] = useState('');
  const [contactPrefillBudget, setContactPrefillBudget] = useState('');

  useEffect(() => {
    localStorage.setItem('creator_profile_data', JSON.stringify(profile));
  }, [profile]);

  const toggleCurrency = () => {
    setCurrency((prev) => (prev === 'GHS' ? 'USD' : 'GHS'));
  };

  const handleNavigate = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectServiceFromSection = (serviceTitle: string) => {
    setContactPrefillService(serviceTitle);
    handleNavigate('contact');
  };

  const handleRequestSimilarProject = (projectTitle: string) => {
    setContactPrefillService(`Similar to Project: ${projectTitle}`);
    handleNavigate('contact');
  };

  const handleSelectBundleFromCalculator = (
    bundleSummary: string,
    totalGHS: number,
    totalUSD: number
  ) => {
    setContactPrefillService(`Custom Bundle: ${bundleSummary}`);
    setContactPrefillBudget(
      currency === 'GHS' ? `GH₵ ${totalGHS.toLocaleString()}` : `$${totalUSD} USD`
    );
    handleNavigate('contact');
  };

  const handleSelectPlanFromPricing = (planName: string) => {
    setContactPrefillService(`Package: ${planName}`);
    handleNavigate('contact');
  };

  const handleSaveProfile = (updated: UserProfile) => {
    setProfile(updated);
  };

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900 font-sans antialiased selection:bg-amber-200 selection:text-stone-900">
      
      {/* Top Navbar */}
      <Navbar
        profile={profile}
        currency={currency}
        onToggleCurrency={toggleCurrency}
        onOpenPromptKit={() => setIsPromptKitOpen(true)}
        onOpenProfileSettings={() => setIsProfileModalOpen(true)}
        onNavigate={handleNavigate}
      />

      {/* Main Content Sections */}
      <main>
        {/* Hero Section */}
        <Hero
          profile={profile}
          onNavigate={handleNavigate}
          onOpenPromptKit={() => setIsPromptKitOpen(true)}
        />

        {/* 3 In-Demand Services */}
        <ServicesSection
          profile={profile}
          currency={currency}
          onSelectService={handleSelectServiceFromSection}
          onNavigateToCalculator={() => handleNavigate('calculator')}
        />

        {/* Sample Projects Showcase (Websites, Flyers, Videos, Branding) */}
        <PortfolioShowcase
          onSelectProject={(project) => setSelectedProject(project)}
          onRequestSimilar={handleRequestSimilarProject}
        />

        {/* Interactive Custom Quote Calculator */}
        <QuoteCalculator
          profile={profile}
          currency={currency}
          onSelectBundle={handleSelectBundleFromCalculator}
        />

        {/* Local Business Trust & Value Advantages */}
        <WhyWorkWithMe profile={profile} />

        {/* Pricing & Packages */}
        <PricingSection
          profile={profile}
          currency={currency}
          onSelectPlan={handleSelectPlanFromPricing}
        />

        {/* Real Direct Inbox Email & Contact Form */}
        <ContactSection
          profile={profile}
          prefillService={contactPrefillService}
          prefillBudget={contactPrefillBudget}
        />
      </main>

      {/* Footer */}
      <Footer
        profile={profile}
        onNavigate={handleNavigate}
        onOpenPromptKit={() => setIsPromptKitOpen(true)}
      />

      {/* Case Study & Project Lightbox / Video Modal */}
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          profile={profile}
          onClose={() => setSelectedProject(null)}
          onRequestSimilar={handleRequestSimilarProject}
        />
      )}

      {/* Google AI Studio Prompt & Monetization Pitch Kit Modal */}
      {isPromptKitOpen && (
        <PromptKitModal
          profile={profile}
          onClose={() => setIsPromptKitOpen(false)}
        />
      )}

      {/* Creator Profile Customization Modal */}
      {isProfileModalOpen && (
        <ProfileEditModal
          profile={profile}
          onSave={handleSaveProfile}
          onClose={() => setIsProfileModalOpen(false)}
        />
      )}

    </div>
  );
}
