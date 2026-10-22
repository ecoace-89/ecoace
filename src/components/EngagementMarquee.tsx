import React from 'react';
import { Language } from '../types';

interface EngagementMarqueeProps {
  language: Language;
}

export const EngagementMarquee: React.FC<EngagementMarqueeProps> = ({ language }) => {
  const items = language === 'vi'
    ? ['Đăng ký vận động viên', 'Ghép cặp linh hoạt', 'Sinh lịch tự động', 'Điều phối sân', 'Cập nhật tỷ số', 'Xếp hạng trực tiếp', 'Lưu trữ sau giải']
    : ['Athlete registration', 'Flexible pairing', 'Auto scheduling', 'Court operations', 'Live scoring', 'Instant standings', 'Tournament archive'];
  const loop = [...items, ...items];

  return (
    <div className="marquee-shell" aria-label={language === 'vi' ? 'Các năng lực của EcoAce' : 'EcoAce capabilities'}>
      <div className="marquee-track">
        {loop.map((item, index) => (
          <span key={`${item}-${index}`} className="marquee-item" aria-hidden={index >= items.length}>
            <span className="marquee-dot" />
            {item}
          </span>
        ))}
      </div>
    </div>
  );
};
