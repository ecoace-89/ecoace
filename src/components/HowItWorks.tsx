import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from 'motion/react';
import { Language } from '../types';
import { BrowserFrame, SCREENS } from './DeviceFrames';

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
    screen: SCREENS.operations,
    vi: { title: 'Điều hành', text: 'Check-in VĐV, gọi trận, phân công trọng tài theo sân.' },
    en: { title: 'Run the day', text: 'Check in players, call matches, assign referees per court.' },
  },
  {
    screen: SCREENS.results,
    vi: { title: 'Kết quả', text: 'Tỷ số và bảng xếp hạng cập nhật ngay khi trọng tài bấm điểm.' },
    en: { title: 'Results', text: 'Scores and standings update the moment a referee scores.' },
  },
];

const AUTO_ADVANCE_MS = 5000;

export const HowItWorks: React.FC<HowItWorksProps> = ({ language }) => {
  const reduceMotion = useReducedMotion();
  const [active, setActive] = useState(0);
  const [userPicked, setUserPicked] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start 80%', 'start 20%'] });
  const lineProgress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  // Gently walk through the steps until the visitor picks one themselves.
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
    <section id="how" ref={sectionRef} className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-black tracking-tight text-[#073f2b] sm:text-4xl">
            {language === 'vi' ? 'Cả giải đấu trong 4 bước' : 'A whole tournament in 4 steps'}
          </h2>
          <p className="mt-3 text-base text-[#4c665d] sm:text-lg">
            {language === 'vi' ? 'Ảnh chụp từ app thật, không phải hình minh họa.' : 'Real app screenshots, not mock-ups.'}
          </p>
        </div>

        {/* Step tabs with a connector drawn on scroll */}
        <div className="relative mt-10">
          <div className="absolute left-[12%] right-[12%] top-5 hidden h-[3px] rounded-full bg-[#d6e8de] md:block" />
          <motion.div
            aria-hidden="true"
            className="absolute left-[12%] right-[12%] top-5 hidden h-[3px] origin-left rounded-full bg-gradient-to-r from-[#087a46] via-[#00a85d] to-[#c9f45b] md:block"
            style={{ scaleX: reduceMotion ? 1 : lineProgress }}
          />
          <div role="tablist" aria-label={language === 'vi' ? 'Các bước' : 'Steps'} className="relative grid grid-cols-2 gap-3 md:grid-cols-4">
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
                  className={`flex flex-col items-center rounded-2xl p-3 text-center transition md:bg-transparent ${selected ? 'bg-[#eff8f3]' : 'bg-[#f7fbf8]'}`}
                >
                  <span className={`flex h-10 w-10 items-center justify-center rounded-full border-2 text-sm font-black transition ${selected ? 'border-[#087a46] bg-[#087a46] text-white shadow-[0_0_0_6px_#eaf8f0]' : 'border-[#d6e8de] bg-white text-[#087a46]'}`}>
                    {index + 1}
                  </span>
                  <span className={`mt-2 text-sm font-black sm:text-base ${selected ? 'text-[#073f2b]' : 'text-[#4c665d]'}`}>{copy.title}</span>
                  <span className="mt-1 hidden text-xs leading-snug text-[#4c665d] md:block">{copy.text}</span>
                </button>
              );
            })}
          </div>
        </div>

        <p className="mt-5 text-center text-sm font-semibold text-[#4c665d] md:hidden">{step[language].text}</p>

        <div id="how-panel" role="tabpanel" className="mx-auto mt-8 max-w-5xl">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={active}
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
              transition={{ duration: 0.3 }}
            >
              <BrowserFrame {...step.screen} cropOnMobile alt={`EcoAce · ${step[language].title}`} />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
