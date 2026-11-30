import React from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react';
import { ArrowRight, PlayCircle } from 'lucide-react';
import { Language } from '../types';
import { PhoneFrame, SCREENS } from './DeviceFrames';
import { Highlight, Marquee, NumberTicker, TextRotate } from './effects';

interface HeroProps {
  language: Language;
  onOpenContact: (source?: string) => void;
}

const FORMATS = {
  vi: ['Ghép cặp theo trình độ', 'Cá nhân xoay cặp', 'Vòng bảng → Loại trực tiếp', 'Ghép Nam / Nữ', 'Tỷ số trực tiếp'],
  en: ['Skill-balanced pairing', 'Rotating partners', 'Groups → Knockout', 'Mixed doubles', 'Live scores'],
};

const STRIP = {
  vi: ['Đăng ký online', 'Ghép cặp tự động', 'Chia bảng & khóa nhánh', 'Xếp lịch theo sân', 'Check-in VĐV', 'Bấm điểm đúng luật', 'Bảng xếp hạng tự động', 'Ảnh vinh danh'],
  en: ['Online registration', 'Auto pairing', 'Group draw & lock', 'Court scheduling', 'Player check-in', 'Rule-aware scoring', 'Live standings', 'Award images'],
};

export const Hero: React.FC<HeroProps> = ({ language, onOpenContact }) => {
  const vi = language === 'vi';
  const reduce = useReducedMotion();

  // Phones drift slightly toward the pointer (desktop mouse only).
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 80, damping: 20 });
  const sy = useSpring(py, { stiffness: 80, damping: 20 });
  const backX = useTransform(sx, (v) => v * -14);
  const backY = useTransform(sy, (v) => v * -10);
  const frontX = useTransform(sx, (v) => v * 22);
  const frontY = useTransform(sy, (v) => v * 16);
  const onMove = (event: React.PointerEvent<HTMLElement>) => {
    if (reduce || event.pointerType !== 'mouse') return;
    const rect = event.currentTarget.getBoundingClientRect();
    px.set((event.clientX - rect.left) / rect.width - 0.5);
    py.set((event.clientY - rect.top) / rect.height - 0.5);
  };
  const onLeave = () => {
    px.set(0);
    py.set(0);
  };

  const stats = vi
    ? [{ value: 6, label: 'thể thức thi đấu' }, { value: 4, label: 'vai trò dùng chung' }, { value: 0, label: 'ứng dụng phải cài' }]
    : [{ value: 6, label: 'competition formats' }, { value: 4, label: 'roles, one app' }, { value: 0, label: 'apps to install' }];

  return (
    <section
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className="relative overflow-hidden bg-gradient-to-b from-[#f7fbf8] to-white"
    >
      <div className="pointer-events-none absolute -top-24 right-[-10%] h-[520px] w-[520px] rounded-full bg-[#00a85d]/10 blur-3xl" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 pb-10 pt-8 sm:px-6 lg:grid-cols-[1fr_1.1fr] lg:gap-12 lg:px-8 lg:pb-16 lg:pt-16">
        {/* Copy */}
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-[#d6e8de] bg-white px-3 py-1 text-xs font-black uppercase tracking-wider text-[#087a46]">
            <span className="h-2 w-2 rounded-full bg-[#00a85d]" />
            {vi ? 'Phần mềm vận hành giải Pickleball' : 'Pickleball tournament software'}
          </span>

          <h1 className="mt-5 text-[40px] font-black leading-[1.05] tracking-tight text-[#073f2b] sm:text-6xl lg:text-[64px]">
            <span className="block">{vi ? 'Tạo giải nhanh,' : 'Create tournaments fast,'}</span>
            <span className="block text-[#087a46]">
              <Highlight>{vi ? 'tranh cúp sớm.' : 'win trophies sooner.'}</Highlight>
            </span>
          </h1>

          <p className="mt-5 max-w-xl text-pretty text-lg leading-relaxed text-[#4c665d] sm:text-xl">
            {vi
              ? 'Từ đăng ký đến trao cúp, ban tổ chức điều hành cả giải trên một chiếc điện thoại.'
              : 'From sign-up to trophy, organisers run the whole tournament from one phone.'}
          </p>

          <p className="mt-4 flex min-h-[1.75rem] flex-wrap items-baseline gap-x-2 text-base font-bold text-[#073f2b] sm:text-lg">
            <span className="font-semibold text-[#4c665d]">{vi ? 'Có sẵn:' : 'Built-in:'}</span>
            <TextRotate key={language} phrases={FORMATS[language]} className="text-[#087a46]" />
          </p>

          <div className="mt-7 grid grid-cols-2 gap-3 sm:flex">
            <button
              id="hero-primary-cta"
              type="button"
              onClick={() => onOpenContact('hero-primary')}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#087a46] to-[#075c39] px-3 text-[15px] whitespace-nowrap font-extrabold text-white shadow-[0_12px_30px_rgba(8,122,70,0.28)] transition hover:-translate-y-0.5 sm:px-7 sm:text-base"
            >
              {vi ? 'Đăng ký dùng thử' : 'Request a demo'}
              <ArrowRight className="hidden h-5 w-5 shrink-0 text-[#c9f45b] sm:block" />
            </button>
            <a
              href="#how"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-[#d6e8de] bg-white px-3 text-[15px] whitespace-nowrap font-bold text-[#073f2b] transition hover:border-[#087a46] sm:px-7 sm:text-base"
            >
              <PlayCircle className="h-5 w-5 shrink-0 text-[#087a46]" />
              {vi ? 'Xem app chạy' : 'See the app'}
            </a>
          </div>

          <dl className="mt-7 grid max-w-md grid-cols-3 divide-x divide-[#d6e8de] rounded-2xl border border-[#d6e8de] bg-white/70 py-3">
            {stats.map((stat) => (
              <div key={stat.label} className="px-3 text-center">
                <dt className="sr-only">{stat.label}</dt>
                <dd className="text-2xl font-black text-[#073f2b] sm:text-3xl">
                  <NumberTicker value={stat.value} />
                </dd>
                <dd aria-hidden="true" className="text-xs font-semibold leading-tight text-[#4c665d] sm:text-sm">{stat.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Real app screens with pointer parallax */}
        <div className="relative mx-auto flex w-full max-w-[520px] items-end justify-center gap-4 sm:gap-6">
          <motion.div style={{ x: backX, y: backY }} className="w-[44%] max-w-[230px]">
            <PhoneFrame
              {...SCREENS.publicResults}
              eager
              alt={vi ? 'Trang khán giả xem tỷ số trực tiếp' : 'Spectator live score page'}
              className="-rotate-3 translate-y-6"
            />
          </motion.div>
          <motion.div style={{ x: frontX, y: frontY }} className="w-[48%] max-w-[250px]">
            <PhoneFrame
              {...SCREENS.referee}
              eager
              alt={vi ? 'Màn hình chấm điểm của trọng tài trên điện thoại' : 'Referee scoring screen on a phone'}
              className="rotate-2"
            />
          </motion.div>
        </div>
      </div>

      <Marquee
        className="border-y border-[#e3ece7] bg-white/60 py-3"
        items={STRIP[language].map((label) => (
          <span className="inline-flex items-center gap-3 px-3 text-sm font-extrabold uppercase tracking-wider text-[#073f2b]">
            <span className="h-2 w-2 rounded-full bg-[#c9f45b] shadow-[0_0_0_4px_rgba(201,244,91,0.25)]" />
            {label}
          </span>
        ))}
      />
    </section>
  );
};
