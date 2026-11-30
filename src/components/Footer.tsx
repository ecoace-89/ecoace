import React, { useEffect, useState } from 'react';
import { Trophy, ArrowRight, Mail, Phone, Globe, Shield, Heart } from 'lucide-react';
import { Language } from '../types';
import { EcoAceLogo } from './EcoAceLogo';

interface FooterProps {
  language: Language;
  onOpenContact: (source?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ language, onOpenContact }) => {
  // The sticky mobile CTA appears only after the hero (which has its own CTA)
  // has scrolled away, and hides again once the contact form is on screen.
  const [showSticky, setShowSticky] = useState(false);
  useEffect(() => {
    const update = () => {
      const contact = document.getElementById('contact');
      const contactVisible = contact ? contact.getBoundingClientRect().top < window.innerHeight : false;
      setShowSticky(window.scrollY > window.innerHeight * 0.9 && !contactVisible);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <footer className="bg-white border-t border-[#d6e8de] pt-16 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 mb-12">
            
            {/* Brand column (5 cols) */}
            <div className="md:col-span-5 flex flex-col">
              <a href="#top" className="inline-flex items-center mb-4 transition-transform hover:scale-[1.02]">
                <EcoAceLogo variant="full-horizontal" iconSize={38} />
              </a>

              <p className="text-sm text-[#4c665d] leading-relaxed max-w-sm mb-6">
                {language === 'en'
                  ? 'Flexible, automated pickleball tournament software for enterprises, clubs, and organizers. Create tournaments fast, win trophies sooner.'
                  : 'Phần mềm tổ chức giải Pickleball linh hoạt cho doanh nghiệp, câu lạc bộ và cộng đồng. Tạo giải nhanh - Tranh cúp sớm.'}
              </p>

              <div className="text-xs text-[#71877e] space-y-1.5">
                <div>Domain: <a href="https://ecoace.io.vn/" target="_blank" rel="noreferrer" className="text-[#087a46] hover:underline font-semibold">ecoace.io.vn</a></div>
                <div>{language === 'vi' ? 'Địa chỉ' : 'Location'}: <span className="font-semibold text-[#102d23]">Ecopark - Văn Giang - Hưng Yên</span></div>
                <div>Hotline: <a href="tel:0983397262" className="text-[#087a46] hover:underline font-bold">0983.397.262</a></div>
                <div>Email: <a href="mailto:support.ecoace@gmail.com" className="text-[#087a46] hover:underline font-semibold">support.ecoace@gmail.com</a></div>
              </div>
            </div>

            {/* Column 2: Solutions (3 cols) */}
            <div className="md:col-span-3">
              <h4 className="text-xs font-black uppercase tracking-wider text-[#073f2b] mb-4">
                {language === 'en' ? 'Solutions' : 'Giải pháp'}
              </h4>
              <ul className="space-y-2.5 text-sm text-[#4c665d]">
                <li>
                  <a
                    href="#formats"
                    onClick={(e) => handleNavClick(e, '#formats')}
                    className="hover:text-[#087a46] transition-colors"
                  >
                    {language === 'en' ? '6 Tournament Formats' : 'Thể thức thi đấu'}
                  </a>
                </li>
                <li>
                  <a
                    href="#workflow"
                    onClick={(e) => handleNavClick(e, '#workflow')}
                    className="hover:text-[#087a46] transition-colors"
                  >
                    {language === 'en' ? '5-Step Operations' : 'Quy trình vận hành'}
                  </a>
                </li>
                <li>
                  <a
                    href="#simulator"
                    onClick={(e) => handleNavClick(e, '#simulator')}
                    className="hover:text-[#087a46] transition-colors"
                  >
                    {language === 'en' ? 'Live Tournament Simulator' : 'Mô phỏng giải đấu'}
                  </a>
                </li>
                <li>
                  <a
                    href="#features"
                    onClick={(e) => handleNavClick(e, '#features')}
                    className="hover:text-[#087a46] transition-colors"
                  >
                    {language === 'en' ? 'Operations Suite' : 'Tính năng cốt lõi'}
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 3: Support & Contact (4 cols) */}
            <div className="md:col-span-4">
              <h4 className="text-xs font-black uppercase tracking-wider text-[#073f2b] mb-4">
                {language === 'en' ? 'Support & Inquiries' : 'Hỗ trợ & Đăng ký'}
              </h4>
              <ul className="space-y-2.5 text-sm text-[#4c665d] mb-6">
                <li>
                  <a
                    href="#faq"
                    onClick={(e) => handleNavClick(e, '#faq')}
                    className="hover:text-[#087a46] transition-colors"
                  >
                    {language === 'en' ? 'Frequently Asked Questions' : 'Câu hỏi thường gặp'}
                  </a>
                </li>
                <li>
                  <button
                    onClick={() => onOpenContact('footer-link')}
                    className="hover:text-[#087a46] transition-colors text-left"
                  >
                    {language === 'en' ? 'Schedule Free Onboarding' : 'Đăng ký tư vấn cấu hình'}
                  </button>
                </li>
                <li>
                  <span className="text-xs text-[#71877e]">
                    Hotline: <a href="tel:0983397262" className="text-[#073f2b] font-bold hover:underline">0983.397.262</a>
                  </span>
                </li>
              </ul>

              <div className="p-3.5 rounded-xl bg-[#eff8f3] border border-[#d6e8de] text-xs text-[#075c39] font-medium flex items-center gap-2">
                <Shield className="w-4 h-4 text-[#087a46] flex-shrink-0" />
                <span>
                  {language === 'en'
                    ? '100% Web-based · High security · Permanent archive'
                    : '100% chạy trên web · Không cần cài app'}
                </span>
              </div>
            </div>

          </div>

          {/* Copyright & Disclaimer */}
          <div className="pt-8 border-t border-[#d6e8de] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#60746b]">
            <p>
              © {new Date().getFullYear()} EcoAce. {language === 'en' ? 'Pickleball Tournament Management Software.' : 'Phần mềm tổ chức giải Pickleball.'}
            </p>
            <div className="flex items-center gap-4">
              <span>Privacy Policy</span>
              <span>•</span>
              <span>Terms of Service</span>
              <span>•</span>
              <span className="text-[#087a46] font-semibold">ecoace.io.vn</span>
            </div>
          </div>

        </div>
      </footer>

      {/* Floating Mobile Sticky CTA Bar (Authentic to ecoace.io.vn) */}
      <div
        className={`sm:hidden fixed bottom-3 left-3 right-3 z-40 transition-all duration-300 ${showSticky ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-6 opacity-0'}`}
        aria-hidden={showSticky ? undefined : 'true'}
      >
        <div className="bg-white/95 backdrop-blur-md border border-[#d6e8de] rounded-2xl p-2.5 shadow-[0_12px_36px_rgba(4,89,52,0.22)]">
          <button
            onClick={() => onOpenContact('mobile-floating-bar')}
            tabIndex={showSticky ? 0 : -1}
            className="w-full py-3.5 px-4 rounded-xl font-extrabold text-sm text-white bg-gradient-to-r from-[#087a46] to-[#075c39] shadow-md flex items-center justify-center gap-2 active:scale-98"
          >
            <span>{language === 'en' ? 'Register Tournament Demo' : 'Đăng ký trải nghiệm giải'}</span>
            <ArrowRight className="w-4 h-4 text-[#c9f45b]" />
          </button>
        </div>
      </div>
    </>
  );
};
