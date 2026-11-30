import React, { useState } from 'react';
import { Trophy, ArrowRight, Play, CheckCircle2, Sparkles, RefreshCw, Zap, Shield, Users } from 'lucide-react';
import { Language } from '../types';
import { EcoAceLogo } from './EcoAceLogo';
import { Typewriter } from './Typewriter';

const TYPED_FORMATS = {
  vi: ['Ghép cặp theo trình độ', 'Cá nhân xoay cặp', 'Chia bảng → Loại trực tiếp', 'Ghép Nam / Nữ', 'Tỷ số trực tiếp trên điện thoại'],
  en: ['Skill-balanced pairing', 'Rotating partners', 'Groups → Knockout', 'Mixed doubles pairing', 'Live scores on any phone'],
};

interface HeroProps {
  language: Language;
  onOpenContact: (source?: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ language, onOpenContact }) => {
  // Interactive live court score simulation in hero card
  const [court1Score, setCourt1Score] = useState({ teamA: 9, teamB: 7 });
  const [isSimulating, setIsSimulating] = useState(false);

  const simulateNextPoint = () => {
    setIsSimulating(true);
    setTimeout(() => {
      setCourt1Score((prev) => {
        if (prev.teamA >= 11 || prev.teamB >= 11) {
          return { teamA: 2, teamB: 1 };
        }
        return { ...prev, teamA: prev.teamA + 1 };
      });
      setIsSimulating(false);
    }, 300);
  };

  return (
    <section
      className="hero-cinematic relative overflow-hidden pt-8 pb-16 lg:pt-14 lg:pb-24 bg-gradient-to-b from-[#fbfefc] to-[#f1f9f5]"
      onPointerMove={(event) => {
        const bounds = event.currentTarget.getBoundingClientRect();
        event.currentTarget.style.setProperty('--pointer-x', `${event.clientX - bounds.left}px`);
        event.currentTarget.style.setProperty('--pointer-y', `${event.clientY - bounds.top}px`);
      }}
    >
      {/* Decorative background ambient glows and court lines */}
      <div className="absolute top-10 right-[-10%] w-[500px] h-[500px] rounded-full bg-[#00a85d]/10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[-5%] w-[450px] h-[450px] rounded-full bg-[#c9f45b]/15 blur-3xl pointer-events-none" />
      
      {/* Pickleball subtle court line watermark */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.035] bg-[radial-gradient(#073f2b_1px,transparent_1px)] [background-size:24px_24px]" />

      <div className="hero-media-reveal" aria-hidden="true">
        <img src="/ecoace-court-hero.webp" alt="" width="1920" height="1080" fetchPriority="high" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Core Value Propositions */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            {/* Value Proposition Badge */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-[#bfe8d1] bg-[#eaf9f1] text-[#075c39] text-xs font-extrabold uppercase tracking-wider mb-6 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-[#00a85d] animate-pulse shadow-[0_0_8px_rgba(0,168,93,0.8)]" />
              <span>
                {language === 'en'
                  ? 'Specialized Pickleball Tournament Operating System'
                  : 'Chuyên sâu vận hành giải Pickleball'}
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="hero-heading text-4xl sm:text-5xl lg:text-6xl font-black text-[#073f2b] tracking-tight leading-[1.08] mb-5">
              {language === 'en' ? (
                <>
                  Create Tournaments Fast,{' '}
                  <span className="bg-gradient-to-r from-[#087a46] via-[#00a85d] to-[#075c39] bg-clip-text text-transparent">
                    Win Trophies Sooner.
                  </span>
                </>
              ) : (
                <>
                  Tạo giải nhanh,{' '}
                  <span className="bg-gradient-to-r from-[#087a46] via-[#00a85d] to-[#075c39] bg-clip-text text-transparent">
                    tranh cúp sớm.
                  </span>
                </>
              )}
            </h1>

            {/* Typed list of what EcoAce handles (headline stays static for SEO) */}
            <p className="mb-5 flex min-h-[1.75rem] flex-wrap items-baseline gap-x-2 text-base sm:text-lg font-bold text-[#073f2b]">
              <span className="text-[#4c665d] font-semibold">{language === 'en' ? 'Built-in:' : 'Có sẵn:'}</span>
              <Typewriter key={language} phrases={TYPED_FORMATS[language]} className="text-[#087a46]" />
            </p>

            {/* Sub-headline / Copy */}
            <p className="text-lg sm:text-xl text-[#4c665d] leading-relaxed max-w-2xl mb-8 font-normal">
              {language === 'en'
                ? 'The modern platform built for tournament directors, clubs, and corporate organizers. Setup custom brackets, auto-schedule courts without conflicts, and broadcast live scores — all in one clear operational stream.'
                : 'EcoAce giúp ban tổ chức thiết lập nội dung thi, ghép cặp, sinh lịch, điều phối sân và công bố kết quả trực tiếp — tất cả trong một luồng vận hành rõ ràng, không lo trùng giờ hay rối loạn.'}
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto mb-10">
              <button
                id="hero-primary-cta"
                onClick={() => onOpenContact('hero-primary')}
                className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl font-extrabold text-base text-white bg-gradient-to-r from-[#087a46] to-[#075c39] hover:from-[#00a85d] hover:to-[#073f2b] shadow-[0_12px_30px_rgba(8,122,70,0.28)] hover:shadow-[0_16px_36px_rgba(8,122,70,0.38)] transition-all transform hover:-translate-y-0.5 active:translate-y-0"
              >
                <span>{language === 'en' ? 'Create Tournament / Demo' : 'Đăng ký trải nghiệm giải'}</span>
                <ArrowRight className="w-5 h-5 text-[#c9f45b]" />
              </button>

              <a
                href="#formats"
                className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl font-bold text-base text-[#073f2b] bg-white border border-[#d6e8de] hover:bg-[#eff8f3] hover:border-[#087a46] shadow-sm transition-all"
              >
                <Play className="w-4 h-4 text-[#087a46] fill-[#087a46]" />
                <span>{language === 'en' ? 'Explore 6 Formats' : 'Xem các thể thức thi đấu'}</span>
              </a>
            </div>

            {/* Proof Row Badges */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-6 pt-4 border-t border-[#d6e8de]/80 w-full text-xs sm:text-sm font-semibold text-[#456759]">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#087a46] flex-shrink-0" />
                <span>{language === 'en' ? 'Zero app download required' : 'Không cần cài đặt app'}</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#087a46] flex-shrink-0" />
                <span>{language === 'en' ? 'Role-based access permissions' : 'Phân quyền rõ theo vai trò'}</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#087a46] flex-shrink-0" />
                <span>{language === 'en' ? 'Data preserved after event' : 'Dữ liệu lưu trữ tập trung'}</span>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive 3D Live Tournament Center Mockup */}
          <div className="lg:col-span-5 relative mt-4 lg:mt-0">
            {/* Radiant Lime Glow */}
            <div className="absolute -right-6 -bottom-6 w-72 h-72 rounded-full bg-[#c9f45b]/35 blur-[50px] pointer-events-none" />
            
            {/* Main Product Card */}
            <div className="hero-product-card relative rounded-[28px] bg-white/95 border border-[#a9d3bc]/70 p-5 sm:p-6 shadow-[0_24px_70px_rgba(4,89,52,0.14)] backdrop-blur-sm transition-transform hover:scale-[1.01]">
              
              {/* Product Top Header */}
              <div className="flex items-center justify-between pb-4 border-b border-[#eff8f3]">
                <div className="flex items-center gap-2">
                  <EcoAceLogo variant="icon-only" iconSize={22} />
                  <span className="font-extrabold text-sm text-[#073f2b] tracking-tight">
                    EcoAce · Live Center
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold text-[#087043] bg-[#e5f8ed] px-2.5 py-1 rounded-full">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#087043] animate-ping" />
                  {language === 'en' ? 'LIVE TOURNAMENT' : 'ĐANG DIỄN RA'}
                </span>
              </div>

              {/* Tournament Metrics Row */}
              <div className="grid grid-cols-3 gap-2.5 my-4">
                <div className="bg-[#eff8f3] border border-[#e0eee6] rounded-2xl p-3 text-center">
                  <small className="block text-[10px] font-bold text-[#71877e] uppercase tracking-wider mb-0.5">
                    {language === 'en' ? 'Athletes' : 'Vận động viên'}
                  </small>
                  <strong className="text-xl sm:text-2xl font-black text-[#073f2b]">48</strong>
                </div>
                <div className="bg-[#eff8f3] border border-[#e0eee6] rounded-2xl p-3 text-center">
                  <small className="block text-[10px] font-bold text-[#71877e] uppercase tracking-wider mb-0.5">
                    {language === 'en' ? 'Matches' : 'Trận đấu'}
                  </small>
                  <strong className="text-xl sm:text-2xl font-black text-[#073f2b]">76</strong>
                </div>
                <div className="bg-[#eff8f3] border border-[#e0eee6] rounded-2xl p-3 text-center">
                  <small className="block text-[10px] font-bold text-[#71877e] uppercase tracking-wider mb-0.5">
                    {language === 'en' ? 'Active Courts' : 'Sân thi đấu'}
                  </small>
                  <strong className="text-xl sm:text-2xl font-black text-[#087a46]">08</strong>
                </div>
              </div>

              {/* Active Court Center Panel */}
              <div className="rounded-2xl p-4 bg-gradient-to-br from-[#075c39] to-[#073f2b] text-white shadow-inner">
                <div className="flex items-center justify-between text-xs font-black tracking-wider uppercase mb-3 text-[#c9f45b]">
                  <span className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#c9f45b]" />
                    {language === 'en' ? 'Court 01 · Semifinals' : 'Sân 01 · Bán kết'}
                  </span>
                  <span className="bg-white/10 px-2 py-0.5 rounded text-[10px] text-white/90">
                    {language === 'en' ? 'Men’s 3.5' : 'Đôi Nam 3.5'}
                  </span>
                </div>

                {/* Match Score Row 1 - Interactive Simulation */}
                <div className="bg-white/10 border border-white/15 rounded-xl p-2.5 mb-2 flex items-center justify-between transition-all">
                  <div className="flex flex-col">
                    <span className="text-xs font-bold text-white">Minh Anh &amp; Hoang Nam</span>
                    <span className="text-[10px] text-[#bed7cc]">{language === 'en' ? 'Serving · Side Out' : 'Giao bóng'}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-lg font-black text-[#c9f45b] px-2 py-0.5 bg-black/20 rounded-md min-w-[32px] text-center">
                      {court1Score.teamA}
                    </span>
                  </div>
                </div>

                {/* Match Score Row 2 */}
                <div className="bg-white/10 border border-white/15 rounded-xl p-2.5 mb-3 flex items-center justify-between">
                  <div className="flex flex-col">
                    <span className="text-xs font-bold text-white">Thu Ha &amp; Duc Long</span>
                    <span className="text-[10px] text-[#bed7cc]">{language === 'en' ? 'Receiving' : 'Đỡ bóng'}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-lg font-black text-white px-2 py-0.5 bg-black/20 rounded-md min-w-[32px] text-center">
                      {court1Score.teamB}
                    </span>
                  </div>
                </div>

                {/* Simulated Point Trigger Button */}
                <div className="flex items-center justify-between pt-1 text-[11px]">
                  <span className="text-white/70 text-[10px]">
                    {language === 'en' ? 'Scorekeeper mode enabled' : 'Chế độ trọng tài trực tiếp'}
                  </span>
                  <button
                    onClick={simulateNextPoint}
                    disabled={isSimulating}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#c9f45b] hover:bg-[#d8f87e] text-[#073f2b] font-extrabold text-[10px] transition-transform active:scale-95 shadow-sm"
                    title="Click to simulate point update"
                  >
                    <RefreshCw className={`w-3 h-3 ${isSimulating ? 'animate-spin' : ''}`} />
                    <span>{language === 'en' ? '+1 Point Test' : '+1 Điểm test'}</span>
                  </button>
                </div>
              </div>

              {/* Next Match on Deck Preview */}
              <div className="mt-3 p-2.5 rounded-xl bg-[#eff8f3] border border-[#d6e8de] flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-black uppercase text-[#087a46] bg-white px-2 py-0.5 rounded border border-[#d6e8de]">
                    {language === 'en' ? 'NEXT' : 'TIẾP THEO'}
                  </span>
                  <span className="font-semibold text-[#102d23] truncate max-w-[180px]">
                    Khanh Linh / Quang Huy vs Tuan Kiet / Bao Chau
                  </span>
                </div>
                <span className="text-[11px] font-bold text-[#4c665d] whitespace-nowrap">
                  {language === 'en' ? 'Court 03' : 'Sân 03'}
                </span>
              </div>

              {/* Floating Pill A: Real-time update */}
              <div className="hidden sm:flex absolute -right-6 top-16 bg-white border border-[#d6e8de] rounded-2xl py-2 px-3.5 shadow-[0_14px_36px_rgba(3,70,40,0.18)] items-center gap-2.5 z-20">
                <div className="w-8 h-8 rounded-xl bg-[#e5f8ed] flex items-center justify-center text-[#087a46]">
                  <Zap className="w-4 h-4" />
                </div>
                <div>
                  <small className="block text-[9px] uppercase font-bold text-[#71877e] leading-none">
                    {language === 'en' ? 'Scoring Sync' : 'Đồng bộ kết quả'}
                  </small>
                  <strong className="text-xs font-black text-[#087a46]">
                    {language === 'en' ? 'Live updates' : 'Cập nhật trực tiếp'}
                  </strong>
                </div>
              </div>

              {/* Floating Pill B: 1-Stream Scheduler */}
              <div className="hidden sm:flex absolute -left-6 bottom-8 bg-white border border-[#d6e8de] rounded-2xl py-2 px-3.5 shadow-[0_14px_36px_rgba(3,70,40,0.18)] items-center gap-2.5 z-20">
                <div className="w-8 h-8 rounded-xl bg-[#e5f8ed] flex items-center justify-center text-[#087a46]">
                  <Trophy className="w-4 h-4 text-[#075c39]" />
                </div>
                <div>
                  <small className="block text-[9px] uppercase font-bold text-[#71877e] leading-none">
                    {language === 'en' ? 'Tournament Flow' : 'Xếp lịch giải'}
                  </small>
                  <strong className="text-xs font-black text-[#073f2b]">
                    {language === 'en' ? 'Zero Overlaps' : 'Một luồng chuẩn'}
                  </strong>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
