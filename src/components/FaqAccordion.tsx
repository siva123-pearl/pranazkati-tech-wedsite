import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { ServiceFaqItem } from '../data/siteContent';

export const FaqAccordion: React.FC<{ items: ServiceFaqItem[] }> = ({ items }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-white/10 border-y border-white/10">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.question}>
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="w-full py-5 flex items-center justify-between gap-6 text-left group"
            >
              <span className="font-display text-base sm:text-lg font-medium text-white group-hover:text-[#22D3EE] transition-colors">
                {item.question}
              </span>
              <ChevronDown
                className={`w-5 h-5 text-slate-400 shrink-0 transition-transform duration-200 ${
                  isOpen ? 'rotate-180 text-[#22D3EE]' : ''
                }`}
              />
            </button>
            {isOpen && (
              <div className="pb-5 pr-8 text-sm sm:text-base text-slate-300 leading-relaxed">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};
