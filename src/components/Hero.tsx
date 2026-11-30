import React from 'react';
import { ArrowRight, CheckCircle2, PlayCircle } from 'lucide-react';
import { Language } from '../types';
import { Typewriter } from './Typewriter';
import { PhoneFrame, SCREENS } from './DeviceFrames';

interface HeroProps {
  language: Language;
  onOpenContact: (source?: string) => void;
}

const TYPED_FORMATS = {
  vi: ['Ghép cặp theo trình độ', 'Cá nhân xoay cặp', 'Chia bảng → Loại trực tiếp', 'Ghép Nam / Nữ', 'Tỷ số trực tiếp trên điện thoại'],
  en: ['Skill-balanced pairing', 'Rotating partners', 'Groups → Knockout', 'Mixed doubles pairing', 'Live scores on any phone'],
};

export const Hero: React.FC<HeroProps> = ({ language, onOpenContact }) => {
  const vi = language === 'vi';
  const chips = vi
    ? ['Không cần cài app', 'Tỷ số realtime', '6 thể thức thi đấu']
    : ['No app to install', 'Real-time scores', '6 competition formats'];

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#f7fbf8] to-white">
      <div className="absolute -top-24 right-[-10%] h-[520px] w-[520px] rounded-full bg-[#00a85d]/10 blur-3xl pointer-events-none" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 pb-16 pt-10 sm:px-6 lg:grid-cols-[1fr_1.15fr] lg:px-8 lg:pb-24 lg:pt-16">
        {/* Copy */}
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-[#d6e8de] bg-white px-3 py-1 text-xs font-black uppercase tracking-wider text-[#087a46]">
            <span className="h-2 w-2 rounded-full bg-[#00a85d]" />
            {vi ? 'Phần mềm vận hành giải Pickleball' : 'Pickleball tournament software'}
          </span>

          <h1 className="mt-5 text-4xl font-black leading-[1.08] tracking-tight text-[#073f2b] sm:text-5xl lg:text-6xl">
            {vi ? 'Tạo giải nhanh,' : 'Create tournaments fast,'}{' '}
            <span className="bg-gradient-to-r from-[#087a46] via-[#00a85d] to-[#075c39] bg-clip-text text-transparent">
              {vi ? 'tranh cúp sớm.' : 'win trophies sooner.'}
            </span>
          </h1>

          <p className="mt-5 max-w-xl text-lg leading-relaxed text-[#4c665d]">
            {vi
              ? 'Đăng ký, ghép cặp, chia bảng, xếp lịch sân và tỷ số trực tiếp trong một app chạy ngay trên trình duyệt.'
              : 'Registration, pairing, groups, court scheduling and live scores in one app that runs in the browser.'}
          </p>

          <p className="mt-4 flex min-h-[1.75rem] flex-wrap items-baseline gap-x-2 text-base font-bold text-[#073f2b] sm:text-lg">
            <span className="font-semibold text-[#4c665d]">{vi ? 'Có sẵn:' : 'Built-in:'}</span>
            <Typewriter key={language} phrases={TYPED_FORMATS[language]} className="text-[#087a46]" />
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <button
              id="hero-primary-cta"
              type="button"
              onClick={() => onOpenContact('hero-primary')}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#087a46] to-[#075c39] px-7 text-base font-extrabold text-white shadow-[0_12px_30px_rgba(8,122,70,0.28)] transition hover:-translate-y-0.5"
            >
              {vi ? 'Đăng ký dùng thử' : 'Request a demo'}
              <ArrowRight className="h-5 w-5 text-[#c9f45b]" />
            </button>
            <a
              href="#how"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-[#d6e8de] bg-white px-7 text-base font-bold text-[#073f2b] transition hover:border-[#087a46]"
            >
              <PlayCircle className="h-5 w-5 text-[#087a46]" />
              {vi ? 'Xem app hoạt động' : 'See the app'}
            </a>
          </div>

          <ul className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold text-[#4c665d]">
            {chips.map((chip) => (
              <li key={chip} className="flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-[#00a85d]" />
                {chip}
              </li>
            ))}
          </ul>
        </div>

        {/* Real app screens */}
        <div className="relative mx-auto flex w-full max-w-[520px] items-end justify-center gap-4 sm:gap-6">
          <PhoneFrame
            {...SCREENS.publicResults}
            eager
            alt={vi ? 'Trang khán giả xem tỷ số trực tiếp' : 'Spectator live score page'}
            className="w-[44%] max-w-[230px] -rotate-3 translate-y-6"
          />
          <PhoneFrame
            {...SCREENS.referee}
            eager
            alt={vi ? 'Màn hình chấm điểm của trọng tài trên điện thoại' : 'Referee scoring screen on a phone'}
            className="w-[48%] max-w-[250px] rotate-2"
          />
        </div>
      </div>
    </section>
  );
};
