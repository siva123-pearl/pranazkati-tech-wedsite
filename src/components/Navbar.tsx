import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { useSite } from '../context/SiteContext';

const TECH_SERVICE_LINKS = [
  { label: 'All Applications & Suite', to: '/applications' },
  { label: 'Software Development', to: '/services/software-development' },
  { label: 'Mobile App Development', to: '/services/mobile-app-development' },
  { label: 'Website Development', to: '/services/website-development' },
  { label: 'AI & Automation', to: '/services/ai-automation' },
  { label: 'Healthcare Solutions', to: '/services/healthcare-solutions' },
  { label: 'ERP & Business Management', to: '/services/erp-business-management' },
];

const GROWTH_SERVICE_LINKS = [
  { label: 'Digital Marketing', to: '/services/digital-marketing' },
  { label: 'Social Media Management', to: '/services/social-media-management' },
  { label: 'Graphic Design & Branding', to: '/services/graphic-design-branding' },
  { label: 'SEO Services', to: '/services/seo-services' },
  { label: 'Google Ads', to: '/services/google-ads' },
  { label: 'Meta Ads', to: '/services/meta-ads' },
];

const CREATIVE_STUDIO_LINKS = [
  { label: 'AI Creative Studio Overview', to: '/creative-studio' },
  { label: 'AI Video Creation', to: '/creative-studio/ai-video-creation' },
  { label: 'AI-Based Advertising', to: '/creative-studio/ai-advertising' },
  { label: 'Film Making & Production', to: '/creative-studio/film-production' },
  { label: '3D Animation', to: '/creative-studio/3d-animation' },
];

