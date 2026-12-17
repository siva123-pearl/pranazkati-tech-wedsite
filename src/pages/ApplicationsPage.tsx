import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Layers, Search } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { useSite } from '../context/SiteContext';
import {
  COMPLETE_APPLICATION_SUITE,
  type ApplicationCategory,
} from '../data/siteContent';

const CATEGORIES: ('All' | ApplicationCategory)[] = [
  'All',
  'Mobile Apps',
  'Web & MERN',
  'Enterprise & AI',
  'Creative & Media',
  'Marketing & Branding',
];

export const ApplicationsPage: React.FC = () => {
  const { openEnquiryDrawer } = useSite();
  const [selectedCategory, setSelectedCategory] = useState<'All' | ApplicationCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredApps = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return COMPLETE_APPLICATION_SUITE.filter((app) => {
      const catMatch = selectedCategory === 'All' || app.category === selectedCategory;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        app.title.toLowerCase().includes(q) ||
        app.summary.toLowerCase().includes(q) ||
        app.deliverables.some((d) => d.toLowerCase().includes(q)) ||
        app.stack.some((s) => s.toLowerCase().includes(q))
      );
    });
  }, [selectedCategory, searchQuery]);

  return (
    <>
      <SeoHead
        title="All Applications & Digital Platforms | PranaZakti Technology"
        description="Explore all Android, iOS, educational apps, MERN stack web platforms, WordPress, Hospital Management Systems, ERP, AI automation, 4K film, 3D animation, and digital growth applications built by PranaZakti Technology."
        canonicalPath="/applications"
        schemaType="CollectionPage"
      />

      <section className="pt-28 pb-14 sm:pt-36 sm:pb-16 bg-[#080D1B] bg-architectural-grid border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <p className="text-xs font-medium text-[#22D3EE]">Complete Application &amp; Solution Directory</p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-white leading-tight max-w-3xl">
            Every Application &amp; Digital System We Engineer.
          </h1>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
            From native Android, iOS, and educational mobile apps to MERN stack web platforms, healthcare &amp; ERP
            systems, AI automation, 4K drone production, and social media engines.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-24 bg-[#0A1022]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Controls Bar */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Application categories">
              {CATEGORIES.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3.5 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-[#2563EB] text-white border-[#2563EB]'
                        : 'bg-[#0E162B] text-slate-300 border-white/10 hover:text-white hover:border-white/25'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:w-72">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search apps, MERN, Android, ERP..."
                aria-label="Search applications"
                className="w-full pl-10 pr-4 py-2 text-xs bg-[#0E162B] border border-white/15 rounded-lg text-white placeholder:text-slate-500 focus:outline-none focus:border-[#22D3EE]"
              />
            </div>
          </div>

          {/* Grid */}
          {filteredApps.length === 0 ? (
            <div className="bg-[#0E162B] border border-white/10 rounded-xl p-12 text-center space-y-3">
              <Layers className="w-8 h-8 text-[#22D3EE] mx-auto" />
              <h2 className="font-display text-lg font-semibold text-white">No matching applications found</h2>
              <p className="text-sm text-slate-400">
                Try clearing your search filter or tell us what custom application you need built.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('All');
                  setSearchQuery('');
                }}
                className="px-4 py-2 text-xs font-semibold text-white bg-[#2563EB] rounded-lg"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredApps.map((app) => (
                <article
                  key={app.id}
                  className="bg-[#0E162B] border border-white/10 hover:border-[#2563EB]/60 rounded-xl p-7 flex flex-col justify-between gap-6 transition-colors"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between text-xs text-slate-400">
                      <span className="text-[#22D3EE] font-medium">{app.category}</span>
                      <span className="font-mono-tabular text-slate-500">{app.index}</span>
                    </div>

                    <h2 className="font-display text-xl font-semibold text-white leading-snug">{app.title}</h2>
                    <p className="text-sm text-slate-300 leading-relaxed">{app.summary}</p>

                    <div className="pt-2 border-t border-white/10 space-y-2">
                      <p className="text-xs font-medium text-slate-400">Key Deliverables</p>
                      <p className="text-xs text-slate-200 leading-relaxed">
                        {app.deliverables.join(' · ')}
                      </p>
                      <p className="font-mono-tabular text-[11px] text-slate-400">
                        Stack: {app.stack.join(' / ')}
                      </p>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-3">
                    <Link
                      to={app.route}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-white hover:text-[#22D3EE] transition-colors whitespace-nowrap"
                    >
                      View Details
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>

                    <button
                      type="button"
                      onClick={() => openEnquiryDrawer(app.title)}
                      className="px-3.5 py-2 text-xs font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg transition-colors whitespace-nowrap shrink-0"
                    >
                      Discuss This App
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
};
