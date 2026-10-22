import React, { useState } from 'react';
import { CalendarCheck, Mail, MessageCircle, Phone, X } from 'lucide-react';
import { Language } from '../types';

interface QuickActionsProps {
  language: Language;
  onOpenContact: (source?: string) => void;
}

export const QuickActions: React.FC<QuickActionsProps> = ({ language, onOpenContact }) => {
  const [open, setOpen] = useState(false);

  return (
    <div className="quick-actions hidden sm:flex">
      <div className={`quick-actions__menu ${open ? 'is-open' : ''}`} aria-hidden={!open}>
        <a href="tel:0983397262" className="quick-action" tabIndex={open ? 0 : -1}>
          <Phone className="w-4 h-4" />
          <span>{language === 'vi' ? 'Gọi tư vấn' : 'Call us'}</span>
        </a>
        <a href="mailto:support.ecoace@gmail.com" className="quick-action" tabIndex={open ? 0 : -1}>
          <Mail className="w-4 h-4" />
          <span>Email</span>
        </a>
        <button
          type="button"
          className="quick-action"
          tabIndex={open ? 0 : -1}
          onClick={() => {
            setOpen(false);
            onOpenContact('speed-dial');
          }}
        >
          <CalendarCheck className="w-4 h-4" />
          <span>{language === 'vi' ? 'Đặt lịch demo' : 'Book a demo'}</span>
        </button>
      </div>
      <button
        type="button"
        className="quick-actions__trigger"
        aria-expanded={open}
        aria-label={language === 'vi' ? 'Mở liên hệ nhanh' : 'Open quick contact'}
        onClick={() => setOpen((value) => !value)}
      >
        {open ? <X className="w-5 h-5" /> : <MessageCircle className="w-5 h-5" />}
      </button>
    </div>
  );
};
