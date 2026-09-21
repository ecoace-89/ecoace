import React from 'react';
import { COMPARISON_DATA } from '../data/content';
import { CheckCircle2, XCircle, Sparkles } from 'lucide-react';
import { Language } from '../types';

interface ComparisonSectionProps {
  language: Language;
}

export const ComparisonSection: React.FC<ComparisonSectionProps> = ({ language }) => {
  return (
    <section className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Comparison Matrix Table (7 Cols) */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-[#d6e8de] overflow-hidden shadow-[0_16px_40px_rgba(4,89,52,0.06)] bg-white">
              
              {/* Header Row */}
              <div className="grid grid-cols-2 p-4 sm:p-5 bg-[#073f2b] text-white text-xs sm:text-sm font-black uppercase tracking-wider">
                <div className="flex items-center gap-2 text-[#bed7cc]">
                  <XCircle className="w-4 h-4 text-red-400" />
                  <span>{language === 'en' ? 'Disconnected Chaos' : 'Cách làm rời rạc'}</span>
                </div>
                <div className="flex items-center gap-2 text-[#c9f45b]">
                  <CheckCircle2 className="w-4 h-4 text-[#c9f45b]" />
                  <span>{language === 'en' ? 'Unified EcoAce Flow' : 'Vận hành với EcoAce'}</span>
                </div>
              </div>

              {/* Rows */}
              <div className="divide-y divide-[#d6e8de]">
                {COMPARISON_DATA.map((row, idx) => (
                  <div key={idx} className="grid grid-cols-2 p-4 sm:p-5 text-xs sm:text-sm gap-4">
                    {/* Old / Traditional */}
                    <div className="p-3 rounded-2xl bg-[#f4f5f4] text-[#5e6d67] leading-relaxed flex flex-col justify-center">
                      <span className="text-[10px] font-bold uppercase text-[#71877e] mb-1">
                        {row.aspect[language]}
                      </span>
                      <span>{row.traditional[language]}</span>
                    </div>

                    {/* New / EcoAce */}
                    <div className="p-3 rounded-2xl bg-[#e7f8ee] text-[#073f2b] font-semibold leading-relaxed flex flex-col justify-center border border-[#bfe8d1]">
                      <span className="text-[10px] font-black uppercase text-[#087a46] mb-1">
                        EcoAce Standard
                      </span>
                      <span>{row.ecoace[language]}</span>
                    </div>
                  </div>
                ))}
              </div>

            </div>
          </div>

          {/* Right Column: Key Value Differentiator Copy (5 Cols) */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <span className="text-xs font-black uppercase tracking-widest text-[#087a46] bg-[#eff8f3] px-3.5 py-1.5 rounded-full border border-[#d6e8de] self-start mb-4">
              {language === 'en' ? 'DIFFERENTIATED VALUE' : 'GIÁ TRỊ KHÁC BIỆT'}
            </span>

            <h2 className="text-3xl sm:text-4xl font-black text-[#073f2b] tracking-tight mb-5 leading-tight">
              {language === 'en' ? (
                <>
                  Not just digitizing Excel.{' '}
                  <span className="text-[#087a46]">EcoAce digitizes operations.</span>
                </>
              ) : (
                <>
                  Không chỉ số hóa bảng Excel.{' '}
                  <span className="text-[#087a46]">EcoAce số hóa cách giải vận hành.</span>
                </>
              )}
            </h2>

            <p className="text-base text-[#4c665d] leading-relaxed mb-6">
              {language === 'en'
                ? 'Every feature connects seamlessly into the next step, ensuring that tournament data never breaks from initial setup to crowning the champion on the podium.'
                : 'Mỗi tính năng được nối với bước tiếp theo, để dữ liệu không bị đứt đoạn từ lúc thiết lập đến khi công bố kết quả và trao huy chương.'}
            </p>

            <ul className="space-y-3.5">
              <li className="flex items-center gap-3 text-sm font-bold text-[#073f2b]">
                <div className="w-6 h-6 rounded-full bg-[#dff5e8] text-[#087a46] flex items-center justify-center flex-shrink-0">
                  ✓
                </div>
                <span>
                  {language === 'en'
                    ? 'Built for custom rules of corporate & community tournaments'
                    : 'Phù hợp luật riêng của giải nội bộ và phong trào'}
                </span>
              </li>
              <li className="flex items-center gap-3 text-sm font-bold text-[#073f2b]">
                <div className="w-6 h-6 rounded-full bg-[#dff5e8] text-[#087a46] flex items-center justify-center flex-shrink-0">
                  ✓
                </div>
                <span>
                  {language === 'en'
                    ? 'Spectators view instantly on mobile with zero app installation'
                    : 'Người xem không cần tài khoản hoặc cài ứng dụng'}
                </span>
              </li>
              <li className="flex items-center gap-3 text-sm font-bold text-[#073f2b]">
                <div className="w-6 h-6 rounded-full bg-[#dff5e8] text-[#087a46] flex items-center justify-center flex-shrink-0">
                  ✓
                </div>
                <span>
                  {language === 'en'
                    ? 'Dedicated onboarding support for your test tournament'
                    : 'Đồng hành cấu hình trong giai đoạn thử nghiệm'}
                </span>
              </li>
            </ul>

          </div>

        </div>

      </div>
    </section>
  );
};
