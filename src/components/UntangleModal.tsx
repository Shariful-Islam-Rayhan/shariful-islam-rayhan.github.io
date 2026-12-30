import React, { useState } from 'react';
import { X, ArrowUpRight, MessageCircle } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface UntangleModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const UntangleModal: React.FC<UntangleModalProps> = ({ isOpen, onClose }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  if (!isOpen) return null;

  const handleWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Hi Shariful, I'm ${name || 'a visitor'} (${email || 'no email'}). ${message || "Let's discuss a project."}`;
    window.open(
      `https://wa.me/971521246594?text=${encodeURIComponent(text)}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  return (
    <div
      className="fixed inset-0 z-[320] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Contact Shariful Islam Rayhan"
    >
      <div
        className="w-full max-w-lg bg-[#050505] text-[#f1eee6] border border-[#f1eee6]/25 p-6 sm:p-8 relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close contact dialog"
          className="absolute top-5 right-5 text-[#aaa79f] hover:text-[#ff3b12] transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="font-mono-meta text-[11px] uppercase tracking-[0.16em] text-[#ff3b12]">
          THREAD UNTANGLED
        </div>
        <h3 className="font-display text-3xl sm:text-4xl uppercase mt-2">
          LET&apos;S TALK<span className="text-[#ff3b12]">.</span>
        </h3>

        <form onSubmit={handleWhatsApp} className="mt-6 space-y-4 font-mono-meta">
          <div>
            <label className="block text-[10px] uppercase tracking-[0.12em] text-[#aaa79f] mb-1.5">
              YOUR NAME
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Tariq Al-Mansoor"
              className="w-full bg-[#11100f] border border-[#f1eee6]/20 px-3.5 py-2.5 text-sm text-[#f1eee6] focus:outline-none focus:border-[#ff3b12]"
            />
          </div>

          <div>
            <label className="block text-[10px] uppercase tracking-[0.12em] text-[#aaa79f] mb-1.5">
              YOUR EMAIL
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@company.com"
              className="w-full bg-[#11100f] border border-[#f1eee6]/20 px-3.5 py-2.5 text-sm text-[#f1eee6] focus:outline-none focus:border-[#ff3b12]"
            />
          </div>

          <div>
            <label className="block text-[10px] uppercase tracking-[0.12em] text-[#aaa79f] mb-1.5">
              WHAT&apos;S ON YOUR MIND?
            </label>
            <textarea
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Enterprise network, full-stack platform, or IT consultation..."
              className="w-full bg-[#11100f] border border-[#f1eee6]/20 px-3.5 py-2.5 text-sm text-[#f1eee6] focus:outline-none focus:border-[#ff3b12]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-5 py-3 bg-[#ff3b12] text-white text-xs uppercase tracking-[0.12em] font-semibold hover:bg-[#ff3b12]/90 transition-colors cursor-pointer"
            >
              <MessageCircle className="w-4 h-4" />
              <span>SEND VIA WHATSAPP</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>

            <a
              href={`mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(
                `Portfolio Inquiry from ${name || 'Client'}`
              )}&body=${encodeURIComponent(message)}`}
              className="inline-flex items-center gap-2 px-4 py-3 border border-[#f1eee6]/25 text-xs uppercase tracking-[0.12em] hover:border-[#ff3b12] hover:text-[#ff3b12] transition-colors"
            >
              <span>EMAIL DIRECT</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </form>
      </div>
    </div>
  );
};
