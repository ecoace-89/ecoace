import React, { useState } from 'react';
import { FEATURE_ITEMS } from '../data/content';
import { Layers, Zap, Radio, ShieldCheck, Tv, DownloadCloud } from 'lucide-react';
import { Language } from '../types';

interface FeatureGridProps {
  language: Language;
}

const featureIcons: Record<string, React.FC<{ className?: string }>> = {
  Layers,
  Zap,
  Radio,
  ShieldCheck,
  Tv,
  DownloadCloud,
};

export const FeatureGrid: React.FC<FeatureGridProps> = ({ language }) => {
  const [openCard, setOpenCard] = useState<number | null>(null);
  return (
    <section id="features" className="py-24 bg-gradient-to-b from-[#f4faf6] to-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="max-w-3xl mb-16">
          <span className="text-xs font-black uppercase tracking-widest text-[#087a46] bg-[#eff8f3] px-3.5 py-1.5 rounded-full border border-[#d6e8de]">
            {language === 'en' ? 'PRACTICAL OPERATING SUITE' : 'CÔNG CỤ VẬN HÀNH THỰC TẾ'}
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#073f2b] tracking-tight mt-4 mb-5 leading-tight">
            {language === 'en' ? (
              <>
                Fewer screens.{' '}
                <span className="text-[#087a46]">Faster tournament decisions.</span>
              </>
            ) : (
              <>
                Ít màn hình hơn.{' '}
                <span className="text-[#087a46]">Quyết định nhanh hơn.</span>
              </>
            )}
          </h2>
          <p className="text-base sm:text-lg text-[#4c665d] leading-relaxed">
            {language === 'en'
              ? 'EcoAce focuses tightly on what directors, court marshals, and spectators actually need on tournament day — eliminating unnecessary bloat so you can enjoy the competition.'
              : 'EcoAce tập trung vào những tác vụ cốt lõi mà ban tổ chức, trọng tài và người xem thực sự cần trong ngày thi đấu — giảm bớt thao tác thừa để giải đấu diễn ra trọn vẹn.'}
          </p>
        </div>

        {/* Feature Cards Grid (Asymmetric Bento Grid Layout as in authentic EcoAce) */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {FEATURE_ITEMS.map((feature, idx) => {
            const Icon = featureIcons[feature.icon] || Layers;
            // 7-column and 5-column asymmetric grid for visual rhythm
            const isWide = idx === 0 || idx === 3 || idx === 4;

            return (
              <article
                key={idx}
                className={`feature-flip-card ${openCard === idx ? 'is-flipped' : ''} ${
                  isWide
                    ? 'md:col-span-7'
                    : 'md:col-span-5'
                }`}
              >
                <div className="feature-flip-card__inner">
                  <div className="feature-flip-card__face feature-flip-card__front">
                <div>
                  {/* Icon Box */}
                  <div className="w-12 h-12 rounded-2xl bg-[#dff5e8] text-[#087a46] flex items-center justify-center mb-6 shadow-sm">
                    <Icon className="w-6 h-6" />
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-[#073f2b] tracking-tight mb-3">
                    {feature.title[language]}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-[#4c665d] leading-relaxed max-w-xl">
                    {feature.description[language]}
                  </p>
                </div>

                {/* Badge Bottom */}
                <div className="pt-6 mt-6 border-t border-[#d6e8de]/60">
                  <span className="text-xs font-black uppercase tracking-wider text-[#087a46]">
                    {feature.badge[language]}
                  </span>
                </div>
                  <button
                    type="button"
                    className="feature-flip-card__toggle"
                    onClick={() => setOpenCard(idx)}
                    aria-label={language === 'vi' ? `Xem chi tiết ${feature.title.vi}` : `View details for ${feature.title.en}`}
                  >
                    +
                  </button>
                  </div>

                  <div className="feature-flip-card__face feature-flip-card__back">
                    <div>
                      <span className="text-xs font-black tracking-[0.16em] text-[#c9f45b] uppercase">{feature.badge[language]}</span>
                      <h3 className="text-2xl font-black text-white mt-4 mb-4">{feature.title[language]}</h3>
                      <p className="text-sm text-[#d9eee4] leading-relaxed">{feature.description[language]}</p>
                    </div>
                    <p className="text-xs text-white/65 mt-6">
                      {language === 'vi' ? 'Tư vấn cấu hình theo quy mô và điều lệ riêng của giải.' : 'Configured around your tournament scale and rules.'}
                    </p>
                    <button
                      type="button"
                      className="feature-flip-card__toggle is-close"
                      onClick={() => setOpenCard(null)}
                      aria-label={language === 'vi' ? 'Đóng chi tiết' : 'Close details'}
                    >
                      ×
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

      </div>
    </section>
  );
};
