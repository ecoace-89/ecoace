import React, { useState } from 'react';
import { CalendarX, SlidersHorizontal, MessageSquareWarning, ArrowRight, RotateCcw, CheckCircle2 } from 'lucide-react';
import { Language } from '../types';

interface PainPointsProps {
  language: Language;
}

export const PainPoints: React.FC<PainPointsProps> = ({ language }) => {
  // Cards flip only on an explicit button press, so the state is predictable for mouse, touch and keyboard.
  const [flipped, setFlipped] = useState<Record<number, boolean>>({});
  const toggle = (idx: number) => setFlipped((current) => ({ ...current, [idx]: !current[idx] }));
  const painCards = [
    {
      icon: CalendarX,
      title: language === 'en' ? 'Manual Scheduling Errors' : 'Xếp lịch thủ công dễ lỗi',
      description:
        language === 'en'
          ? 'Athletes accidentally scheduled on two courts at the same time, uneven rest periods, court droughts, or bracket math mistakes when emergency changes happen.'
          : 'Trùng vận động viên cùng giờ, người chơi mệt vì thiếu thời gian nghỉ hồi sức, thiếu sân hoặc sai nhánh đấu khi có sự thay đổi vào phút chót.',
      tag: language === 'en' ? 'COURT DELAYS' : 'TRỄ GIỜ THI ĐẤU',
      solution:
        language === 'en'
          ? 'Auto-scheduling that never double-books a player, adds rest time between matches, skips court breaks and adds travel time when a player changes court.'
          : 'Sinh lịch tự động không để một VĐV đánh hai trận cùng lúc, tự chèn thời gian nghỉ giữa các trận, tránh giờ nghỉ của sân và cộng thời gian di chuyển khi đổi sân.',
    },
    {
      icon: SlidersHorizontal,
      title: language === 'en' ? 'Inconsistent Local Rules' : 'Luật giải không đồng nhất',
      description:
        language === 'en'
          ? 'Each skill tier (A/B/C), category, and format has distinct seeding rules, tiebreakers, and playoff progression that standard generic tournament tools fail to support.'
          : 'Mỗi trình độ, mỗi nội dung thi đấu có cách ghép cặp, tính điểm chạm (11/15/21) và quy tắc vào vòng loại trực tiếp khác nhau, rất khó cấu hình bằng công cụ chung.',
      tag: language === 'en' ? 'BRACKET DISPUTES' : 'TRANH CÃI LUẬT',
      solution:
        language === 'en'
          ? 'Rules per division: 11/15/21 points, win-by-two and point caps, groups to knockout, double elimination and custom qualifiers per group.'
          : 'Mỗi nội dung một bộ luật riêng: chạm 11/15/21, cách 2 điểm, điểm trần, chia bảng → loại trực tiếp, nhánh thắng – thua và suất đi tiếp tùy chỉnh từng bảng.',
    },
    {
      icon: MessageSquareWarning,
      title: language === 'en' ? 'Fragmented Information Chaos' : 'Thông tin bị phân tán',
      description:
        language === 'en'
          ? 'Schedules buried in spreadsheet files, scores lost in chat group threads, standings updated late on paper, leaving players and spectators repeatedly asking what court they are on.'
          : 'Lịch thi nằm ở file Excel, kết quả nằm trong nhóm chat Zalo, bảng xếp hạng cập nhật chậm và khó kiểm tra lại khiến ban tổ chức luôn quá tải giải đáp thắc mắc.',
      tag: language === 'en' ? 'ORGANIZER OVERLOAD' : 'QUÁ TẢI BAN TỔ CHỨC',
      solution:
        language === 'en'
          ? 'One public link for schedule, live scores, standings and podium. Players find their own matches by name or phone, no app to install.'
          : 'Một đường link công khai cho lịch, tỷ số trực tiếp, bảng xếp hạng và vinh danh. VĐV tự tra trận của mình bằng tên hoặc SĐT, không cần cài app.',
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
              <div key={idx} className="flip-card" data-flipped={flipped[idx] ? 'true' : 'false'}>
                <div className="flip-card-inner h-full">
                  {/* Front: the problem */}
                  <div
                    className="flip-face group relative p-8 rounded-3xl bg-[#f7fbf8] border border-[#d6e8de] flex flex-col justify-between"
                    aria-hidden={flipped[idx] ? 'true' : undefined}
                  >
                    <div>
                      <div className="w-12 h-12 rounded-2xl bg-[#eff8f3] border border-[#d6e8de] flex items-center justify-center text-[#087a46] mb-6 shadow-sm">
                        <Icon className="w-6 h-6" />
                      </div>
                      <span className="inline-block text-[11px] font-black uppercase tracking-wider text-[#075c39] bg-[#e5f8ed] px-2.5 py-0.5 rounded mb-3">
                        {card.tag}
                      </span>
                      <h3 className="text-xl font-bold text-[#073f2b] mb-3 tracking-tight">
                        {card.title}
                      </h3>
                      <p className="text-sm text-[#4c665d] leading-relaxed">
                        {card.description}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggle(idx)}
                      tabIndex={flipped[idx] ? -1 : 0}
                      aria-expanded={!!flipped[idx]}
                      className="mt-6 inline-flex min-h-11 items-center gap-2 self-start rounded-xl bg-white border border-[#d6e8de] px-4 text-sm font-bold text-[#087a46] hover:border-[#087a46]"
                    >
                      {language === 'en' ? 'See how EcoAce solves it' : 'Xem EcoAce giải quyết'}
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Back: how EcoAce solves it */}
                  <div
                    className="flip-face flip-back relative p-8 rounded-3xl bg-gradient-to-br from-[#073f2b] to-[#075c39] text-white border border-[#087a46] flex flex-col justify-between"
                    aria-hidden={flipped[idx] ? undefined : 'true'}
                  >
                    <div>
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-black uppercase tracking-wider text-[#073f2b] bg-[#c9f45b] px-2.5 py-1 rounded mb-4">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        {language === 'en' ? 'EcoAce solution' : 'EcoAce giải quyết'}
                      </span>
                      <h3 className="text-xl font-bold mb-3 tracking-tight">{card.title}</h3>
                      <p className="text-sm text-[#d9eee4] leading-relaxed">{card.solution}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggle(idx)}
                      tabIndex={flipped[idx] ? 0 : -1}
                      className="mt-6 inline-flex min-h-11 items-center gap-2 self-start rounded-xl bg-white/10 border border-white/20 px-4 text-sm font-bold text-white hover:bg-white/15"
                    >
                      <RotateCcw className="w-4 h-4" />
                      {language === 'en' ? 'Back to the problem' : 'Xem lại vấn đề'}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
