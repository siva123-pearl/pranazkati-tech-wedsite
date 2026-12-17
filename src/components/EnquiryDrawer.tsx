import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { X } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { EnquiryForm } from './EnquiryForm';

export const EnquiryDrawer: React.FC = () => {
  const { enquiryDrawerOpen, preselectedService, closeEnquiryDrawer } = useSite();
  const location = useLocation();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeEnquiryDrawer();
      }
    };
    if (enquiryDrawerOpen) {
      window.addEventListener('keydown', onKey);
    }
    return () => window.removeEventListener('keydown', onKey);
  }, [enquiryDrawerOpen, closeEnquiryDrawer]);

  if (!enquiryDrawerOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Start a project enquiry"
      onClick={closeEnquiryDrawer}
    >
      <div
        className="w-full max-w-lg h-full bg-[#0C1326] border-l border-white/10 p-6 sm:p-8 overflow-y-auto shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-6 border-b border-white/10">
          <div>
            <p className="text-xs font-medium text-[#22D3EE] mb-1">Pranazakti Technology</p>
            <h2 className="font-display text-2xl font-semibold text-white">
              Discuss Your Project
            </h2>
            <p className="text-sm text-slate-400 mt-1">
              Share your objectives and our technology &amp; creative team will prepare a tailored plan.
            </p>
          </div>
          <button
            type="button"
            aria-label="Close consultation drawer"
            onClick={closeEnquiryDrawer}
            className="w-10 h-10 inline-flex items-center justify-center rounded-lg border border-white/10 text-slate-300 hover:text-white hover:bg-white/5 transition-colors shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="pt-6">
          <EnquiryForm
            defaultService={preselectedService}
            sourcePage={location.pathname}
            compact
          />
        </div>
      </div>
    </div>
  );
};
