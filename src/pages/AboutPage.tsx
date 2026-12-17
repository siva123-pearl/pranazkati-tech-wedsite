import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Radio } from 'lucide-react';
import { BrandMark } from '../components/BrandMark';
import { MediaFrame } from '../components/MediaFrame';
import { SeoHead } from '../components/SeoHead';
import { useSite } from '../context/SiteContext';
import {
  BUSINESS_DIVISIONS,
  DEVELOPMENT_PROCESS,
  GENERATED_ASSETS,
  INDUSTRIES_SERVED,
  ORIGINAL_MEDIA_CHANNELS,
  TEAM_MEMBERS,
  TECH_STACK_CATALOG,
  VERIFIED_COMPANY_INFO,
  WHY_CHOOSE_POINTS,
} from '../data/siteContent';
import { fetchPublishedTeamMembers } from '../lib/firestore-service';

interface PublicTeamCard {
  id: string;
  fullName: string;
  designation: string;
  department: string;
  photoUrl?: string;
  bio?: string;
}

export const AboutPage: React.FC = () => {
  const { openEnquiryDrawer } = useSite();
  const [teamCards, setTeamCards] = useState<PublicTeamCard[]>(TEAM_MEMBERS);

  useEffect(() => {
    let mounted = true;
    void (async () => {
      const liveTeam = await fetchPublishedTeamMembers();
      if (mounted && liveTeam.length > 0) {
        setTeamCards(liveTeam);
      }
    })();
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <>
      <SeoHead
        title="About Us | PranaZakti Technology"
        description="Learn about PranaZakti Technology in Salem, Tamil Nadu — Powering a Brighter Tomorrow with MERN stack software, mobile apps, AI automation, 4K drone production, and original media."
        canonicalPath="/about"
        schemaType="AboutPage"
      />

      <section className="pt-28 pb-16 sm:pt-36 sm:pb-20 bg-[#080D1B] bg-architectural-grid border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <div className="pb-1">
              <BrandMark fullLockup />
            </div>
            <p className="font-mono-tabular text-xs font-medium tracking-[0.2em] text-[#22D3EE]">
              INNOVATE. CREATE. TRANSFORM. · {VERIFIED_COMPANY_INFO.location.toUpperCase()}
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-semibold text-white leading-tight">
              We Build Technology. We Create Experiences. We Accelerate Growth.
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              Headquartered in {VERIFIED_COMPANY_INFO.location}, PranaZakti Technology unites MERN stack web
              engineering, Android &amp; iOS mobile applications, artificial intelligence, healthcare &amp; ERP software,
              4K drone cinematography, original digital media, and performance marketing.
            </p>
            <div className="pt-2 flex flex-wrap gap-4">
              <button
                type="button"
                onClick={() => openEnquiryDrawer('General Consultation')}
                className="px-6 py-3 text-sm font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg transition-colors"
              >
                Schedule a Consultation
              </button>
              <Link
                to="/applications"
                className="px-6 py-3 text-sm font-medium text-slate-100 bg-[#121D38] border border-white/15 rounded-lg hover:bg-[#1B2B52] transition-colors"
              >
                Explore All Applications
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="aspect-video rounded-2xl overflow-hidden border border-white/10">
              <MediaFrame
                src={GENERATED_ASSETS.aboutWorkspace}
                alt="PranaZakti Technology architectural workspace in Salem, Tamil Nadu"
                fallbackTitle="PranaZakti Technology"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#0A1022] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-3xl space-y-4">
            <h2 className="font-display text-3xl font-semibold text-white">
              Bridging Deep Engineering and Studio Creativity
            </h2>
            <p className="text-base text-slate-300 leading-relaxed">
              Most organizations are forced to coordinate disconnected software vendors, video production houses, and
              marketing agencies. PranaZakti Technology brings all three disciplines together so your software
              architecture, visual brand storytelling, and customer acquisition reinforce one another seamlessly.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {BUSINESS_DIVISIONS.map((div) => (
              <div key={div.id} className="bg-[#0E162B] border border-white/10 rounded-xl p-7 space-y-4">
                <span className="font-mono-tabular text-xs text-[#22D3EE]">{div.index}.</span>
                <h3 className="font-display text-xl font-semibold text-white">{div.title}</h3>
                <p className="text-sm text-slate-300 leading-relaxed">{div.description}</p>
                <Link
                  to={div.primaryRoute}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-white hover:text-[#22D3EE]"
                >
                  Explore Division <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership & Team */}
      <section className="py-20 bg-[#080D1B] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-medium text-[#22D3EE]">Our Team</p>
            <h2 className="font-display text-3xl font-semibold text-white">People Behind PranaZakti Technology</h2>
            <p className="text-sm text-slate-400">
              Engineering, visual production, and digital strategy led from our Salem studio.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {teamCards.map((member) => (
              <div
                key={member.id}
                className="bg-[#0E162B] border border-white/10 rounded-2xl overflow-hidden flex flex-col"
              >
                <div className="aspect-[3/4] w-full bg-[#121D38] overflow-hidden">
                  <MediaFrame
                    src={member.photoUrl}
                    alt={`${member.fullName} — ${member.department}`}
                    fallbackTitle={member.fullName}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="p-6 space-y-1.5">
                  <h3 className="font-display text-xl font-semibold text-white">{member.fullName}</h3>
                  <p className="text-xs text-[#22D3EE]">
                    {member.designation} · {member.department}
                  </p>
                  {member.bio ? (
                    <p className="text-xs text-slate-300 leading-relaxed pt-1">{member.bio}</p>
                  ) : null}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Original Media Channels & Tech Stack */}
      <section className="py-20 bg-[#0A1022] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="space-y-8">
            <div className="max-w-2xl space-y-2">
              <p className="text-xs font-medium text-[#22D3EE]">Original Media &amp; Publishing</p>
              <h2 className="font-display text-3xl font-semibold text-white">Official Digital Media Properties</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {ORIGINAL_MEDIA_CHANNELS.map((channel) => (
                <a
                  key={channel.id}
                  href={channel.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group bg-[#0E162B] border border-white/10 hover:border-[#22D3EE]/50 rounded-xl p-6 flex flex-col justify-between gap-4 transition-colors"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-[#22D3EE] font-medium">{channel.platform}</span>
                      <Radio className="w-4 h-4 text-slate-400 group-hover:text-[#22D3EE] transition-colors" />
                    </div>
                    <h3 className="font-display text-lg font-semibold text-white">{channel.title}</h3>
                    <p className="font-mono-tabular text-xs text-slate-400">{channel.handle}</p>
                    <p className="text-sm text-slate-300 leading-relaxed">{channel.description}</p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-white group-hover:text-[#22D3EE]">
                    Open Channel
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </a>
              ))}
            </div>
          </div>

          <div className="pt-12 border-t border-white/10 space-y-6">
            <h2 className="font-display text-2xl font-semibold text-white">Engineering &amp; Production Stack</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
              {TECH_STACK_CATALOG.map((tech) => (
                <div key={tech.name} className="bg-[#0E162B] border border-white/10 rounded-xl p-4 space-y-1">
                  <p className="font-display text-sm font-semibold text-white">{tech.name}</p>
                  <p className="text-xs text-slate-400">{tech.category}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#080D1B] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-2xl space-y-3">
            <h2 className="font-display text-3xl font-semibold text-white">Who We Partner With</h2>
            <p className="text-sm text-slate-400">
              We work closely with individual founders, growing businesses, institutions, and global teams.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {INDUSTRIES_SERVED.map((ind) => (
              <div key={ind.name} className="bg-[#0E162B]/60 border border-white/10 rounded-xl p-6 space-y-1.5">
                <h3 className="font-display text-base font-semibold text-white">{ind.name}</h3>
                <p className="text-sm text-slate-400">{ind.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#0A1022]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="space-y-6">
              <h2 className="font-display text-3xl font-semibold text-white">Our 4-Stage Methodology</h2>
              <div className="space-y-4">
                {DEVELOPMENT_PROCESS.map((stage) => (
                  <div key={stage.step} className="border-t border-white/10 pt-4 flex gap-4">
                    <span className="font-mono-tabular text-sm text-[#22D3EE] shrink-0">{stage.step}</span>
                    <div>
                      <h3 className="font-display text-lg font-semibold text-white">{stage.title}</h3>
                      <p className="text-sm text-slate-300 mt-1">{stage.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-6">
              <h2 className="font-display text-3xl font-semibold text-white">Why Organizations Choose Us</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {WHY_CHOOSE_POINTS.map((pt) => (
                  <div key={pt.title} className="bg-[#0E162B] border border-white/10 rounded-xl p-5 space-y-1.5">
                    <h3 className="font-display text-sm font-semibold text-white">{pt.title}</h3>
                    <p className="text-xs text-slate-400 leading-relaxed">{pt.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
