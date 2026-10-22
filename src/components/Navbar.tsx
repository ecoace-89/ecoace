import React, { useState, useEffect } from 'react';
import { Menu, X, Globe, Trophy, ChevronRight, Phone } from 'lucide-react';
import { Language } from '../types';
import { EcoAceLogo } from './EcoAceLogo';

interface NavbarProps {
  language: Language;
  onSelectLanguage: (lang: Language) => void;
  onOpenContact: (source?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  language,
  onSelectLanguage,
  onOpenContact,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '#formats', label: language === 'vi' ? 'Thể thức' : 'Formats' },
    { href: '#workflow', label: language === 'vi' ? 'Quy trình' : 'Workflow' },
    { href: '#simulator', label: language === 'vi' ? 'Mô phỏng giải' : 'Live Simulator' },
    { href: '#features', label: language === 'vi' ? 'Tính năng' : 'Features' },
    { href: '#testimonials', label: language === 'vi' ? 'Đánh giá' : 'Testimonials' },
    { href: '#faq', label: language === 'vi' ? 'Hỏi đáp' : 'FAQ' },
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#f7fbf8]/95 backdrop-blur-md border-b border-[#d6e8de] shadow-[0_10px_30px_rgba(7,63,43,0.06)]'
          : 'bg-[#f7fbf8]/85 backdrop-blur-sm border-b border-[#d6e8de]/60'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Brand Logo with Official EcoAce Leaf-A Monogram and Wordmark */}
          <a
            href="#top"
            id="brand-logo"
            className="flex items-center group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#087a46] rounded-xl py-1 px-1 transition-transform hover:scale-[1.02]"
            aria-label="EcoAce Home"
          >
            <EcoAceLogo variant="full-horizontal" iconSize={42} />
          </a>

          {/* Desktop Nav Links */}
          <nav className="sibling-focus-nav hidden lg:flex items-center gap-7" aria-label="Main Navigation">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="text-sm font-semibold text-[#34584a] hover:text-[#087a46] transition-colors relative py-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#087a46] rounded"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right Action Area */}
          <div className="hidden sm:flex items-center gap-3">
            {/* Quick Hotline */}
            <a
              href="tel:0983397262"
              className="hidden xl:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold text-[#073f2b] hover:text-[#087a46] bg-[#eff8f3] border border-[#d6e8de] transition-colors shadow-sm"
              title="Gọi Hotline EcoAce: 0983.397.262"
            >
              <Phone className="w-3.5 h-3.5 text-[#087a46]" />
              <span>0983.397.262</span>
            </a>

            {/* Prominent Bilingual Switcher: Tiếng Việt (Default) / English */}
            <div
              id="top-language-switcher"
              className="flex items-center p-1 rounded-full bg-[#eff8f3] border border-[#d6e8de] shadow-inner"
              role="group"
              aria-label={language === 'vi' ? 'Chọn ngôn ngữ hiển thị' : 'Select language'}
            >
              <button
                type="button"
                id="btn-lang-vi"
                onClick={() => onSelectLanguage('vi')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition-all ${
                  language === 'vi'
                    ? 'bg-[#087a46] text-white shadow-sm'
                    : 'text-[#4c665d] hover:text-[#073f2b]'
                }`}
                aria-pressed={language === 'vi'}
                title="Xem giao diện Tiếng Việt"
              >
                <span className="text-xs" aria-hidden="true">🇻🇳</span>
                <span>Tiếng Việt</span>
              </button>
              <button
                type="button"
                id="btn-lang-en"
                onClick={() => onSelectLanguage('en')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition-all ${
                  language === 'en'
                    ? 'bg-[#087a46] text-white shadow-sm'
                    : 'text-[#4c665d] hover:text-[#073f2b]'
                }`}
                aria-pressed={language === 'en'}
                title="Switch to English"
              >
                <span className="text-xs" aria-hidden="true">🇬🇧</span>
                <span>English</span>
              </button>
            </div>

            {/* CTA Button */}
            <button
              id="nav-cta-btn"
              onClick={() => onOpenContact('navbar')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-[#087a46] to-[#075c39] hover:from-[#00a85d] hover:to-[#073f2b] shadow-[0_6px_20px_rgba(8,122,70,0.25)] hover:shadow-[0_8px_25px_rgba(8,122,70,0.35)] transition-all transform hover:-translate-y-0.5 active:translate-y-0"
            >
              <span>{language === 'vi' ? 'Đăng ký trải nghiệm' : 'Get Started'}</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Mobile top controls */}
          <div className="flex sm:hidden items-center gap-2">
            {/* Mobile language compact toggle */}
            <div className="flex items-center p-0.5 rounded-full bg-[#eff8f3] border border-[#d6e8de]">
              <button
                type="button"
                onClick={() => onSelectLanguage('vi')}
                className={`px-2.5 py-1 rounded-full text-[11px] font-black transition-all ${
                  language === 'vi' ? 'bg-[#087a46] text-white shadow-sm' : 'text-[#4c665d]'
                }`}
                title="Tiếng Việt"
              >
                VN
              </button>
              <button
                type="button"
                onClick={() => onSelectLanguage('en')}
                className={`px-2.5 py-1 rounded-full text-[11px] font-black transition-all ${
                  language === 'en' ? 'bg-[#087a46] text-white shadow-sm' : 'text-[#4c665d]'
                }`}
                title="English"
              >
                EN
              </button>
            </div>

            {/* Mobile menu trigger */}
            <button
              id="mobile-menu-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-[#073f2b] hover:bg-[#eff8f3] transition-colors"
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="sm:hidden border-b border-[#d6e8de] bg-white/98 backdrop-blur-xl px-4 pt-3 pb-6 space-y-3 shadow-xl animate-in slide-in-from-top-2 duration-200">
          {/* Language selector in mobile drawer */}
          <div className="p-3 rounded-2xl bg-[#f7fbf8] border border-[#d6e8de] flex items-center justify-between">
            <span className="text-xs font-bold text-[#4c665d] flex items-center gap-1.5">
              <Globe className="w-3.5 h-3.5 text-[#087a46]" />
              <span>{language === 'vi' ? 'Ngôn ngữ' : 'Language'}</span>
            </span>
            <div className="flex items-center p-0.5 rounded-full bg-white border border-[#d6e8de]">
              <button
                type="button"
                onClick={() => onSelectLanguage('vi')}
                className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${
                  language === 'vi' ? 'bg-[#087a46] text-white shadow-sm' : 'text-[#4c665d]'
                }`}
              >
                🇻🇳 Tiếng Việt
              </button>
              <button
                type="button"
                onClick={() => onSelectLanguage('en')}
                className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${
                  language === 'en' ? 'bg-[#087a46] text-white shadow-sm' : 'text-[#4c665d]'
                }`}
              >
                🇬🇧 English
              </button>
            </div>
          </div>

          <nav className="flex flex-col space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="px-4 py-2.5 rounded-xl text-base font-semibold text-[#102d23] hover:bg-[#eff8f3] hover:text-[#087a46] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="pt-2 border-t border-[#d6e8de] flex flex-col gap-2">
            <a
              href="tel:0983397262"
              className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-sm font-bold text-[#073f2b] bg-[#eff8f3] border border-[#d6e8de] hover:bg-[#e2f3e9] transition-colors"
            >
              <Phone className="w-4 h-4 text-[#087a46]" />
              <span>Hotline: 0983.397.262</span>
            </a>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenContact('mobile-menu');
              }}
              className="w-full flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-[#087a46] to-[#075c39] shadow-md"
            >
              <Trophy className="w-4 h-4 text-[#c9f45b]" />
              <span>{language === 'vi' ? 'Đăng ký tư vấn giải đấu' : 'Create Tournament / Demo'}</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
