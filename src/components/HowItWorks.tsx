import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from 'motion/react';
import { Language } from '../types';
import { CutReveal } from './effects';
import { PhoneFrame, SCREENS } from './DeviceFrames';

interface HowItWorksProps {
  language: Language;
}

const STEPS = [
  {
    screen: SCREENS.overview,
    vi: { title: 'Tạo giải', text: 'Khai báo nội dung, sân, luật và mở link đăng ký.' },
    en: { title: 'Set up', text: 'Add divisions, courts and rules, then open registration.' },
  },
  {
    screen: SCREENS.grouping,
    vi: { title: 'Chia bảng', text: 'Ghép cặp và chia bảng tự động, khóa nhánh khi đã duyệt.' },
    en: { title: 'Draw groups', text: 'Auto pairing and group draw, lock the bracket once approved.' },
  },
  {
    screen: SCREENS.schedule,
    vi: { title: 'Xếp lịch', text: 'Lịch theo từng sân, không trùng người, có giờ nghỉ.' },
    en: { title: 'Schedule', text: 'Court-by-court schedule, no double-booking, rest built in.' },
  },
  {
    screen: SCREENS.results,
    vi: { title: 'Kết quả', text: 'Tỷ số và bảng xếp hạng cập nhật ngay khi trọng tài bấm điểm.' },
    en: { title: 'Results', text: 'Scores and standings update the moment a referee scores.' },
  },
];

const AUTO_ADVANCE_MS = 4500;

export const HowItWorks: React.FC<HowItWorksProps> = ({ language }) => {
  const reduceMotion = useReducedMotion();
  const [active, setActive] = useState(0);
  const [userPicked, setUserPicked] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);
  // Vertical connector between the steps draws itself as the list scrolls into view.
  const { scrollYProgress } = useScroll({ target: listRef, offset: ['start 85%', 'end 45%'] });
  const lineProgress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  // Walk through the steps until the visitor picks one themselves.
  useEffect(() => {
    if (reduceMotion || userPicked) return undefined;
    const timer = window.setInterval(() => setActive((i) => (i + 1) % STEPS.length), AUTO_ADVANCE_MS);
    return () => window.clearInterval(timer);
  }, [reduceMotion, userPicked]);

  const pick = (index: number) => {
    setUserPicked(true);
    setActive(index);
  };
  const step = STEPS[active];

  return (
    <section id="how" className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-[30px] leading-[1.15] sm:text-4xl lg:text-[44px] font-black tracking-tight text-balance text-[#073f2b]"><CutReveal>
            {language === 'vi' ? 'Cả giải đấu trong 4 bước' : 'A whole tournament in 4 steps'}</CutReveal>
          </h2>
          <p className="mt-3 text-base text-[#4c665d] sm:text-lg">
            {language === 'vi' ? 'Ảnh chụp từ app thật trên điện thoại.' : 'Real screenshots of the app on a phone.'}
          </p>
        </div>

        <div className="mt-10 grid items-center gap-10 lg:grid-cols-[1fr_auto] lg:gap-16">
          {/* Steps */}
          <div ref={listRef} className="relative">
            <div className="absolute bottom-6 left-5 top-6 hidden w-[3px] rounded-full bg-[#d6e8de] lg:block" />
            <motion.div
              aria-hidden="true"
              className="absolute bottom-6 left-5 top-6 hidden w-[3px] origin-top rounded-full bg-gradient-to-b from-[#087a46] via-[#00a85d] to-[#c9f45b] lg:block"
              style={{ scaleY: reduceMotion ? 1 : lineProgress }}
            />
            <div role="tablist" aria-label={language === 'vi' ? 'Các bước' : 'Steps'} className="relative grid grid-cols-2 gap-3 lg:grid-cols-1 lg:gap-4">
              {STEPS.map((item, index) => {
                const copy = item[language];
                const selected = index === active;
                return (
                  <button
                    key={copy.title}
                    role="tab"
                    type="button"
                    aria-selected={selected}
                    aria-controls="how-panel"
                    onClick={() => pick(index)}
                    className={`flex items-center gap-3 rounded-2xl p-3 text-left transition lg:items-start lg:gap-4 lg:p-4 ${selected ? 'bg-[#eff8f3] ring-1 ring-[#bfe3cf]' : 'bg-[#f7fbf8] hover:bg-[#eff8f3]'}`}
                  >
                    <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 text-sm font-black transition ${selected ? 'border-[#087a46] bg-[#087a46] text-white shadow-[0_0_0_6px_#eaf8f0]' : 'border-[#d6e8de] bg-white text-[#087a46]'}`}>
                      {index + 1}
                    </span>
                    <span className="min-w-0">
                      <span className={`block text-base font-black ${selected ? 'text-[#073f2b]' : 'text-[#4c665d]'}`}>{copy.title}</span>
                      <span className="mt-1 hidden text-base leading-snug text-[#4c665d] lg:block">{copy.text}</span>
                    </span>
                  </button>
                );
              })}
            </div>
            <p className="mt-4 text-center text-sm font-semibold text-[#4c665d] lg:hidden">{step[language].text}</p>
          </div>

          {/* Phone */}
          <div id="how-panel" role="tabpanel" className="mx-auto w-[68%] max-w-[300px] sm:w-[300px]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={active}
                initial={reduceMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? { opacity: 1 } : { opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
              >
                <PhoneFrame {...step.screen} alt={`EcoAce · ${step[language].title}`} />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};
