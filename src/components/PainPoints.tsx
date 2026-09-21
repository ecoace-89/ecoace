import React from 'react';
import { CalendarX, SlidersHorizontal, MessageSquareWarning, ArrowRight } from 'lucide-react';
import { Language } from '../types';

interface PainPointsProps {
  language: Language;
}

export const PainPoints: React.FC<PainPointsProps> = ({ language }) => {
  const painCards = [
    {
      icon: CalendarX,
      title: language === 'en' ? 'Manual Scheduling Errors' : 'Xếp lịch thủ công dễ lỗi',
      description:
        language === 'en'
          ? 'Athletes accidentally scheduled on two courts at the same time, uneven rest periods, court droughts, or bracket math mistakes when emergency changes happen.'
          : 'Trùng vận động viên cùng giờ, người chơi mệt vì thiếu thời gian nghỉ hồi sức, thiếu sân hoặc sai nhánh đấu khi có sự thay đổi vào phút chót.',
      tag: language === 'en' ? 'COURT DELAYS' : 'TRỄ GIỜ THI ĐẤU',
    },
    {
      icon: SlidersHorizontal,
      title: language === 'en' ? 'Inconsistent Local Rules' : 'Luật giải không đồng nhất',
      description:
        language === 'en'
          ? 'Each skill tier (A/B/C), category, and format has distinct seeding rules, tiebreakers, and playoff progression that standard generic tournament tools fail to support.'
          : 'Mỗi trình độ, mỗi nội dung thi đấu có cách ghép cặp, tính điểm chạm (11/15/21) và quy tắc vào vòng loại trực tiếp khác nhau, rất khó cấu hình bằng công cụ chung.',
      tag: language === 'en' ? 'BRACKET DISPUTES' : 'TRANH CÃI LUẬT',
    },
    {
      icon: MessageSquareWarning,
      title: language === 'en' ? 'Fragmented Information Chaos' : 'Thông tin bị phân tán',
      description:
        language === 'en'
          ? 'Schedules buried in spreadsheet files, scores lost in chat group threads, standings updated late on paper, leaving players and spectators repeatedly asking what court they are on.'
          : 'Lịch thi nằm ở file Excel, kết quả nằm trong nhóm chat Zalo, bảng xếp hạng cập nhật chậm và khó kiểm tra lại khiến ban tổ chức luôn quá tải giải đáp thắc mắc.',
      tag: language === 'en' ? 'ORGANIZER OVERLOAD' : 'QUÁ TẢI BAN TỔ CHỨC',
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-black uppercase tracking-widest text-[#087a46] bg-[#eff8f3] px-3.5 py-1.5 rounded-full border border-[#d6e8de]">
            {language === 'en' ? 'THE ORGANIZER BOTTLENECK' : 'ĐIỂM NGHẼN CỦA BAN TỔ CHỨC'}
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#073f2b] tracking-tight mt-4 mb-5 leading-tight">
            {language === 'en' ? (
              <>
                The more flexible your tournament,{' '}
                <span className="text-[#087a46]">the harder it is for Excel.</span>
              </>
            ) : (
              <>
                Giải đấu càng linh hoạt,{' '}
                <span className="text-[#087a46]">Excel càng khó theo kịp.</span>
              </>
            )}
          </h2>
          <p className="text-base sm:text-lg text-[#4c665d] leading-relaxed">
            {language === 'en'
              ? 'Organizing a pickleball tournament is more than recording points. The hardest challenge is converting real-world tournament rules into a smooth schedule without double-booking players or causing venue delays.'
              : 'Vấn đề không chỉ là nhập điểm số. Khó nhất là biến luật riêng của từng giải thành lịch thi đấu rõ ràng, không trùng người, bảo đảm thời gian hồi phục thể lực và dễ dàng điều hành.'}
          </p>
        </div>

        {/* 3 Pain Grid Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {painCards.map((card, idx) => {
            const Icon = card.icon;
            return (
              <div
                key={idx}
                className="group relative p-8 rounded-3xl bg-[#f7fbf8] border border-[#d6e8de] hover:border-[#087a46]/50 hover:shadow-[0_18px_40px_rgba(7,63,43,0.08)] transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-[#eff8f3] border border-[#d6e8de] flex items-center justify-center text-[#087a46] group-hover:bg-[#087a46] group-hover:text-white transition-colors mb-6 shadow-sm">
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="inline-block text-[10px] font-black uppercase tracking-wider text-[#075c39] bg-[#e5f8ed] px-2.5 py-0.5 rounded mb-3">
                    {card.tag}
                  </span>
                  <h3 className="text-xl font-bold text-[#073f2b] mb-3 tracking-tight">
                    {card.title}
                  </h3>
                  <p className="text-sm text-[#4c665d] leading-relaxed">
                    {card.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
