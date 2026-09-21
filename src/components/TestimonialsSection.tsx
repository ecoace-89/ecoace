import React from 'react';
import { TESTIMONIALS } from '../data/content';
import { Star, Quote, ShieldCheck, Trophy, Sparkles, CheckCircle2 } from 'lucide-react';
import { Language } from '../types';

interface TestimonialsSectionProps {
  language: Language;
}

export const TestimonialsSection: React.FC<TestimonialsSectionProps> = ({ language }) => {
  const trustLogos = [
    { name: 'Metro Pickleball League', label: 'LEAGUE PARTNER' },
    { name: 'FPT Software Sports Club', label: 'ENTERPRISE CUP' },
    { name: 'Saigon Smashers Club', label: 'WEEKLY LADDER' },
    { name: 'Vietnam Youth Pickleball Series', label: 'INVITATIONAL' },
    { name: 'Hanoi Pickleball Community', label: 'REGIONAL NETWORK' },
  ];

  return (
    <section id="testimonials" className="py-24 bg-[#eff8f3] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-black uppercase tracking-widest text-[#087a46] bg-white px-3.5 py-1.5 rounded-full border border-[#d6e8de] shadow-sm">
            {language === 'en' ? 'TRUSTED BY TOURNAMENT DIRECTORS' : 'ĐÁNH GIÁ TỪ BAN TỔ CHỨC'}
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#073f2b] tracking-tight mt-4 mb-5 leading-tight">
            {language === 'en' ? (
              <>
                Proven on courts across the country,{' '}
                <span className="text-[#087a46]">celebrated by players.</span>
              </>
            ) : (
              <>
                Kiểm chứng trên hàng trăm sân đấu,{' '}
                <span className="text-[#087a46]">được vận động viên yêu thích.</span>
              </>
            )}
          </h2>
          <p className="text-base sm:text-lg text-[#4c665d]">
            {language === 'en'
              ? 'Hear how tournament organizers turned schedule chaos into smooth, punctual, and memorable sporting events.'
              : 'Lắng nghe chia sẻ từ những người trực tiếp đứng mũi chịu sào tổ chức giải đấu, từ giải nội bộ công ty đến sự kiện mở rộng.'}
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {TESTIMONIALS.map((item) => (
            <div
              key={item.id}
              className="p-8 rounded-3xl bg-white border border-[#d6e8de] shadow-[0_12px_36px_rgba(4,89,52,0.06)] hover:shadow-[0_18px_48px_rgba(4,89,52,0.1)] transition-all flex flex-col justify-between"
            >
              <div>
                {/* 5 Stars Rating */}
                <div className="flex items-center gap-1 mb-4 text-[#f0c419]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>

                {/* Quote Text */}
                <p className="text-sm text-[#102d23] font-medium leading-relaxed mb-6 italic">
                  "{item.quote[language]}"
                </p>
              </div>

              {/* Author Info */}
              <div className="pt-5 border-t border-[#eff8f3] flex items-center gap-3.5">
                <img
                  src={item.avatar}
                  alt={item.author}
                  className="w-12 h-12 rounded-full object-cover border-2 border-[#087a46]/20"
                />
                <div className="flex flex-col">
                  <span className="text-sm font-bold text-[#073f2b]">
                    {item.author}
                  </span>
                  <span className="text-xs text-[#4c665d] leading-tight">
                    {item.role[language]}
                  </span>
                  <span className="text-[11px] font-semibold text-[#087a46] mt-0.5">
                    {item.organization}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Trust Logos / Badges Bar */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-[#d6e8de] p-6 sm:p-8">
          <div className="text-center text-xs font-black uppercase tracking-wider text-[#4c665d] mb-6">
            {language === 'en'
              ? 'POWERING TOURNAMENTS & CLUBS NATIONWIDE'
              : 'ĐỒNG HÀNH CÙNG CÁC GIẢI ĐẤU VÀ CÂU LẠC BỘ'}
          </div>
          <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-10">
            {trustLogos.map((club, idx) => (
              <div
                key={idx}
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#f7fbf8] border border-[#d6e8de] text-xs font-bold text-[#073f2b]"
              >
                <Trophy className="w-3.5 h-3.5 text-[#087a46]" />
                <span>{club.name}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
