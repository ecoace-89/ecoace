import React, { useRef } from 'react';
import { WORKFLOW_STEPS } from '../data/content';
import { Sliders, UserPlus, Calendar, Activity, Trophy, Check } from 'lucide-react';
import { Language } from '../types';
import { motion, useReducedMotion, useScroll, useSpring } from 'motion/react';

interface WorkflowSectionProps {
  language: Language;
}

const stepIcons: Record<string, React.FC<{ className?: string }>> = {
  Sliders,
  UserPlus,
  Calendar,
  Activity,
  Trophy,
};

export const WorkflowSection: React.FC<WorkflowSectionProps> = ({ language }) => {
  const reduceMotion = useReducedMotion();
  const timelineRef = useRef<HTMLDivElement>(null);
  // The connector between steps draws itself as the timeline scrolls through the viewport.
  const { scrollYProgress } = useScroll({ target: timelineRef, offset: ['start 85%', 'end 55%'] });
  const lineProgress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });
  return (
    <section id="workflow" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-xs font-black uppercase tracking-widest text-[#087a46] bg-[#eff8f3] px-3.5 py-1.5 rounded-full border border-[#d6e8de]">
            {language === 'en' ? 'ONE UNIFIED OPERATIONAL PIPELINE' : 'MỘT QUY TRÌNH XUYÊN SUỐT'}
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#073f2b] tracking-tight mt-4 mb-5 leading-tight">
            {language === 'en' ? (
              <>
                From roster registration to{' '}
                <span className="text-[#087a46]">the victory trophy podium.</span>
              </>
            ) : (
              <>
                Từ danh sách đăng ký đến{' '}
                <span className="text-[#087a46]">khoảnh khắc trao giải vinh quang.</span>
              </>
            )}
          </h2>
          <p className="text-base sm:text-lg text-[#4c665d] leading-relaxed">
            {language === 'en'
              ? 'Data flows in one continuous stream without manual re-entry. Directors, referees, and athletes know exactly what to do at each tournament milestone.'
              : 'Dữ liệu đi theo một luồng xuyên suốt, hạn chế tối đa việc nhập lại và giúp từng vai trò biết chính xác việc cần làm trong ngày hội thể thao.'}
          </p>
        </div>

        {/* 5-Step Desktop Timeline / Mobile Stack */}
        <div ref={timelineRef} className="relative">

          {/* Connecting line behind step nodes (desktop): faint track + line drawn on scroll */}
          <div className="hidden lg:block absolute top-7 left-[8%] right-[8%] h-[3px] rounded-full bg-[#d6e8de] z-0" />
          <motion.div
            aria-hidden="true"
            className="hidden lg:block absolute top-7 left-[8%] right-[8%] h-[3px] rounded-full origin-left bg-gradient-to-r from-[#087a46] via-[#00a85d] to-[#c9f45b] z-0"
            style={{ scaleX: reduceMotion ? 1 : lineProgress }}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 relative z-10">
            {WORKFLOW_STEPS.map((stepItem, idx) => {
              const Icon = stepIcons[stepItem.icon] || Sliders;
              return (
                <motion.div
                  key={stepItem.step}
                  initial={reduceMotion ? false : { opacity: 0, y: 36, scale: 0.96 }}
                  whileInView={reduceMotion ? {} : { opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{ duration: 0.55, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                  whileHover={reduceMotion ? {} : { y: -10, scale: 1.025 }}
                  className="workflow-card flex flex-col items-center text-center p-6 rounded-3xl bg-[#f7fbf8] border border-[#d6e8de] hover:border-[#087a46]/50 hover:shadow-[0_18px_44px_rgba(7,63,43,0.1)] transition-colors group"
                >
                  {/* Circular Step Badge with halo */}
                  <div className="relative mb-6">
                    <div className="w-14 h-14 rounded-full bg-white border-2 border-[#087a46] text-[#087a46] font-black text-lg flex items-center justify-center shadow-[0_0_0_8px_#eaf8f0] group-hover:bg-[#087a46] group-hover:text-white transition-all">
                      {stepItem.step}
                    </div>
                  </div>

                  {/* Step Title */}
                  <h3 className="text-lg font-black text-[#073f2b] tracking-tight mb-2">
                    {stepItem.title[language]}
                  </h3>

                  {/* Subtitle */}
                  <p className="text-xs font-semibold text-[#4c665d] mb-4">
                    {stepItem.subtitle[language]}
                  </p>

                  {/* Details Bullet List */}
                  <div className="mt-auto pt-3 border-t border-[#d6e8de]/70 w-full text-left space-y-2">
                    {stepItem.details[language].map((detail, dIdx) => (
                      <div key={dIdx} className="flex items-start gap-2 text-[11px] text-[#34584a] font-medium">
                        <Check className="w-3 h-3 text-[#087a46] flex-shrink-0 mt-0.5 stroke-[2.5]" />
                        <span>{detail}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
};
