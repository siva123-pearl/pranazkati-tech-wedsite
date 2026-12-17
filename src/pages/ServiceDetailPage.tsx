import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { MediaFrame } from '../components/MediaFrame';
import { FaqAccordion } from '../components/FaqAccordion';
import { PortfolioSection } from '../components/PortfolioSection';
import { SERVICE_BY_SLUG, SERVICE_DEFINITIONS } from '../data/siteContent';
import { useSite } from '../context/SiteContext';

interface ServiceDetailPageProps {
  slug: string;
}

export const ServiceDetailPage: React.FC<ServiceDetailPageProps> = ({ slug }) => {
  const { cmsServiceOverrides, openEnquiryDrawer } = useSite();
  const baseService = SERVICE_BY_SLUG[slug] || SERVICE_DEFINITIONS[0];
  const cmsOverride = cmsServiceOverrides[baseService.slug];

  const title = cmsOverride?.title || baseService.title;
  const tagline = cmsOverride?.tagline || baseService.tagline;
  const seoTitle = cmsOverride?.seoTitle || baseService.seoTitle;
  const seoDescription = cmsOverride?.seoDescription || baseService.seoDescription;

  const relatedServices = SERVICE_DEFINITIONS.filter(
    (s) => s.division === baseService.division && s.slug !== baseService.slug,
  ).slice(0, 3);

  return (
    <>
      <SeoHead
        title={seoTitle}
        description={seoDescription}
        canonicalPath={baseService.route}
        schemaType="Service"
      />

      {/* 1. Unique Service Hero */}
      <section className="pt-28 pb-16 sm:pt-36 sm:pb-20 bg-[#080D1B] bg-architectural-grid border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <span className="text-[#22D3EE] font-medium">{baseService.division}</span>
              <span aria-hidden="true">/</span>
              <span>Pranazakti Technology</span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl font-semibold text-white leading-tight">
              {title}
            </h1>
            <p className="text-lg text-[#22D3EE]/90 font-medium leading-snug">{tagline}</p>
            <p className="text-base text-slate-300 leading-relaxed max-w-xl">
              {baseService.heroDescription}
            </p>

            <div className="pt-2 flex flex-wrap gap-4">
              <button
                type="button"
                onClick={() => openEnquiryDrawer(title)}
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg transition-colors"
              >
                Enquire About {baseService.shortTitle}
                <ArrowRight className="w-4 h-4" />
              </button>
              <Link
                to="/portfolio"
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-medium text-slate-100 bg-[#121D38] border border-white/15 hover:bg-[#1B2B52] rounded-lg transition-colors"
              >
                View Showcase
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="aspect-video rounded-2xl overflow-hidden border border-white/10 bg-[#121D38]">
              <MediaFrame
                src={baseService.image}
                alt={baseService.imageAlt}
                fallbackTitle={title}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Service Introduction & 3. Problems Solved */}
      <section className="py-20 bg-[#0A1022] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-6 space-y-4">
            <p className="text-xs font-medium text-[#22D3EE]">Overview</p>
            <h2 className="font-display text-3xl font-semibold text-white leading-tight">
              {baseService.introHeading}
            </h2>
            <p className="text-base text-slate-300 leading-relaxed">{baseService.introBody}</p>
          </div>

          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs font-medium text-[#8B5CF6]">Challenges We Solve</p>
            <div className="space-y-4">
              {baseService.problemsSolved.map((prob, idx) => (
                <div key={prob.title} className="bg-[#0E162B] border border-white/10 rounded-xl p-5 space-y-1.5">
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono-tabular text-xs text-[#22D3EE]">0{idx + 1}</span>
                    <h3 className="font-display text-base font-semibold text-white">{prob.title}</h3>
                  </div>
                  <p className="text-sm text-slate-300 leading-relaxed">{prob.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Features & Capabilities */}
      <section className="py-20 bg-[#080D1B] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-medium text-[#22D3EE]">Scope &amp; Deliverables</p>
            <h2 className="font-display text-3xl font-semibold text-white">Features &amp; Capabilities</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {baseService.capabilities.map((cap, idx) => (
              <div key={cap.title} className="bg-[#0E162B] border border-white/10 rounded-xl p-7 space-y-3">
                <span className="font-mono-tabular text-xs text-[#22D3EE]">0{idx + 1}.</span>
                <h3 className="font-display text-xl font-semibold text-white">{cap.title}</h3>
                <p className="text-sm text-slate-300 leading-relaxed">{cap.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Benefits & 6. Technology / Methodology Stack */}
      <section className="py-20 bg-[#0A1022] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-6 space-y-6">
            <h2 className="font-display text-3xl font-semibold text-white">Key Business Benefits</h2>
            <ul className="space-y-3.5">
              {baseService.benefits.map((benefit) => (
                <li key={benefit} className="flex items-start gap-3 text-base text-slate-200">
                  <CheckCircle2 className="w-5 h-5 text-[#22D3EE] shrink-0 mt-0.5" />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <h2 className="font-display text-3xl font-semibold text-white">Technology &amp; Methodology</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {baseService.methodologyStack.map((tech, idx) => (
                <div
                  key={tech}
                  className="bg-[#0E162B] border border-white/10 rounded-lg px-4 py-3.5 flex items-center gap-3"
                >
                  <span className="font-mono-tabular text-xs text-[#22D3EE]">0{idx + 1}</span>
                  <span className="text-sm font-medium text-white">{tech}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. Relevant Project Examples */}
      <section className="py-20 bg-[#080D1B] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-medium text-[#22D3EE]">Relevant Showcase</p>
            <h2 className="font-display text-3xl font-semibold text-white">
              Capabilities in {baseService.portfolioCategory}
            </h2>
          </div>
          <PortfolioSection compactHomeMode filterCategory={baseService.portfolioCategory} />
        </div>
      </section>

      {/* 8. Frequently Asked Questions */}
      <section className="py-20 bg-[#0A1022] border-b border-white/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="space-y-2">
            <p className="text-xs font-medium text-[#22D3EE]">Questions &amp; Answers</p>
            <h2 className="font-display text-3xl font-semibold text-white">Frequently Asked Questions</h2>
          </div>
          <FaqAccordion items={baseService.faqs} />
        </div>
      </section>

      {/* 9. Enquiry CTA & Related Services */}
      <section className="py-20 bg-[#080D1B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="bg-[#0E162B] border border-white/10 rounded-2xl p-8 sm:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div className="space-y-2 max-w-2xl">
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-white">
                Ready to discuss your {title} initiative?
              </h2>
              <p className="text-sm sm:text-base text-slate-300">
                Share your goals with Pranazakti Technology and receive a structured technical or creative proposal.
              </p>
            </div>
            <button
              type="button"
              onClick={() => openEnquiryDrawer(title)}
              className="px-6 py-3.5 text-sm font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg transition-colors whitespace-nowrap"
            >
              Request {baseService.shortTitle} Proposal
            </button>
          </div>

          {relatedServices.length > 0 && (
            <div className="space-y-6">
              <h3 className="font-display text-xl font-semibold text-white">
                Related in {baseService.division}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {relatedServices.map((rel) => (
                  <Link
                    key={rel.slug}
                    to={rel.route}
                    className="bg-[#0E162B] border border-white/10 hover:border-[#2563EB]/60 rounded-xl p-6 space-y-2 transition-colors"
                  >
                    <h4 className="font-display text-lg font-semibold text-white">{rel.title}</h4>
                    <p className="text-sm text-slate-400 line-clamp-2">{rel.tagline}</p>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
};
