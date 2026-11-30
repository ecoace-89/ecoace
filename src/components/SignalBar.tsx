import React from 'react';
import { Layers, Shuffle, Smartphone, UserCog } from 'lucide-react';
import { Language } from '../types';
import { AnimatedNumber } from './AnimatedNumber';

interface SignalBarProps {
  language: Language;
}

export const SignalBar: React.FC<SignalBarProps> = ({ language }) => {
  const signals = [
    {
      metric: '01',
      title: language === 'en' ? 'Unified Platform' : 'Nền tảng duy nhất',
      subtitle: language === 'en' ? 'From setup to championship trophies' : 'Từ cấu hình đến kết quả trao cúp',
      icon: Layers,
    },
    {
      metric: '06',
      title: language === 'en' ? 'Flexible Formats' : 'Kiểu ghép thể thức',
      subtitle: language === 'en' ? 'Fixed pairs, blind draw, rotating mixers' : 'Từ cặp sẵn đến cá nhân xoay cặp',
      icon: Shuffle,
    },
    {
      metric: '0',
      title: language === 'en' ? 'App Downloads' : 'Cài đặt rườm rà',
      subtitle: language === 'en' ? 'Instant web-first access on any smartphone' : 'Người xem mở trực tiếp bằng trình duyệt',
      icon: Smartphone,
    },
    {
      metric: '05',
      title: language === 'en' ? 'Staff Roles' : 'Vai trò phân quyền',
      subtitle: language === 'en' ? 'Admin, coordinator, referee, check-in, reports' : 'Quản trị, điều phối, trọng tài, check-in, báo cáo',
      icon: UserCog,
    },
  ];

  return (
    <div className="relative z-20 -mt-6 sm:-mt-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="bg-white border border-[#d6e8de] rounded-3xl shadow-[0_16px_44px_rgba(4,89,52,0.09)] overflow-hidden">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#d6e8de]">
          {signals.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="p-6 sm:p-7 flex items-center gap-4.5 hover:bg-[#eff8f3]/50 transition-colors"
              >
                <div className="w-12 h-12 rounded-2xl bg-[#eff8f3] border border-[#d6e8de] flex items-center justify-center flex-shrink-0 text-[#087a46]">
                  <Icon className="w-6 h-6" />
                </div>
                <div className="flex flex-col">
                  <div className="flex items-baseline gap-1.5">
                    <AnimatedNumber value={item.metric} className="text-2xl font-black text-[#087a46] tracking-tight tabular-nums" />
                    <span className="text-sm font-extrabold text-[#073f2b]">
                      {item.title}
                    </span>
                  </div>
                  <p className="text-xs font-medium text-[#4c665d] mt-0.5 leading-snug">
                    {item.subtitle}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
