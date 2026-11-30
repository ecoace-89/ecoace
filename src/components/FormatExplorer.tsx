import React, { useState } from 'react';
import { TOURNAMENT_FORMATS } from '../data/content';
import { Users, Shuffle, Award, Repeat, HeartHandshake, Settings2, Check, Sparkles, ArrowUpRight } from 'lucide-react';
import { Language } from '../types';

interface FormatExplorerProps {
  language: Language;
  onOpenContact: (source?: string) => void;
}

// Mouse-only 3D tilt: writes CSS variables read by .tilt-card (disabled for reduced motion in CSS).
const handleTilt = (event: React.PointerEvent<HTMLDivElement>) => {
  if (event.pointerType !== 'mouse') return;
  const card = event.currentTarget;
  const rect = card.getBoundingClientRect();
  const x = (event.clientX - rect.left) / rect.width;
  const y = (event.clientY - rect.top) / rect.height;
  card.style.setProperty('--tilt-x', `${((0.5 - y) * 8).toFixed(2)}deg`);
  card.style.setProperty('--tilt-y', `${((x - 0.5) * 10).toFixed(2)}deg`);
  card.style.setProperty('--glare-x', `${(x * 100).toFixed(1)}%`);
  card.style.setProperty('--glare-y', `${(y * 100).toFixed(1)}%`);
};

const resetTilt = (event: React.PointerEvent<HTMLDivElement>) => {
  const card = event.currentTarget;
  card.style.setProperty('--tilt-x', '0deg');
  card.style.setProperty('--tilt-y', '0deg');
};

const formatIcons: Record<string, React.FC<{ className?: string }>> = {
  Users,
  Shuffle,
  Award,
  Repeat,
  HeartHandshake,
  Settings2,
};

export const FormatExplorer: React.FC<FormatExplorerProps> = ({ language, onOpenContact }) => {
  const [selectedFormatId, setSelectedFormatId] = useState<string>('rotating-doubles');

  return (
    <section id="formats" className="py-24 bg-[#073f2b] text-white relative overflow-hidden">
      {/* Subtle ambient lighting on dark forest background */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-[#00a85d]/10 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] rounded-full bg-[#c9f45b]/10 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="max-w-3xl mb-16">
          <span className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-[#c9f45b] bg-white/10 px-3.5 py-1.5 rounded-full border border-white/10 mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            {language === 'en' ? 'CORE ADVANTAGE · 6 FORMATS' : 'LỢI THẾ CỐT LÕI CỦA ECOACE'}
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight mb-5 leading-tight">
            {language === 'en' ? (
              <>
                Designed for how your tournament{' '}
                <span className="text-[#c9f45b]">actually plays out.</span>
              </>
            ) : (
              <>
                Thiết kế thể thức theo cách giải của bạn{' '}
                <span className="text-[#c9f45b]">thực sự diễn ra.</span>
              </>
            )}
          </h2>
          <p className="text-base sm:text-lg text-[#bed7cc] leading-relaxed">
            {language === 'en'
              ? 'No forcing every tournament into a single rigid template. EcoAce natively supports the full spectrum of competitive and recreational formats found in corporate cups, community leagues, and open championships.'
              : 'Không ép mọi giải vào một khuôn mẫu cứng nhắc. EcoAce hỗ trợ đầy đủ các mô hình thi đấu và ghép cặp thường gặp trong giải Pickleball nội bộ, câu lạc bộ và phong trào.'}
          </p>
        </div>

        {/* 6 Format Grid Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {TOURNAMENT_FORMATS.map((format) => {
            const Icon = formatIcons[format.iconName] || Users;
            const isSelected = selectedFormatId === format.id;

            return (
              <div
                key={format.id}
                onClick={() => setSelectedFormatId(format.id)}
                onPointerMove={handleTilt}
                onPointerLeave={resetTilt}
                className={`tilt-card group cursor-pointer p-7 rounded-3xl border relative flex flex-col justify-between ${
                  isSelected
                    ? 'bg-white/15 border-[#c9f45b] shadow-[0_12px_40px_rgba(201,244,91,0.15)] ring-1 ring-[#c9f45b]'
                    : 'bg-white/[0.06] border-white/15 hover:bg-white/[0.1] hover:border-white/30'
                }`}
              >
                <div>
                  {/* Top Row: Index number & Tag */}
                  <div className="flex items-center justify-between mb-5">
                    <span className="w-9 h-9 rounded-xl bg-[#c9f45b]/15 text-[#c9f45b] font-black text-xs flex items-center justify-center border border-[#c9f45b]/30">
                      {format.index}
                    </span>
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#c9f45b] bg-white/10 px-2.5 py-1 rounded-full border border-white/10">
                      {format.tag[language]}
                    </span>
                  </div>

                  {/* Icon & Title */}
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center text-[#c9f45b]">
                      <Icon className="w-4 h-4" />
                    </div>
                    <h3 className="text-xl font-bold text-white tracking-tight">
                      {format.title[language]}
                    </h3>
                  </div>

                  {/* Description */}
                  <p className="text-sm text-[#bed7cc] leading-relaxed mb-6">
                    {format.description[language]}
                  </p>
                </div>

                {/* Bottom: Ideal For */}
                <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs">
                  <span className="text-white/60 font-medium truncate max-w-[220px]">
                    {format.idealFor[language]}
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-[#c9f45b] opacity-70 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </div>
              </div>
            );
          })}
        </div>

        {/* Dynamic Highlight Banner on hybrid formats */}
        <div className="p-6 sm:p-8 rounded-3xl bg-white/[0.08] border border-white/20 backdrop-blur-md flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#c9f45b] text-[#073f2b] flex items-center justify-center font-black flex-shrink-0">
              <Check className="w-6 h-6 stroke-[3]" />
            </div>
            <div>
              <h4 className="text-lg font-bold text-white mb-1">
                {language === 'en'
                  ? 'Mix & Match Tournament Phases with Ease'
                  : 'Kết hợp linh hoạt các giai đoạn thi đấu'}
              </h4>
              <p className="text-sm text-[#c5dacf]">
                {language === 'en'
                  ? 'Easily transition from Round Robin pool stages straight into Single or Double Elimination brackets with automatic tiebreaker seeding.'
                  : 'Kết hợp linh hoạt vòng tròn tính điểm, chia bảng → loại trực tiếp, nhánh thắng thua hoặc nhánh đấu tùy chỉnh.'}
              </p>
            </div>
          </div>
          <button
            onClick={() => onOpenContact('formats-banner')}
            className="whitespace-nowrap px-6 py-3.5 rounded-xl text-sm font-extrabold text-[#073f2b] bg-[#c9f45b] hover:bg-[#d8f87e] transition-all shadow-md active:scale-95"
          >
            {language === 'en' ? 'Configure Your Format' : 'Cấu hình giải đấu ngay'}
          </button>
        </div>

      </div>
    </section>
  );
};