export const Navbar: React.FC = () => {
  const location = useLocation();
  const { openEnquiryDrawer } = useSite();
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<'services' | 'studio' | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileGroup, setMobileGroup] = useState<'services' | 'studio' | null>('services');
  const navRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpenDropdown(null);
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

  const isServicesActive =
    location.pathname.startsWith('/services') || location.pathname === '/applications';
  const isStudioActive = location.pathname.startsWith('/creative-studio');

  return (
    <header
      ref={navRef}
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-200 ${
        scrolled || mobileOpen
          ? 'bg-[#080D1B]/95 backdrop-blur-md border-b border-white/10'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4 xl:gap-6">
        {/* Zone 1: Single-line Brand Wordmark */}
        <Link to="/" className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE] rounded-md shrink-0">
          <BrandMark />
        </Link>

        {/* Zone 2: Clean Single-Line Navigation Links */}
        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-3.5 xl:gap-5 text-sm font-medium">
          <Link
            to="/"
            className={`whitespace-nowrap shrink-0 py-1 transition-colors hover:text-white ${
              location.pathname === '/' ? 'text-white' : 'text-slate-300'
            }`}
          >
            Home
          </Link>

          <Link
            to="/about"
            className={`whitespace-nowrap shrink-0 py-1 transition-colors hover:text-white ${
              location.pathname === '/about' ? 'text-white' : 'text-slate-300'
            }`}
          >
            About Us
          </Link>

          {/* Services Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown('services')}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <button
              type="button"
              aria-expanded={openDropdown === 'services'}
              onClick={() => setOpenDropdown((prev) => (prev === 'services' ? null : 'services'))}
              className={`inline-flex items-center gap-1 whitespace-nowrap shrink-0 py-2 transition-colors hover:text-white ${
                isServicesActive ? 'text-white' : 'text-slate-300'
              }`}
            >
              Services
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-150 ${
                  openDropdown === 'services' ? 'rotate-180' : ''
                }`}
              />
            </button>

            {openDropdown === 'services' && (
              <div className="absolute left-1/2 -translate-x-1/2 top-full pt-2 w-[540px]">
                <div className="bg-[#0C1326] border border-white/10 rounded-xl p-6 shadow-2xl grid grid-cols-2 gap-6">
                  <div>
                    <p className="text-xs font-semibold text-[#22D3EE] mb-3">Technology Solutions</p>
                    <ul className="space-y-1.5">
                      {TECH_SERVICE_LINKS.map((item) => (
                        <li key={item.to}>
                          <Link
                            to={item.to}
                            className={`block px-2.5 py-1.5 rounded-md text-sm transition-colors ${
                              location.pathname === item.to
                                ? 'bg-[#2563EB]/20 text-white'
                                : 'text-slate-300 hover:text-white hover:bg-white/5'
                            }`}
                          >
                            {item.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[#8B5CF6] mb-3">Digital Growth</p>
                    <ul className="space-y-1.5">
                      {GROWTH_SERVICE_LINKS.map((item) => (
                        <li key={item.to}>
                          <Link
                            to={item.to}
                            className={`block px-2.5 py-1.5 rounded-md text-sm transition-colors ${
                              location.pathname === item.to
                                ? 'bg-[#2563EB]/20 text-white'
                                : 'text-slate-300 hover:text-white hover:bg-white/5'
                            }`}
                          >
                            {item.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* AI Creative Studio Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown('studio')}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <button
              type="button"
              aria-expanded={openDropdown === 'studio'}
              onClick={() => setOpenDropdown((prev) => (prev === 'studio' ? null : 'studio'))}
              className={`inline-flex items-center gap-1 whitespace-nowrap shrink-0 py-2 transition-colors hover:text-white ${
                isStudioActive ? 'text-white' : 'text-slate-300'
              }`}
            >
              AI Creative Studio
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-150 ${
                  openDropdown === 'studio' ? 'rotate-180' : ''
                }`}
              />
            </button>

            {openDropdown === 'studio' && (
              <div className="absolute left-1/2 -translate-x-1/2 top-full pt-2 w-72">
                <div className="bg-[#0C1326] border border-white/10 rounded-xl p-4 shadow-2xl">
                  <p className="text-xs font-semibold text-[#22D3EE] px-2.5 mb-2">Studio Productions</p>
                  <ul className="space-y-1">
                    {CREATIVE_STUDIO_LINKS.map((item) => (
                      <li key={item.to}>
                        <Link
                          to={item.to}
                          className={`block px-2.5 py-1.5 rounded-md text-sm transition-colors ${
                            location.pathname === item.to
                              ? 'bg-[#2563EB]/20 text-white'
                              : 'text-slate-300 hover:text-white hover:bg-white/5'
                          }`}
                        >
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>

          <Link
            to="/portfolio"
            className={`whitespace-nowrap shrink-0 py-1 transition-colors hover:text-white ${
              location.pathname === '/portfolio' ? 'text-white' : 'text-slate-300'
            }`}
          >
            Portfolio
          </Link>

          <Link
            to="/contact"
            className={`whitespace-nowrap shrink-0 py-1 transition-colors hover:text-white ${
              location.pathname === '/contact' ? 'text-white' : 'text-slate-300'
            }`}
          >
            Contact
          </Link>

          <Link
            to="/admin"
            className={`whitespace-nowrap shrink-0 py-1 transition-colors hover:text-white ${
              location.pathname === '/admin' ? 'text-[#22D3EE]' : 'text-slate-400'
            }`}
          >
            Admin
          </Link>
        </nav>

        {/* Zone 3: Primary Consultation CTA + Mobile Menu Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => openEnquiryDrawer('General Consultation')}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE]"
          >
            Get a Free Consultation
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-white/10 text-slate-200 hover:text-white hover:bg-white/5 transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#080D1B] border-b border-white/10 max-h-[82vh] overflow-y-auto px-5 py-6 space-y-4">
          <div className="space-y-1">
            <Link
              to="/"
              className="block py-2.5 text-base font-medium text-slate-100 hover:text-white"
            >
              Home
            </Link>
            <Link
              to="/about"
              className="block py-2.5 text-base font-medium text-slate-100 hover:text-white"
            >
              About Us
            </Link>

            <div>
              <button
                type="button"
                onClick={() => setMobileGroup((g) => (g === 'services' ? null : 'services'))}
                className="w-full flex items-center justify-between py-2.5 text-base font-medium text-slate-100"
              >
                <span>Services</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${mobileGroup === 'services' ? 'rotate-180' : ''}`}
                />
              </button>
              {mobileGroup === 'services' && (
                <div className="pl-3 pb-2 space-y-1 border-l border-white/10">
                  {[...TECH_SERVICE_LINKS, ...GROWTH_SERVICE_LINKS].map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      className="block py-2 text-sm text-slate-300 hover:text-white"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <div>
              <button
                type="button"
                onClick={() => setMobileGroup((g) => (g === 'studio' ? null : 'studio'))}
                className="w-full flex items-center justify-between py-2.5 text-base font-medium text-slate-100"
              >
                <span>AI Creative Studio</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${mobileGroup === 'studio' ? 'rotate-180' : ''}`}
                />
              </button>
              {mobileGroup === 'studio' && (
                <div className="pl-3 pb-2 space-y-1 border-l border-white/10">
                  {CREATIVE_STUDIO_LINKS.map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      className="block py-2 text-sm text-slate-300 hover:text-white"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              to="/portfolio"
              className="block py-2.5 text-base font-medium text-slate-100 hover:text-white"
            >
              Portfolio
            </Link>
            <Link
              to="/contact"
              className="block py-2.5 text-base font-medium text-slate-100 hover:text-white"
            >
              Contact
            </Link>
            <Link
              to="/admin"
              className="block py-2.5 text-base font-medium text-[#22D3EE] hover:text-white"
            >
              Admin Console
            </Link>
          </div>

          <div className="pt-3 border-t border-white/10">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                openEnquiryDrawer('General Consultation');
              }}
              className="w-full py-3 px-4 bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-semibold rounded-lg transition-colors"
            >
              Get a Free Consultation
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
