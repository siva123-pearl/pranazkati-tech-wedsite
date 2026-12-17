import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  Bot,
  Building2,
  Clapperboard,
  Code2,
  Database,
  Factory,
  Film,
  Globe,
  GraduationCap,
  HeartPulse,
  Layers,
  Megaphone,
  Radio,
  Rocket,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Store,
} from 'lucide-react';
import { HeroSphere3D } from '../components/HeroSphere3D';
import { MediaFrame } from '../components/MediaFrame';
import { PortfolioSection } from '../components/PortfolioSection';
import { SeoHead } from '../components/SeoHead';
import { useSite } from '../context/SiteContext';
import {
  BUSINESS_DIVISIONS,
  COMPLETE_APPLICATION_SUITE,
  DEVELOPMENT_PROCESS,
  GENERATED_ASSETS,
  INDUSTRIES_SERVED,
  ORIGINAL_MEDIA_CHANNELS,
  TEAM_MEMBERS,
  TECH_STACK_CATALOG,
  VERIFIED_COMPANY_INFO,
  WHY_CHOOSE_POINTS,
  type ApplicationCategory,
} from '../data/siteContent';
import { fetchPublishedTeamMembers } from '../lib/firestore-service';

const TECH_CARDS = [
  {
    title: 'Software Development',
    route: '/services/software-development',
    icon: Code2,
    image: GENERATED_ASSETS.divisionTechnology,
    imageAlt: 'Custom software engineering monitors at PranaZakti Technology',
    description:
      'Custom enterprise platforms, MERN stack applications, and secure internal operational portals tailored to your workflows.',
  },
  {
    title: 'Mobile App Development',
    route: '/services/mobile-app-development',
    icon: Smartphone,
    image: GENERATED_ASSETS.serviceMobileApps,
    imageAlt: 'Android and iOS mobile app interfaces with cloud sync telemetry',
    description:
      'Fast, intuitive Android and iOS applications, business tools, and educational apps with real-time cloud synchronization.',
  },
  {
    title: 'Website Development',
    route: '/services/website-development',
    icon: Globe,
    image: GENERATED_ASSETS.aboutWorkspace,
    imageAlt: 'Modern web design and MERN stack architecture studio',
    description:
      'High-converting corporate websites, MERN platforms, e-commerce portals, and WordPress systems with technical SEO.',
  },
  {
    title: 'AI & Automation',
    route: '/services/ai-automation',
    icon: Bot,
    image: GENERATED_ASSETS.serviceAiAutomation,
    imageAlt: 'AI workflow orchestration core and automated data nodes',
    description:
      'Practical AI assistants, automated intake processing, and intelligent business workflow orchestration.',
  },
  {
    title: 'Healthcare Software',
    route: '/services/healthcare-solutions',
    icon: HeartPulse,
    image: GENERATED_ASSETS.showcaseHealthcareErp,
    imageAlt: 'Hospital Management System appointment and clinical portal',
    description:
      'Hospital Management Systems, appointment scheduling, patient registration, doctor rosters, and clinical billing.',
  },
  {
    title: 'ERP & Business Management',
    route: '/services/erp-business-management',
    icon: Database,
    image: GENERATED_ASSETS.serviceErpWarehouse,
    imageAlt: 'Enterprise ERP multi-branch inventory and billing operations workstation',
    description:
      'Modular inventory management, billing ledgers, procurement approvals, and multi-branch business control.',
  },
];

const CREATIVE_SHOWCASE_LIST = [
  { label: 'AI-Generated & Cartoon Videos', route: '/creative-studio/ai-video-creation' },
  { label: 'AI-Powered Advertisements', route: '/creative-studio/ai-advertising' },
  { label: '4K Corporate Films', route: '/creative-studio/film-production' },
  { label: 'Aerial Drone Cinematography', route: '/creative-studio/film-production' },
  { label: 'Promotional Reels & Shorts', route: '/creative-studio/ai-video-creation' },
  { label: '3D Animations', route: '/creative-studio/3d-animation' },
  { label: 'Motion Graphics', route: '/creative-studio/3d-animation' },
  { label: 'Graphic Design & Branding', route: '/services/graphic-design-branding' },
];

