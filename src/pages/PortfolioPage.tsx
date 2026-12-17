import React from 'react';
import { SeoHead } from '../components/SeoHead';
import { PortfolioSection } from '../components/PortfolioSection';
import { useSite } from '../context/SiteContext';

export const PortfolioPage: React.FC = () => {
  const { openEnquiryDrawer } = useSite();

  return (
    <>
      <SeoHead
        title="Our Portfolio | Pranazakti Technology"
        description="Explore Pranazakti Technology software engineering, mobile apps, healthcare systems, ERP solutions, AI Creative Studio films, 3D animations, and digital marketing work."
        canonicalPath="/portfolio"
        schemaType="CollectionPage"
      />

      <section className="pt-28 pb-14 sm:pt-36 sm:pb-16 bg-[#080D1B] bg-architectural-grid border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-4">
            <p className="text-xs font-medium text-[#22D3EE]">Selected Work &amp; Studio Showcases</p>
            <h1 className="font-display text-4xl sm:text-5xl font-semibold text-white leading-tight">
              Innovation You Can See. Results You Can Experience.
            </h1>
            <p className="text-base text-slate-300 leading-relaxed">
              Filter by technology discipline or creative production category. Published company projects and verified
              studio blueprints are displayed below.
            </p>
          </div>
          <button
            type="button"
            onClick={() => openEnquiryDrawer('Project Consultation')}
            className="px-6 py-3 text-sm font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg transition-colors self-start whitespace-nowrap"
          >
            Start Your Project
          </button>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-[#0A1022]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <PortfolioSection />
        </div>
      </section>
    </>
  );
};
