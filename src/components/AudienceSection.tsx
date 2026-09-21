import React from 'react';
import { Building2, Trophy, Compass, ArrowRight } from 'lucide-react';
import { Language } from '../types';

interface AudienceSectionProps {
  language: Language;
  onOpenContact: (source?: string) => void;
}

export const AudienceSection: React.FC<AudienceSectionProps> = ({ language, onOpenContact }) => {
  const audienceCards = [
    {
      category: language === 'en' ? 'ENTERPRISES' : 'DOANH NGHIỆP',
      title: language === 'en' ? 'Internal Corporate Cups' : 'Giải nội bộ công ty',
      description:
        language === 'en'
          ? 'Fast deployment, clear employee communications, and a TV scoreboard in the lounge that delivers a professional executive experience.'
          : 'Triển khai nhanh chóng, truyền thông kết quả minh bạch và tạo trải nghiệm thể thao chuyên nghiệp, gắn kết cho toàn thể cán bộ nhân viên.',
      icon: Building2,
      tag: language === 'en' ? 'Team Building' : 'Gắn kết nội bộ',
    },
    {
      category: language === 'en' ? 'PICKLEBALL CLUBS' : 'CÂU LẠC BỘ',
      title: language === 'en' ? 'Community Leagues & Mixers' : 'Giải phong trào & Giao lưu',
      description:
        language === 'en'
          ? 'Flexible skill tiering (A/B/C), blind draws, and rotating mixer formats run smoothly with a lean, single-person operations crew.'
          : 'Linh hoạt phân hạng trình độ, ghép cặp bốc thăm và thể thức xoay cặp thú vị chỉ với một đội ngũ vận hành gọn nhẹ.',
      icon: Trophy,
      tag: language === 'en' ? 'Weekly Ladders' : 'Sinh hoạt định kỳ',
    },
    {
      category: language === 'en' ? 'EVENT ORGANIZERS' : 'ĐƠN VỊ TỔ CHỨC',
      title: language === 'en' ? 'Professional Invitationals' : 'Giải theo yêu cầu & Mở rộng',
      description:
        language === 'en'
          ? 'Standardized operating procedures, multi-court parallel scheduling, reusable seasonal templates, and permanent championship archives.'
          : 'Chuẩn hóa quy trình vận hành, tối ưu hóa công suất sân đấu, tái sử dụng cấu hình và đồng hành tin cậy qua nhiều mùa giải.',
      icon: Compass,
      tag: language === 'en' ? 'Scale & Prestige' : 'Quy mô chuyên nghiệp',
    },
  ];

  return (
    <section className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-black uppercase tracking-widest text-[#087a46] bg-[#eff8f3] px-3.5 py-1.5 rounded-full border border-[#d6e8de]">
            {language === 'en' ? 'TARGET AUDIENCES' : 'ECOACE DÀNH CHO AI?'}
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#073f2b] tracking-tight mt-4 mb-5 leading-tight">
            {language === 'en' ? (
              <>
                Starting with internal tournaments.{' '}
                <span className="text-[#087a46]">Ready to scale nationwide.</span>
              </>
            ) : (
              <>
                Bắt đầu từ giải nội bộ.{' '}
                <span className="text-[#087a46]">Sẵn sàng mở rộng cùng cộng đồng.</span>
              </>
            )}
          </h2>
          <p className="text-base sm:text-lg text-[#4c665d]">
            {language === 'en'
              ? 'Whether running an afternoon company tournament on 2 courts or a weekend regional invitational on 16 courts, EcoAce adapts seamlessly.'
              : 'Dù tổ chức buổi giao lưu công ty 2 sân hay giải đấu mở rộng quy mô 16 sân, EcoAce đều thích ứng linh hoạt với chi phí tối ưu.'}
          </p>
        </div>

        {/* 3 Audience Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {audienceCards.map((card, idx) => {
            const Icon = card.icon;
            return (
              <div
                key={idx}
                className="p-8 rounded-3xl border border-[#d6e8de] bg-gradient-to-br from-white to-[#f3faf6] hover:shadow-[0_16px_40px_rgba(4,89,52,0.08)] hover:border-[#087a46]/50 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-[10px] font-black uppercase tracking-widest text-[#087a46] bg-[#e1f7e9] px-3 py-1 rounded-full">
                      {card.category}
                    </span>
                    <span className="text-xs font-bold text-[#4c665d]">{card.tag}</span>
                  </div>

                  <div className="w-12 h-12 rounded-2xl bg-white border border-[#d6e8de] flex items-center justify-center text-[#087a46] mb-5 shadow-sm">
                    <Icon className="w-6 h-6" />
                  </div>

                  <h3 className="text-xl font-bold text-[#073f2b] tracking-tight mb-3">
                    {card.title}
                  </h3>

                  <p className="text-sm text-[#4c665d] leading-relaxed">
                    {card.description}
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-[#d6e8de]/70">
                  <button
                    onClick={() => onOpenContact(`audience-${card.category.toLowerCase()}`)}
                    className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#087a46] hover:text-[#073f2b] transition-colors"
                  >
                    <span>{language === 'en' ? 'Plan your tournament' : 'Lên kế hoạch giải đấu'}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
