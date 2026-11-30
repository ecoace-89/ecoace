import React from 'react';
import { CalendarX, SlidersHorizontal, MessageSquareWarning, CheckCircle2 } from 'lucide-react';
import { Language } from '../types';
import { CutReveal, Highlight } from './effects';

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
    <section id="pain" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-black uppercase tracking-widest text-[#087a46] bg-[#eff8f3] px-3.5 py-1.5 rounded-full border border-[#d6e8de]">
            {language === 'en' ? 'THE ORGANIZER BOTTLENECK' : 'ĐIỂM NGHẼN CỦA BAN TỔ CHỨC'}
          </span>
          <h2 className="text-[30px] leading-[1.15] sm:text-4xl lg:text-[44px] font-black tracking-tight text-balance text-[#073f2b] mt-4 mb-5"><CutReveal>
            {language === 'en' ? (
              <>
                The more flexible your tournament,{' '}
                <span className="text-[#087a46]">the harder it is for Excel.</span>
              </>
            ) : (
              <>
                Giải đấu càng linh hoạt,{' '}
                <span className="block text-[#087a46]"><Highlight tone="soft">Excel càng khó theo kịp.</Highlight></span>
              </>
            )}</CutReveal>
          </h2>
        </div>

        {/* Stacking cards: each problem sticks, the next one slides over it while scrolling. */}
        <div className="mx-auto max-w-5xl space-y-6 md:space-y-10">
          {painCards.map((card, idx) => {
            const Icon = card.icon;
            return (
              <article
                key={idx}
                className="sticky grid overflow-hidden rounded-3xl border border-[#d6e8de] bg-white shadow-[0_18px_50px_rgba(7,63,43,0.12)] md:grid-cols-2"
                style={{ top: `${88 + idx * 20}px` }}
              >
                <div className="flex flex-col p-6 sm:p-8">
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#d6e8de] bg-[#eff8f3] text-[#087a46]">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="text-xs font-black uppercase tracking-wider text-[#075c39]">
                      {String(idx + 1).padStart(2, '0')} · {card.tag}
                    </span>
                  </div>
                  <h3 className="mt-5 text-xl font-black tracking-tight text-[#073f2b] sm:text-2xl">{card.title}</h3>
                  <p className="mt-3 text-base leading-relaxed text-[#4c665d]">{card.description}</p>
                </div>
                <div className="flex flex-col bg-gradient-to-br from-[#073f2b] to-[#075c39] p-6 text-white sm:p-8">
                  <span className="inline-flex items-center gap-1.5 self-start rounded-md bg-[#c9f45b] px-2.5 py-1 text-xs font-black uppercase tracking-wider text-[#073f2b]">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    {language === 'en' ? 'How EcoAce solves it' : 'EcoAce giải quyết'}
                  </span>
                  <p className="mt-4 text-base leading-relaxed text-[#d9eee4] sm:text-lg">{card.solution}</p>
                </div>
              </article>
            );
          })}
        </div>

      </div>
    </section>
  );
};