const APP_SUITE_CATEGORIES: ('All' | ApplicationCategory)[] = [
  'All',
  'Mobile Apps',
  'Web & MERN',
  'Enterprise & AI',
  'Creative & Media',
  'Marketing & Branding',
];

const INDUSTRY_ICONS = [
  HeartPulse,
  GraduationCap,
  Store,
  Factory,
  ShoppingBag,
  Rocket,
  Building2,
  Layers,
  Film,
];

interface PublicTeamCard {
  id: string;
  fullName: string;
  designation: string;
  department: string;
  photoUrl?: string;
  bio?: string;
}

export const HomePage: React.FC = () => {
  const { openEnquiryDrawer } = useSite();
  const [opsTab, setOpsTab] = useState<'healthcare' | 'erp'>('healthcare');
  const [appCategory, setAppCategory] = useState<'All' | ApplicationCategory>('All');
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

  const visibleSuiteApps = useMemo(() => {
    if (appCategory === 'All') {
      return COMPLETE_APPLICATION_SUITE;
    }
    return COMPLETE_APPLICATION_SUITE.filter((app) => app.category === appCategory);
  }, [appCategory]);

  return (
    <>
      <SeoHead
        title="PranaZakti Technology — Powering a Brighter Tomorrow"
        description="PranaZakti Technology (Salem, Tamil Nadu) builds custom MERN software, Android & iOS apps, AI automation, healthcare & ERP systems, 4K film & aerial drone production, original digital media, and digital marketing."
        canonicalPath="/"
        schemaType="WebPage"
      />

      {/* SECTION 2: HERO SECTION */}
      <section className="relative pt-24 pb-16 sm:pt-28 sm:pb-24 lg:pt-32 lg:pb-28 overflow-hidden bg-[#080D1B] bg-architectural-grid">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-40 left-1/4 w-[620px] h-[620px] rounded-full bg-[#2563EB]/12 blur-[140px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 right-1/5 w-[500px] h-[500px] rounded-full bg-[#8B5CF6]/12 blur-[140px]"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 space-y-6 z-10"
            >
              <p className="font-mono-tabular text-xs sm:text-sm font-medium tracking-[0.2em] text-[#22D3EE]">
                INNOVATE. CREATE. TRANSFORM.
              </p>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold text-white leading-[1.08] max-w-2xl">
                Transforming Ideas Into Intelligent Digital Experiences.
              </h1>

              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl">
                Powering a Brighter Tomorrow from {VERIFIED_COMPANY_INFO.location}. We engineer custom software, mobile
                apps, intelligent AI solutions, and cinematic digital media that help ambitious brands grow.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <a
                  href="#divisions"
                  className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg transition-colors whitespace-nowrap"
                >
                  Explore Our Services
                  <ArrowRight className="w-4 h-4" />
                </a>

                <button
                  type="button"
                  onClick={() => openEnquiryDrawer('Project Consultation')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-medium text-slate-100 bg-[#121D38]/70 hover:bg-[#121D38] border border-white/15 rounded-lg transition-colors whitespace-nowrap"
                >
                  Let&apos;s Discuss Your Project
                </button>
              </div>

              <div className="pt-4 border-t border-white/10 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-400">
                <span>We Build Technology</span>
                <span aria-hidden="true">·</span>
                <span>We Create Experiences</span>
                <span aria-hidden="true">·</span>
                <span>We Accelerate Growth</span>
              </div>
            </motion.div>

            <div className="lg:col-span-6">
              <HeroSphere3D />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: INTRODUCTION */}
      <section className="py-20 sm:py-24 bg-[#0A1022] border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
              <p className="text-xs font-medium text-[#22D3EE] tracking-wide">Who We Are · {VERIFIED_COMPANY_INFO.location}</p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white leading-tight max-w-xl">
                Technology Meets Creativity. Innovation Meets Possibility.
              </h2>
              <p className="text-base text-slate-300 leading-relaxed max-w-xl">
                At PranaZakti Technology, we unite full-stack software engineering, artificial intelligence, 4K film &amp;
                aerial drone cinematography, original media publishing, and performance marketing under one roof.
              </p>
              <p className="text-sm text-slate-400 leading-relaxed max-w-xl">
                Headquartered in {VERIFIED_COMPANY_INFO.location}, we serve startups, hospitals, educational institutions,
                retail and manufacturing enterprises, and international clients from www.pranazakti.com.
              </p>
              <div className="pt-2">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#121D38] hover:bg-[#1B2B52] border border-white/15 rounded-lg transition-colors"
                >
                  Discover PranaZakti
                  <ArrowRight className="w-4 h-4 text-[#22D3EE]" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full min-h-[280px] rounded-2xl overflow-hidden border border-white/10 bg-[#121D38]">
                <MediaFrame
                  src={GENERATED_ASSETS.aboutWorkspace}
                  alt="PranaZakti Technology engineering and creative innovation headquarters in Salem"
                  fallbackTitle="PranaZakti Technology Studio"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: OUR THREE BUSINESS DIVISIONS */}
      <section id="divisions" className="py-20 sm:py-24 bg-[#080D1B] border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-medium text-[#22D3EE]">Three Integrated Divisions</p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white">
              Engineering, Creative Production, and Measurable Growth.
            </h2>
          </div>

          <div className="space-y-10">
            {BUSINESS_DIVISIONS.map((div, idx) => (
              <div
                key={div.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch bg-[#0E162B] border border-white/10 rounded-2xl overflow-hidden"
              >
                <div className={`lg:col-span-6 min-h-[260px] ${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <MediaFrame
                    src={div.image}
                    alt={div.imageAlt}
                    fallbackTitle={div.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className={`lg:col-span-6 p-6 sm:p-10 flex flex-col justify-between gap-6 ${idx % 2 === 1 ? 'lg:order-1' : ''}`}>
                  <div className="space-y-4">
                    <div className="flex items-center gap-3 text-xs text-slate-400">
                      <span className="font-mono-tabular text-[#22D3EE]">{div.index}.</span>
                      <span>{div.subtitle}</span>
                    </div>
                    <h3 className="font-display text-2xl sm:text-3xl font-semibold text-white">{div.title}</h3>
                    <p className="text-sm sm:text-base text-slate-300 leading-relaxed">{div.description}</p>

                    <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2">
                      {div.services.map((srv) => (
                        <Link
                          key={srv.route}
                          to={srv.route}
                          className="inline-flex items-center gap-2 text-sm text-slate-300 hover:text-[#22D3EE] py-1 transition-colors"
                        >
                          <ArrowRight className="w-3.5 h-3.5 text-[#2563EB] shrink-0" />
                          <span>{srv.label}</span>
                        </Link>
                      ))}
                    </div>
                  </div>

                  <div className="pt-2">
                    <Link
                      to={div.primaryRoute}
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg transition-colors"
                    >
                      Explore {div.title}
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: SOFTWARE AND TECHNOLOGY SERVICES */}
      <section className="py-20 sm:py-24 bg-[#0A1022] border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-medium text-[#22D3EE]">Software &amp; Technology</p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white">
                Powerful Digital Solutions for Modern Businesses.
              </h2>
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#22D3EE] hover:text-white transition-colors whitespace-nowrap"
            >
              Request Technical Consultation
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {TECH_CARDS.map((card, index) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.route}
                  className="group bg-[#0E162B] border border-white/10 rounded-xl overflow-hidden flex flex-col justify-between hover:border-[#2563EB]/60 transition-colors"
                >
                  <div>
                    <div className="aspect-[16/9] w-full overflow-hidden border-b border-white/10 bg-[#121D38]">
                      <MediaFrame
                        src={card.image}
                        alt={card.imageAlt}
                        fallbackTitle={card.title}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="p-7 pb-0 space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="w-11 h-11 rounded-lg bg-[#121D38] border border-white/10 flex items-center justify-center text-[#22D3EE]">
                          <Icon className="w-5 h-5" />
                        </div>
                        <span className="font-mono-tabular text-xs text-slate-500">
                          0{index + 1}
                        </span>
                      </div>
                      <h3 className="font-display text-xl font-semibold text-white">{card.title}</h3>
                      <p className="text-sm text-slate-300 leading-relaxed">{card.description}</p>
                    </div>
                  </div>

                  <div className="p-7 pt-4 mt-6 border-t border-white/10">
                    <Link
                      to={card.route}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-[#22D3EE] transition-colors"
                    >
                      Learn More
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Complete Application Suite Directory Preview */}
          <div className="pt-12 border-t border-white/10 space-y-6">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
              <div className="space-y-2 max-w-2xl">
                <p className="text-xs font-medium text-[#22D3EE]">Complete Application &amp; Digital Suite</p>
                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-white">
                  15 Dedicated Applications &amp; Platform Solutions.
                </h3>
                <p className="text-sm text-slate-400">
                  From Android, iOS, and Educational apps to MERN Stack, WordPress, HMS Healthcare, ERP, AI Automation,
                  4K Drone Cinema, and Digital Growth.
                </p>
              </div>
              <Link
                to="/applications"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg transition-colors whitespace-nowrap shrink-0 self-start lg:self-auto"
              >
                Explore All {COMPLETE_APPLICATION_SUITE.length} Applications
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Application suite categories">
              {APP_SUITE_CATEGORIES.map((cat) => {
                const active = appCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setAppCategory(cat)}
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

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {visibleSuiteApps.map((app) => (
                <div
                  key={app.id}
                  className="bg-[#0E162B] border border-white/10 hover:border-[#22D3EE]/40 rounded-xl p-5 flex flex-col justify-between gap-4 transition-colors"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-[#22D3EE] font-medium">{app.category}</span>
                      <span className="font-mono-tabular text-slate-500">{app.index}</span>
                    </div>
                    <h4 className="font-display text-base font-semibold text-white">{app.title}</h4>
                    <p className="text-xs text-slate-300 leading-relaxed line-clamp-2">{app.summary}</p>
                    <p className="font-mono-tabular text-[11px] text-slate-400 pt-1">
                      {app.stack.join(' · ')}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-white/10 flex items-center justify-between gap-3">
                    <Link
                      to={app.route}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-white hover:text-[#22D3EE] transition-colors"
                    >
                      View Solution
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                    <button
                      type="button"
                      onClick={() => openEnquiryDrawer(app.title)}
                      className="text-xs text-slate-300 hover:text-white underline"
                    >
                      Enquire
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: AI CREATIVE STUDIO & ORIGINAL MEDIA */}
      <section className="py-20 sm:py-24 bg-[#080D1B] border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <p className="text-xs font-medium text-[#8B5CF6]">PranaZakti Creative Differentiator</p>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white leading-tight">
                  Where Artificial Intelligence Meets Cinematic Creativity.
                </h2>
                <p className="text-base text-slate-300 leading-relaxed">
                  We combine artificial intelligence, 4K film production, aerial drone cinematography, cartoon &amp; 3D
                  animation, and corporate graphic branding to create compelling stories.
                </p>

                <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {CREATIVE_SHOWCASE_LIST.map((item) => (
                    <Link
                      key={item.label}
                      to={item.route}
                      className="px-3.5 py-2.5 rounded-lg bg-[#0E162B] border border-white/10 hover:border-[#8B5CF6]/60 text-sm text-slate-200 hover:text-white transition-colors flex items-center justify-between gap-2"
                    >
                      <span className="truncate">{item.label}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#8B5CF6] shrink-0" />
                    </Link>
                  ))}
                </div>
              </div>

              <div className="pt-2">
                <Link
                  to="/creative-studio"
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#8B5CF6] hover:bg-[#7C3AED] rounded-lg transition-colors"
                >
                  <Clapperboard className="w-4 h-4" />
                  Explore Our Creative Studio
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <Link
                to="/creative-studio/ai-advertising"
                className="group relative rounded-2xl overflow-hidden border border-white/10 min-h-[280px] sm:col-span-2"
              >
                <MediaFrame
                  src={GENERATED_ASSETS.serviceDroneCinema}
                  alt="4K cinema rig and aerial cinematography drone on virtual production stage"
                  fallbackTitle="AI Video & Commercial Production"
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080D1B]/90 via-[#080D1B]/30 to-transparent" />
                <div className="absolute bottom-0 inset-x-0 p-6">
                  <p className="text-xs text-[#22D3EE] mb-1">4K Film, Drone &amp; AI Ads</p>
                  <h3 className="font-display text-xl font-semibold text-white">
                    AI-Powered Advertising, Aerial Drone &amp; Virtual Production
                  </h3>
                </div>
              </Link>

              <Link
                to="/creative-studio/3d-animation"
                className="group relative rounded-2xl overflow-hidden border border-white/10 min-h-[220px]"
              >
                <MediaFrame
                  src={GENERATED_ASSETS.showcaseCreative3dFilm}
                  alt="3D animation and cinema anamorphic optical production"
                  fallbackTitle="3D Animation & Cartoon Production"
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080D1B]/90 via-[#080D1B]/20 to-transparent" />
                <div className="absolute bottom-0 inset-x-0 p-5">
                  <p className="text-xs text-[#8B5CF6] mb-1">3D &amp; Cartoon</p>
                  <h3 className="font-display text-lg font-semibold text-white">3D Animation &amp; Film Making</h3>
                </div>
              </Link>

              <div className="rounded-2xl bg-[#0E162B] border border-white/10 p-6 flex flex-col justify-between">
                <div className="space-y-2">
                  <Sparkles className="w-6 h-6 text-[#22D3EE]" />
                  <h3 className="font-display text-lg font-semibold text-white">
                    Multi-Format Campaign Mastering
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    Every studio production is delivered cleanly across 16:9 web headers, YouTube shows, corporate decks,
                    and 9:16 Instagram Reels.
                  </p>
                </div>
                <Link
                  to="/portfolio"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#22D3EE] hover:text-white pt-4"
                >
                  Open Creative Portfolio
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>

          {/* Original Media & Content Production Channels */}
          <div className="pt-12 border-t border-white/10 space-y-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="space-y-2">
                <p className="text-xs font-medium text-[#22D3EE]">Original Media &amp; Content Production</p>
                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-white">
                  Broadcasting Original Stories &amp; Digital Series.
                </h3>
              </div>
              <p className="text-sm text-slate-400 max-w-md">
                Beyond client productions, our studio produces short films, web series, podcasts, and creator reels
                across our flagship digital media properties.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {ORIGINAL_MEDIA_CHANNELS.map((channel) => (
                <a
                  key={channel.id}
                  href={channel.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group bg-[#0E162B] border border-white/10 hover:border-[#22D3EE]/50 rounded-xl p-6 flex flex-col justify-between gap-5 transition-colors"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-[#22D3EE] font-medium">{channel.platform}</span>
                      <Radio className="w-4 h-4 text-slate-400 group-hover:text-[#22D3EE] transition-colors" />
                    </div>
                    <div>
                      <h4 className="font-display text-xl font-semibold text-white">{channel.title}</h4>
                      <p className="font-mono-tabular text-xs text-slate-400 mt-0.5">{channel.handle}</p>
                    </div>
                    <p className="text-sm text-slate-300 leading-relaxed">{channel.description}</p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-white group-hover:text-[#22D3EE] pt-3 border-t border-white/10">
                    Watch &amp; Follow Channel
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7: HEALTHCARE AND BUSINESS SOLUTIONS */}
      <section className="py-20 sm:py-24 bg-[#0A1022] border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-medium text-[#22D3EE]">Domain Platforms</p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white">
                Intelligent Software for Smarter Operations.
              </h2>
            </div>

            <div className="inline-flex p-1 rounded-lg bg-[#080D1B] border border-white/10 self-start">
              <button
                type="button"
                onClick={() => setOpsTab('healthcare')}
                className={`px-4 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                  opsTab === 'healthcare' ? 'bg-[#2563EB] text-white' : 'text-slate-300 hover:text-white'
                }`}
              >
                Healthcare Solutions
              </button>
              <button
                type="button"
                onClick={() => setOpsTab('erp')}
                className={`px-4 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                  opsTab === 'erp' ? 'bg-[#2563EB] text-white' : 'text-slate-300 hover:text-white'
                }`}
              >
                ERP &amp; Business
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-5 bg-[#0E162B] border border-white/10 rounded-2xl p-7 sm:p-9 flex flex-col justify-between gap-6">
              {opsTab === 'healthcare' ? (
                <div className="space-y-5">
                  <div className="flex items-center gap-3">
                    <Activity className="w-6 h-6 text-[#22D3EE]" />
                    <h3 className="font-display text-2xl font-semibold text-white">Healthcare Software Suite</h3>
                  </div>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    Built for clinics, diagnostic centers, and hospitals seeking dependable coordination across intake,
                    consultations, and billing.
                  </p>
                  <ul className="space-y-2.5 text-sm text-slate-200 border-t border-white/10 pt-4">
                    <li>01. Hospital Management Systems (OPD &amp; IPD)</li>
                    <li>02. Online &amp; Front-Desk Appointment Booking</li>
                    <li>03. Patient Registration &amp; Clinical Profiles</li>
                    <li>04. Doctor Roster &amp; Department Applications</li>
                    <li>05. Itemized Billing &amp; Administrative Reporting</li>
                  </ul>
                </div>
              ) : (
                <div className="space-y-5">
                  <div className="flex items-center gap-3">
                    <Database className="w-6 h-6 text-[#22D3EE]" />
                    <h3 className="font-display text-2xl font-semibold text-white">ERP &amp; Business Management</h3>
                  </div>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    Modular operational control tailored to retail chains, distributors, and manufacturing organizations.
                  </p>
                  <ul className="space-y-2.5 text-sm text-slate-200 border-t border-white/10 pt-4">
                    <li>01. Custom Multi-Branch ERP Systems</li>
                    <li>02. Real-Time Inventory &amp; Warehouse Management</li>
                    <li>03. Tax-Ready Billing &amp; Receivable Solutions</li>
                    <li>04. Staff Roles &amp; Business Administration</li>
                    <li>05. Automated Approval &amp; Task Workflows</li>
                  </ul>
                </div>
              )}

              <div className="pt-2">
                <Link
                  to={opsTab === 'healthcare' ? '/services/healthcare-solutions' : '/services/erp-business-management'}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg transition-colors"
                >
                  Explore {opsTab === 'healthcare' ? 'Healthcare Solutions' : 'ERP Solutions'}
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 rounded-2xl overflow-hidden border border-white/10 bg-[#080D1B] min-h-[300px]">
              <MediaFrame
                src={
                  opsTab === 'healthcare'
                    ? GENERATED_ASSETS.showcaseHealthcareErp
                    : GENERATED_ASSETS.serviceErpWarehouse
                }
                alt={
                  opsTab === 'healthcare'
                    ? 'Healthcare Hospital Management System scheduling and clinical portal'
                    : 'Enterprise ERP inventory, billing, and multi-branch operations workstation'
                }
                fallbackTitle={
                  opsTab === 'healthcare' ? 'Healthcare Software Suite' : 'ERP & Business Management'
                }
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 8: OUR WORK / PORTFOLIO */}
      <section className="py-20 sm:py-24 bg-[#080D1B] border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-medium text-[#22D3EE]">Selected Work &amp; Blueprints</p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white">
                Innovation You Can See. Results You Can Experience.
              </h2>
            </div>
            <Link
              to="/portfolio"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#22D3EE] hover:text-white transition-colors whitespace-nowrap"
            >
              View Full Portfolio
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <PortfolioSection compactHomeMode />
        </div>
      </section>

      {/* SECTION 9: TECHNOLOGY & PRODUCTION STACK */}
      <section className="py-20 sm:py-24 bg-[#0A1022] border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-medium text-[#22D3EE]">Core Technologies &amp; Production Craft</p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white">
              Modern Engineering &amp; Studio Stack.
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {TECH_STACK_CATALOG.map((tech) => (
              <div
                key={tech.name}
                className="bg-[#0E162B] border border-white/10 rounded-xl p-4 space-y-1"
              >
                <p className="font-display text-sm font-semibold text-white">{tech.name}</p>
                <p className="text-xs text-slate-400">{tech.category}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 10: OUR DEVELOPMENT PROCESS */}
      <section className="py-20 sm:py-24 bg-[#080D1B] border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-medium text-[#22D3EE]">How We Work</p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white">
              From Vision to Reality.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {DEVELOPMENT_PROCESS.map((stage) => (
              <div
                key={stage.step}
                className="relative bg-[#0E162B] border border-white/10 rounded-xl p-7 space-y-4"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono-tabular text-2xl font-semibold text-[#22D3EE]">{stage.step}</span>
                  <span className="h-px flex-1 ml-4 bg-white/10" aria-hidden="true" />
                </div>
                <h3 className="font-display text-xl font-semibold text-white">{stage.title}</h3>
                <p className="text-sm text-slate-300 leading-relaxed">{stage.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 11: INDUSTRIES WE SERVE */}
      <section className="py-20 sm:py-24 bg-[#0A1022] border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-medium text-[#22D3EE]">Cross-Sector Expertise</p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white">
              Industries We Serve.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {INDUSTRIES_SERVED.map((industry, idx) => {
              const Icon = INDUSTRY_ICONS[idx % INDUSTRY_ICONS.length];
              return (
                <div
                  key={industry.name}
                  className="bg-[#0E162B]/70 border border-white/10 rounded-xl p-6 flex items-start gap-4"
                >
                  <div className="w-10 h-10 rounded-lg bg-[#121D38] border border-white/10 flex items-center justify-center text-[#22D3EE] shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-display text-base font-semibold text-white">{industry.name}</h3>
                    <p className="text-sm text-slate-400 leading-relaxed">{industry.detail}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 12: OUR TEAM */}
      <section className="py-20 sm:py-24 bg-[#080D1B] border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-medium text-[#22D3EE]">People Behind PranaZakti</p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white">
                Meet Our Team.
              </h2>
            </div>
            <Link
              to="/about"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#22D3EE] hover:text-white transition-colors whitespace-nowrap"
            >
              More About Our Company
              <ArrowRight className="w-4 h-4" />
            </Link>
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

      {/* SECTION 13: WHY CHOOSE PRANAZAKTI TECHNOLOGY */}
      <section className="py-20 sm:py-24 bg-[#0A1022] border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-medium text-[#22D3EE]">Our Commitment</p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white">
              Your Vision. Our Technology. Shared Success.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {WHY_CHOOSE_POINTS.map((point, idx) => (
              <div key={point.title} className="border-t border-white/15 pt-5 space-y-2.5">
                <span className="font-mono-tabular text-xs text-[#22D3EE]">0{idx + 1}</span>
                <h3 className="font-display text-base font-semibold text-white">{point.title}</h3>
                <p className="text-sm text-slate-300 leading-relaxed">{point.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 14: FINAL CALL TO ACTION */}
      <section className="py-20 sm:py-28 bg-[#080D1B] border-t border-white/10 relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#2563EB]/60 to-transparent"
        />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <Megaphone className="w-8 h-8 text-[#22D3EE] mx-auto" />
          <h2 className="font-display text-3xl sm:text-5xl font-semibold text-white leading-tight">
            Have an Idea? Let&apos;s Build Something Extraordinary.
          </h2>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl mx-auto">
            Whether you need custom MERN software, an Android or iOS mobile application, a 4K drone commercial, or a
            complete digital growth strategy, PranaZakti Technology is ready to bring your vision to life.
          </p>
          <div className="pt-3 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => openEnquiryDrawer('Project Consultation')}
              className="px-7 py-3.5 text-sm font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg transition-colors"
            >
              Start Your Project
            </button>
            <Link
              to="/contact"
              className="px-7 py-3.5 text-sm font-medium text-slate-100 bg-[#121D38] hover:bg-[#1B2B52] border border-white/15 rounded-lg transition-colors"
            >
              Contact Our Team
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};
