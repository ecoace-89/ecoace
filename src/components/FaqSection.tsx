import React, { useState } from 'react';
import { FAQS } from '../data/content';
import { Plus, Minus, HelpCircle } from 'lucide-react';
import { Language } from '../types';

interface FaqSectionProps {
  language: Language;
}

export const FaqSection: React.FC<FaqSectionProps> = ({ language }) => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const toggleAccordion = (idx: number) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

  return (
    <section id="faq" className="py-24 bg-white relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <span className="text-xs font-black uppercase tracking-widest text-[#087a46] bg-[#eff8f3] px-3.5 py-1.5 rounded-full border border-[#d6e8de]">
            {language === 'en' ? 'FREQUENTLY ASKED QUESTIONS' : 'CÂU HỎI THƯỜNG GẶP'}
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-[#073f2b] tracking-tight mt-4 mb-4">
            {language === 'en'
              ? 'Key details before hosting your tournament.'
              : 'Thông tin cần biết trước khi tổ chức giải.'}
          </h2>
          <p className="text-base text-[#4c665d]">
            {language === 'en'
              ? 'Everything you need to know about setup, scoring rules, court display, and on-site support.'
              : 'Tất cả câu trả lời về khả năng hỗ trợ thể thức, quyền truy cập và cách thức vận hành.'}
          </p>
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-4">
          {FAQS.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={idx}
                className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
                  isOpen
                    ? 'bg-[#eff8f3]/60 border-[#087a46]/40 shadow-sm'
                    : 'bg-white border-[#d6e8de] hover:border-[#087a46]/30'
                }`}
              >
                <button
                  onClick={() => toggleAccordion(idx)}
                  className="w-full py-5 px-6 flex items-center justify-between text-left gap-4 focus:outline-none"
                  aria-expanded={isOpen}
                >
                  <span className="text-base sm:text-lg font-bold text-[#073f2b] tracking-tight">
                    {faq.question[language]}
                  </span>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-colors ${
                    isOpen ? 'bg-[#087a46] text-white' : 'bg-[#eff8f3] text-[#087a46]'
                  }`}>
                    {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </div>
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 pt-1 text-sm text-[#4c665d] leading-relaxed border-t border-[#d6e8de]/40">
                    <p>{faq.answer[language]}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
