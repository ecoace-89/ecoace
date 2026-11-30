import React, { useState } from 'react';
import { Send, CheckCircle2, Sparkles, Calendar, Phone, Mail, User, Building, Trophy, Clock, MapPin } from 'lucide-react';
import { Language, DemoFormData } from '../types';
import { submitLead } from '../lib/leads';
import { CutReveal } from './effects';

interface ContactSectionProps {
  language: Language;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ language }) => {
  const [formData, setFormData] = useState<DemoFormData>({
    fullName: '',
    phone: '',
    email: '',
    organization: '',
    tournamentType: '',
    estimatedPlayers: '32-64',
    tournamentDate: '',
    notes: '',
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError('');

    const contactFallback = language === 'vi'
      ? 'Thông tin bạn nhập vẫn được giữ nguyên. Vui lòng thử lại, hoặc gọi/Zalo 0983.397.262, hoặc email support.ecoace@gmail.com.'
      : 'What you typed is kept. Please try again, or call/Zalo 0983.397.262, or email support.ecoace@gmail.com.';
    const englishByCode: Record<string, string> = {
      INVALID_NAME: 'Please enter your full name (2–120 characters).',
      INVALID_PHONE: 'Please check the phone number format.',
      INVALID_EMAIL: 'Please check the email format.',
      RATE_LIMITED: 'You have sent this several times. EcoAce will contact you shortly.',
    };
    try {
      // Only confirm once Supabase has actually stored the lead.
      const result = await submitLead(formData, language);
      if (result.ok) {
        setIsSubmitted(true);
      } else if (result.code && result.code in englishByCode) {
        // Validation or rate-limit message the visitor can act on.
        setSubmitError(language === 'vi' ? result.message || contactFallback : englishByCode[result.code]);
      } else {
        setSubmitError(`${language === 'vi' ? 'Chưa gửi được thông tin.' : 'We could not send your details.'} ${contactFallback}`);
      }
    } catch {
      setSubmitError(`${language === 'vi' ? 'Chưa gửi được thông tin.' : 'We could not send your details.'} ${contactFallback}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setIsSubmitted(false);
    setFormData({
      fullName: '',
      phone: '',
      email: '',
      organization: '',
      tournamentType: '',
      estimatedPlayers: '32-64',
      tournamentDate: '',
      notes: '',
    });
  };

  return (
    <section id="contact" className="py-24 bg-[#eff8f3] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main CTA Container with authentic Forest Green Gradient as in ecoace.io.vn */}
        <div className="rounded-[36px] bg-gradient-to-br from-[#075c39] to-[#073f2b] p-8 sm:p-12 lg:p-16 text-white shadow-[0_24px_70px_rgba(4,89,52,0.18)] relative overflow-hidden">
          
          {/* Subtle lime glow orb */}
          <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-[#c9f45b]/15 blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center relative z-10">
            
            {/* Left Copy (6 Cols) */}
            <div className="lg:col-span-6 flex flex-col">
              <span className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-[#c9f45b] mb-4">
                <Sparkles className="w-4 h-4" />
                {language === 'en' ? 'START WITH ECOACE' : 'BẮT ĐẦU CÙNG ECOACE'}
              </span>

              <h2 className="text-[30px] leading-[1.15] sm:text-4xl lg:text-[44px] font-black tracking-tight text-balance text-white mb-5"><CutReveal>
                {language === 'en' ? (
                  <>
                    Try EcoAce{' '}
                    <span className="text-[#c9f45b]">for your tournament.</span>
                  </>
                ) : (
                  <>
                    Dùng thử EcoAce{' '}
                    <span className="block text-[#c9f45b]">cho giải của bạn.</span>
                  </>
                )}</CutReveal>
              </h2>

              <p className="text-base sm:text-lg text-[#d9eee4] leading-relaxed mb-8">
                {language === 'en'
                  ? 'Leave your name and phone. We will help you set up the first tournament.'
                  : 'Để lại tên và số điện thoại, EcoAce sẽ giúp bạn dựng giải đầu tiên.'}
              </p>

              {/* Perks List */}
              <div className="space-y-3.5 text-sm text-[#e8f7ee]">
                <div className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-[#c9f45b] text-[#073f2b] flex items-center justify-center font-bold text-xs">
                    ✓
                  </div>
                  <span>{language === 'en' ? 'Complimentary bracket structure review' : 'Miễn phí tư vấn cấu hình nhánh đấu'}</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-[#c9f45b] text-[#073f2b] flex items-center justify-center font-bold text-xs">
                    ✓
                  </div>
                  <span>{language === 'en' ? 'Instant test tournament link for your team' : 'Cung cấp trang giải thử nghiệm ngay trong ngày'}</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-[#c9f45b] text-[#073f2b] flex items-center justify-center font-bold text-xs">
                    ✓
                  </div>
                  <span>{language === 'en' ? 'Direct support from pickleball directors' : 'Hỗ trợ trực tiếp từ đội ngũ chuyên môn'}</span>
                </div>
              </div>

              {/* Direct hotline, location & email */}
              <div className="mt-10 pt-6 border-t border-white/15 flex flex-wrap items-center gap-y-3 gap-x-6 text-xs text-[#bed7cc]">
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-[#c9f45b] flex-shrink-0" />
                  <span>
                    Hotline:{' '}
                    <a href="tel:0983397262" className="text-white hover:text-[#c9f45b] font-bold underline decoration-dotted">
                      0983.397.262
                    </a>
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#c9f45b] flex-shrink-0" />
                  <span>{language === 'vi' ? 'Địa chỉ' : 'Location'}: Ecopark - Văn Giang - Hưng Yên</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-[#c9f45b] flex-shrink-0" />
                  <a href="mailto:support.ecoace@gmail.com" className="hover:text-white transition-colors">support.ecoace@gmail.com</a>
                </div>
              </div>
            </div>

            {/* Right: Interactive Form (6 Cols) */}
            <div className="lg:col-span-6">
              <div className="bg-white rounded-3xl p-6 sm:p-8 text-[#102d23] shadow-2xl border border-white/20">
                
                {isSubmitted ? (
                  <div className="py-8 text-center flex flex-col items-center">
                    <div className="w-16 h-16 rounded-full bg-[#dff5e8] text-[#087a46] flex items-center justify-center mb-5 animate-bounce">
                      <CheckCircle2 className="w-10 h-10 stroke-[2.5]" />
                    </div>
                    <h3 className="text-2xl font-black text-[#073f2b] mb-2">
                      {language === 'en' ? 'Tournament Request Received!' : 'Đã ghi nhận thông tin thành công!'}
                    </h3>
                    <p className="text-sm text-[#4c665d] max-w-sm mb-6 leading-relaxed">
                      {language === 'en'
                        ? `Thank you ${formData.fullName || 'Organizer'}! EcoAce will call you at ${formData.phone} soon to set up your tournament.`
                        : `Cảm ơn ${formData.fullName || 'bạn'}! EcoAce sẽ gọi lại cho bạn qua số ${formData.phone} sớm nhất để cùng cấu hình giải.`}
                    </p>
                    <button
                      onClick={handleReset}
                      className="px-6 py-2.5 rounded-xl bg-[#eff8f3] text-[#087a46] text-xs font-bold hover:bg-[#d6e8de] transition-colors"
                    >
                      {language === 'en' ? 'Submit another request' : 'Gửi yêu cầu giải đấu khác'}
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Name */}
                      <div>
                        <label htmlFor="contact-fullName" className="block text-xs font-black uppercase text-[#073f2b] mb-1.5">
                          {language === 'en' ? 'Full Name' : 'Họ và tên'} <span className="text-red-500">*</span>
                        </label>
                        <div className="relative">
                          <input
                            id="contact-fullName"
                            name="fullName"
                            autoComplete="name"
                            type="text"
                            required
                            placeholder={language === 'en' ? 'e.g. David Nguyen' : 'Nhập họ và tên của bạn'}
                            value={formData.fullName}
                            onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                            className="w-full px-3.5 py-2.5 rounded-xl border border-[#d6e8de] bg-[#fbfdfc] text-sm text-[#102d23] focus:outline-none focus:border-[#087a46] focus:ring-2 focus:ring-[#087a46]/20 transition-all"
                          />
                        </div>
                      </div>

                      {/* Phone */}
                      <div>
                        <label htmlFor="contact-phone" className="block text-xs font-black uppercase text-[#073f2b] mb-1.5">
                          {language === 'en' ? 'Phone Number' : 'Số điện thoại'} <span className="text-red-500">*</span>
                        </label>
                        <input
                          id="contact-phone"
                          name="phone"
                          autoComplete="tel"
                          type="tel"
                          required
                          placeholder={language === 'en' ? '0901 234 567' : 'Nhập số điện thoại'}
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-[#d6e8de] bg-[#fbfdfc] text-sm text-[#102d23] focus:outline-none focus:border-[#087a46] focus:ring-2 focus:ring-[#087a46]/20 transition-all"
                        />
                      </div>
                    </div>

                    <div>
                      {/* Organization / Club */}
                      <div>
                        <label htmlFor="contact-organization" className="block text-xs font-black uppercase text-[#073f2b] mb-1.5">
                          {language === 'en' ? 'Club / Company' : 'Câu lạc bộ / Doanh nghiệp'}
                        </label>
                        <input
                          id="contact-organization"
                          name="organization"
                          autoComplete="organization"
                          type="text"
                          placeholder={language === 'en' ? 'e.g. Apex Pickleball Club' : 'Tên đơn vị tổ chức'}
                          value={formData.organization}
                          onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-[#d6e8de] bg-[#fbfdfc] text-sm text-[#102d23] focus:outline-none focus:border-[#087a46] focus:ring-2 focus:ring-[#087a46]/20 transition-all"
                        />
                      </div>
                    </div>

                    {/* Scale */}
                    <div>
                      <div>
                        <label htmlFor="contact-estimatedPlayers" className="block text-xs font-black uppercase text-[#073f2b] mb-1.5">
                          {language === 'en' ? 'Estimated Players' : 'Quy mô VĐV dự kiến'}
                        </label>
                        <select
                          id="contact-estimatedPlayers"
                          name="estimatedPlayers"
                          value={formData.estimatedPlayers}
                          onChange={(e) => setFormData({ ...formData, estimatedPlayers: e.target.value })}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-[#d6e8de] bg-[#fbfdfc] text-sm text-[#102d23] focus:outline-none focus:border-[#087a46] focus:ring-2 focus:ring-[#087a46]/20 transition-all"
                        >
                          <option value="16-32">16 – 32 {language === 'en' ? 'Players (2-4 Courts)' : 'VĐV (2-4 Sân)'}</option>
                          <option value="32-64">32 – 64 {language === 'en' ? 'Players (4-6 Courts)' : 'VĐV (4-6 Sân)'}</option>
                          <option value="64-128">64 – 128 {language === 'en' ? 'Players (8+ Courts)' : 'VĐV (8+ Sân)'}</option>
                          <option value="128+">128+ {language === 'en' ? 'Players (Major Event)' : 'VĐV (Đại hội thể thao)'}</option>
                        </select>
                      </div>

                    </div>

                    {/* Submit Button */}
                    <div className="pt-2">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full py-3.5 px-6 rounded-xl font-extrabold text-sm text-white bg-gradient-to-r from-[#087a46] to-[#075c39] hover:from-[#00a85d] hover:to-[#073f2b] shadow-[0_8px_25px_rgba(8,122,70,0.25)] hover:shadow-[0_12px_30px_rgba(8,122,70,0.35)] transition-all flex items-center justify-center gap-2 transform active:scale-98"
                      >
                        {isSubmitting ? (
                          <span>{language === 'en' ? 'Processing...' : 'Đang xử lý...'}</span>
                        ) : (
                          <>
                            <span>{language === 'en' ? 'Request Tournament Demo' : 'Gửi đăng ký trải nghiệm EcoAce'}</span>
                            <Send className="w-4 h-4 text-[#c9f45b]" />
                          </>
                        )}
                      </button>
                    </div>

                    {submitError && (
                      <p role="alert" className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-xs font-semibold text-red-700">
                        {submitError}
                      </p>
                    )}

                    <p className="text-center text-[11px] text-[#71877e] pt-1">
                      {language === 'en'
                        ? 'Your details are only used by EcoAce to contact you about your tournament.'
                        : 'Thông tin chỉ dùng để EcoAce liên hệ tư vấn giải đấu của bạn.'}{' '}<a href="/chinh-sach-bao-mat/" className="underline underline-offset-2 hover:text-[#087a46]">{language === 'en' ? 'Privacy policy' : 'Chính sách bảo mật'}</a>
                    </p>

                  </form>
                )}

              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
