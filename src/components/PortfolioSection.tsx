import React, { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, Film, Layers, X } from 'lucide-react';
import {
  fetchPublishedPortfolio,
  PORTFOLIO_CATEGORIES,
  type PortfolioCategory,
  type PortfolioProjectRecord,
} from '../lib/firestore-service';
import { STUDIO_CAPABILITY_SHOWCASES } from '../data/siteContent';
import { MediaFrame } from './MediaFrame';
import { useSite } from '../context/SiteContext';

export interface UnifiedPortfolioItem {
  id: string;
  title: string;
  category: PortfolioCategory;
  summary: string;
  details: string;
  mediaType: 'image' | 'video';
  mediaUrl?: string;
  thumbnailUrl?: string;
  projectUrl?: string;
  deliverables: string[];
  originLabel: 'Published Project' | 'Studio Capability';
}

interface PortfolioSectionProps {
  compactHomeMode?: boolean;
  filterCategory?: PortfolioCategory | null;
}

export const PortfolioSection: React.FC<PortfolioSectionProps> = ({
  compactHomeMode = false,
  filterCategory = null,
}) => {
  const { openEnquiryDrawer } = useSite();
  const [selectedCategory, setSelectedCategory] = useState<string>(filterCategory || 'All');
  const [liveItems, setLiveItems] = useState<PortfolioProjectRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeItem, setActiveItem] = useState<UnifiedPortfolioItem | null>(null);

  useEffect(() => {
    if (filterCategory) {
      setSelectedCategory(filterCategory);
    }
  }, [filterCategory]);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const rows = await fetchPublishedPortfolio();
        if (mounted) setLiveItems(rows);
      } catch {
        // Fallback smoothly to Studio Capability showcases if Firestore has no public docs yet
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => {
      mounted = false;
    };
  }, []);

  const allItems: UnifiedPortfolioItem[] = useMemo(() => {
    const mappedLive: UnifiedPortfolioItem[] = liveItems.map((item) => ({
      id: item.id,
      title: item.title,
      category: item.category,
      summary: item.summary,
      details: item.details,
      mediaType: item.mediaType,
      mediaUrl: item.mediaUrl,
      thumbnailUrl: item.thumbnailUrl,
      projectUrl: item.projectUrl,
      deliverables: item.deliverables ?? [],
      originLabel: 'Published Project',
    }));

    if (mappedLive.length > 0 && !compactHomeMode) {
      return mappedLive;
    }

    const mappedBlueprints: UnifiedPortfolioItem[] = STUDIO_CAPABILITY_SHOWCASES.map((cap) => ({
      id: cap.id,
      title: cap.title,
      category: cap.category,
      summary: cap.summary,
      details: cap.details,
      mediaType: cap.mediaType,
      thumbnailUrl: cap.thumbnailUrl,
      projectUrl: cap.projectUrl,
      deliverables: cap.deliverables,
      originLabel: 'Studio Capability',
    }));

    return mappedLive.length > 0 ? [...mappedLive, ...mappedBlueprints].slice(0, 6) : mappedBlueprints;
  }, [liveItems, compactHomeMode]);

  const filteredItems = useMemo(() => {
    if (selectedCategory === 'All') return allItems;
    return allItems.filter((item) => item.category === selectedCategory);
  }, [allItems, selectedCategory]);

  const categories = ['All', ...PORTFOLIO_CATEGORIES];

  return (
    <div>
      {/* Interactive Category Filter Tabs */}
      <div className="flex flex-wrap gap-2 mb-10" role="tablist" aria-label="Portfolio categories">
        {categories.map((cat) => {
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
                  : 'bg-[#121D38]/50 text-slate-300 border-white/10 hover:text-white hover:border-white/25'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map((n) => (
            <div key={n} className="h-80 rounded-xl bg-[#121D38]/40 border border-white/10 animate-pulse" />
          ))}
        </div>
      ) : filteredItems.length === 0 ? (
        <div className="rounded-xl bg-[#121D38]/40 border border-white/10 p-10 text-center space-y-3">
          <Layers className="w-8 h-8 text-[#22D3EE] mx-auto" />
          <h3 className="font-display text-lg font-semibold text-white">
            No published items in {selectedCategory} yet
          </h3>
          <p className="text-sm text-slate-400 max-w-md mx-auto">
            New verified client work and studio reels can be published directly through the Admin Console, or you can
            discuss a custom project in this category with our team.
          </p>
          <div className="pt-2">
            <button
              type="button"
              onClick={() => openEnquiryDrawer(selectedCategory)}
              className="px-4 py-2 text-xs font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg transition-colors"
            >
              Discuss a {selectedCategory} Project
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <article
              key={item.id}
              className="group bg-[#0E162B] border border-white/10 rounded-xl overflow-hidden flex flex-col hover:border-[#2563EB]/60 transition-colors"
            >
              <button
                type="button"
                onClick={() => setActiveItem(item)}
                className="relative aspect-[4/3] w-full overflow-hidden text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE]"
              >
                <MediaFrame
                  src={item.thumbnailUrl || item.mediaUrl}
                  alt={item.title}
                  fallbackTitle={item.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080D1B]/85 via-transparent to-transparent" />
                {item.mediaType === 'video' && (
                  <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 text-xs font-medium text-white bg-black/70 px-2.5 py-1 rounded-md border border-white/15">
                    <Film className="w-3.5 h-3.5 text-[#22D3EE]" />
                    Video Showcase
                  </span>
                )}
              </button>

              <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs text-slate-400">
                    <span className="text-[#22D3EE]">{item.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.originLabel}</span>
                  </div>
                  <h3 className="font-display text-lg font-semibold text-white leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed line-clamp-3">{item.summary}</p>
                </div>

                <div className="pt-3 border-t border-white/10 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => setActiveItem(item)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-white hover:text-[#22D3EE] transition-colors"
                  >
                    View Project Details
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Project Detail & Media Lightbox Modal */}
      {activeItem && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onClick={() => setActiveItem(null)}
        >
          <div
            className="max-w-3xl w-full bg-[#0C1326] border border-white/15 rounded-2xl overflow-hidden max-h-[90vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
              <div className="flex items-center gap-2 text-xs text-slate-400">
                <span className="text-[#22D3EE] font-medium">{activeItem.category}</span>
                <span aria-hidden="true">·</span>
                <span>{activeItem.originLabel}</span>
              </div>
              <button
                type="button"
                aria-label="Close project preview"
                onClick={() => setActiveItem(null)}
                className="w-9 h-9 inline-flex items-center justify-center rounded-lg border border-white/10 text-slate-300 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="overflow-y-auto p-6 space-y-6">
              <div className="aspect-video w-full rounded-xl overflow-hidden bg-[#080D1B] border border-white/10">
                {activeItem.mediaType === 'video' && activeItem.mediaUrl && activeItem.mediaUrl.endsWith('.mp4') ? (
                  <video
                    src={activeItem.mediaUrl}
                    controls
                    poster={activeItem.thumbnailUrl}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <MediaFrame
                    src={activeItem.thumbnailUrl || activeItem.mediaUrl}
                    alt={activeItem.title}
                    fallbackTitle={activeItem.title}
                    className="w-full h-full object-cover"
                  />
                )}
              </div>

              <div className="space-y-3">
                <h2 className="font-display text-2xl font-semibold text-white">{activeItem.title}</h2>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">{activeItem.details}</p>
              </div>

              {activeItem.deliverables.length > 0 && (
                <div className="pt-2">
                  <h3 className="text-xs font-semibold text-slate-400 mb-2">Core Deliverables</h3>
                  <p className="text-sm text-slate-200">{activeItem.deliverables.join(' · ')}</p>
                </div>
              )}

              <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                <p className="text-xs text-slate-400">
                  Planning a similar initiative for your organization?
                </p>
                <div className="flex flex-wrap items-center gap-3">
                  {activeItem.projectUrl && (
                    <a
                      href={activeItem.projectUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-medium text-slate-100 bg-[#121D38] border border-white/15 hover:border-white/30 rounded-lg transition-colors"
                    >
                      Open Channel / Reel
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      const cat = activeItem.category;
                      setActiveItem(null);
                      openEnquiryDrawer(cat);
                    }}
                    className="px-5 py-2.5 text-xs font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg transition-colors"
                  >
                    Start a Similar Project
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
