import React, { useEffect, useState } from 'react';
import { BookOpen, X } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { fetchPublishedArticles, type ArticleRecord } from '../lib/firestore-service';
import { useSite } from '../context/SiteContext';

export const InsightsPage: React.FC = () => {
  const { openEnquiryDrawer } = useSite();
  const [articles, setArticles] = useState<ArticleRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<ArticleRecord | null>(null);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const list = await fetchPublishedArticles();
        if (mounted) setArticles(list);
      } catch {
        // Gracefully handle empty collection
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <>
      <SeoHead
        title="Insights & Articles | Pranazakti Technology"
        description="Articles and perspectives from Pranazakti Technology on software engineering, AI workflows, healthcare systems, and digital growth."
        canonicalPath="/insights"
      />

      <section className="pt-28 pb-14 sm:pt-36 sm:pb-16 bg-[#080D1B] bg-architectural-grid border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <p className="text-xs font-medium text-[#22D3EE]">Engineering &amp; Creative Perspectives</p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-white">Insights</h1>
          <p className="text-base text-slate-300 max-w-2xl">
            Published articles, engineering notes, and creative production guides from the Pranazakti Technology team.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-[#0A1022]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[1, 2, 3].map((n) => (
                <div key={n} className="h-56 rounded-xl bg-[#0E162B] border border-white/10 animate-pulse" />
              ))}
            </div>
          ) : articles.length === 0 ? (
            <div className="bg-[#0E162B] border border-white/10 rounded-2xl p-10 text-center space-y-3">
              <BookOpen className="w-8 h-8 text-[#22D3EE] mx-auto" />
              <h2 className="font-display text-xl font-semibold text-white">No Published Articles Yet</h2>
              <p className="text-sm text-slate-400 max-w-md mx-auto">
                Articles authored and published in the Admin Console will appear here automatically.
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => openEnquiryDrawer('General Consultation')}
                  className="px-5 py-2.5 text-xs font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg transition-colors"
                >
                  Contact Our Team
                </button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {articles.map((art) => (
                <article
                  key={art.id}
                  className="bg-[#0E162B] border border-white/10 rounded-xl p-7 flex flex-col justify-between gap-4 hover:border-[#2563EB]/60 transition-colors"
                >
                  <div className="space-y-2.5">
                    <p className="text-xs text-[#22D3EE]">{art.category}</p>
                    <h2 className="font-display text-xl font-semibold text-white">{art.title}</h2>
                    <p className="text-sm text-slate-300 leading-relaxed line-clamp-3">{art.excerpt}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelected(art)}
                    className="self-start text-xs font-semibold text-white hover:text-[#22D3EE] transition-colors"
                  >
                    Read Article
                  </button>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {selected && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setSelected(null)}
        >
          <div
            className="max-w-3xl w-full bg-[#0C1326] border border-white/15 rounded-2xl p-6 sm:p-8 max-h-[88vh] overflow-y-auto space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
              <div>
                <p className="text-xs text-[#22D3EE] mb-1">{selected.category}</p>
                <h2 className="font-display text-2xl font-semibold text-white">{selected.title}</h2>
              </div>
              <button
                type="button"
                aria-label="Close article"
                onClick={() => setSelected(null)}
                className="w-9 h-9 inline-flex items-center justify-center rounded-lg border border-white/10 text-slate-300 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="text-sm sm:text-base text-slate-200 leading-relaxed whitespace-pre-line">
              {selected.content}
            </div>
          </div>
        </div>
      )}
    </>
  );
};
