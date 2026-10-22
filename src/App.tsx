/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { SignalBar } from './components/SignalBar';
import { PainPoints } from './components/PainPoints';
import { FormatExplorer } from './components/FormatExplorer';
import { InteractiveBracketDemo } from './components/InteractiveBracketDemo';
import { WorkflowSection } from './components/WorkflowSection';
import { FeatureGrid } from './components/FeatureGrid';
import { ComparisonSection } from './components/ComparisonSection';
import { AudienceSection } from './components/AudienceSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { FaqSection } from './components/FaqSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { EngagementMarquee } from './components/EngagementMarquee';
import { QuickActions } from './components/QuickActions';
import { Language } from './types';

export default function App() {
  // Default language is Vietnamese ('vi') as requested by the user
  const [language, setLanguage] = useState<Language>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('ecoace_language');
      if (saved === 'en' || saved === 'vi') {
        return saved as Language;
      }
    }
    return 'vi';
  });

  const handleSelectLanguage = (newLang: Language) => {
    setLanguage(newLang);
    if (typeof window !== 'undefined') {
      localStorage.setItem('ecoace_language', newLang);
    }
  };

  useEffect(() => {
    document.documentElement.lang = language;
    document.title =
      language === 'vi'
        ? 'EcoAce – Tạo giải nhanh - Tranh cúp sớm | Phần mềm tổ chức giải Pickleball'
        : 'EcoAce – Create Tournaments Fast, Win Trophies Sooner | Pickleball Tournament Software';
  }, [language]);

  const handleOpenContact = (source?: string) => {
    const contactElem = document.getElementById('contact');
    if (contactElem) {
      contactElem.scrollIntoView({ behavior: 'smooth' });
      setTimeout(() => {
        const input = contactElem.querySelector('input');
        if (input) {
          input.focus();
        }
      }, 400);
    }
  };

  return (
    <div className="min-h-screen bg-[#f7fbf8] text-[#102d23] selection:bg-[#c9f45b] selection:text-[#073f2b]">
      {/* Top anchor */}
      <span id="top" className="block -mt-20 h-20 pointer-events-none" />

      {/* Sticky Navigation with Logo & Bilingual Selector */}
      <Navbar
        language={language}
        onSelectLanguage={handleSelectLanguage}
        onOpenContact={handleOpenContact}
      />

      {/* Hero Section with Official Branding & Live Score Simulator */}
      <main id="main-content">
        <Hero language={language} onOpenContact={handleOpenContact} />

        {/* 4 Proof Signals Bar */}
        <SignalBar language={language} />

        <EngagementMarquee language={language} />

        {/* Pain Points (The Excel & Manual Scheduling Bottleneck) */}
        <PainPoints language={language} />

        {/* 6 Formats Explorer */}
        <FormatExplorer language={language} onOpenContact={handleOpenContact} />

        {/* Interactive Live Tournament Simulator & Match Operations */}
        <InteractiveBracketDemo language={language} onOpenContact={handleOpenContact} />

        {/* 5-Step Unified Workflow */}
        <WorkflowSection language={language} />

        {/* Real-World Operational Features Suite */}
        <FeatureGrid language={language} />

        {/* Traditional Excel vs. Unified EcoAce Comparison */}
        <ComparisonSection language={language} />

        {/* Audience Solutions (Enterprises, Clubs, Event Organizers) */}
        <AudienceSection language={language} onOpenContact={handleOpenContact} />

        {/* Customer Reviews & Social Proof */}
        <TestimonialsSection language={language} />

        {/* Frequently Asked Questions */}
        <FaqSection language={language} />

        {/* Comprehensive Tournament Demo & Contact Request Form */}
        <ContactSection language={language} />
      </main>

      {/* Footer and Mobile Action Bar */}
      <Footer language={language} onOpenContact={handleOpenContact} />
      <QuickActions language={language} onOpenContact={handleOpenContact} />
    </div>
  );
}
