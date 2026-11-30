import React from 'react';
import { Gavel, CalendarClock, Trophy, Radio } from 'lucide-react';
import { Language } from '../types';
import { CutReveal } from './effects';
import { PhoneFrame, SCREENS } from './DeviceFrames';

interface RoleScreensProps {
  language: Language;
}

const ROLES = [
  {
    icon: Radio,
    screen: SCREENS.operations,
    vi: { who: 'Ban tổ chức', text: 'Điều phối sân, check-in VĐV, gọi trận theo lịch.' },
    en: { who: 'Organisers', text: 'Run courts, check players in, call matches on time.' },
  },
  {
    icon: Gavel,
    screen: SCREENS.referee,
    vi: { who: 'Trọng tài', text: 'Bấm điểm, đổi giao bóng đúng luật, chốt kết quả.' },
    en: { who: 'Referees', text: 'Score points, follow serve rules, confirm the result.' },
  },
  {
    icon: CalendarClock,
    screen: SCREENS.athlete,
    vi: { who: 'Vận động viên', text: 'Tra trận của mình theo tên, biết sân và giờ.' },
    en: { who: 'Players', text: 'Find your matches by name, with court and time.' },
  },
  {
    icon: Trophy,
    screen: SCREENS.publicResults,
    vi: { who: 'Khán giả', text: 'Xem tỷ số trực tiếp và bảng xếp hạng.' },
    en: { who: 'Spectators', text: 'Follow live scores and standings.' },
  },
];

// Mouse-only tilt, shared look with .tilt-card in index.css.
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
  event.currentTarget.style.setProperty('--tilt-x', '0deg');
  event.currentTarget.style.setProperty('--tilt-y', '0deg');
};

export const RoleScreens: React.FC<RoleScreensProps> = ({ language }) => (
  <section id="roles" className="relative overflow-hidden bg-[#073f2b] py-20 text-white lg:py-24">
    <div className="absolute bottom-0 left-0 h-[480px] w-[480px] rounded-full bg-[#c9f45b]/10 blur-[120px] pointer-events-none" />
    <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="text-[30px] leading-[1.15] sm:text-4xl lg:text-[44px] font-black tracking-tight text-balance"><CutReveal>
          {language === 'vi' ? (
            <>Mỗi người một màn hình,{' '}<span className="block text-[#c9f45b]">ngay trên điện thoại</span></>
          ) : (
            <>Everyone gets their own screen, <span className="text-[#c9f45b]">right on their phone</span></>
          )}</CutReveal>
        </h2>
        <p className="mt-3 text-base text-[#bed7cc] sm:text-lg">
          {language === 'vi' ? 'Mở link là dùng, không cần cài app.' : 'Open the link and go, nothing to install.'}
        </p>
      </div>

      <div className="mx-auto mt-12 grid max-w-6xl grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4 lg:gap-6">
        {ROLES.map((role) => {
          const Icon = role.icon;
          const copy = role[language];
          return (
            <div key={copy.who} className="text-center">
              <div
                onPointerMove={handleTilt}
                onPointerLeave={resetTilt}
                className="tilt-card relative mx-auto w-full max-w-[250px] rounded-[2rem]"
              >
                <PhoneFrame {...role.screen} alt={`EcoAce · ${copy.who}`} />
              </div>
              <h3 className="mt-5 inline-flex items-center gap-2 text-lg font-black sm:text-xl">
                <Icon className="h-5 w-5 text-[#c9f45b]" />
                {copy.who}
              </h3>
              <p className="mx-auto mt-1.5 max-w-[16rem] text-sm leading-relaxed text-[#d9eee4] sm:text-base">{copy.text}</p>
            </div>
          );
        })}
      </div>
    </div>
  </section>
);
