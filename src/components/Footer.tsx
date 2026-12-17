import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { useSite } from '../context/SiteContext';
import { VERIFIED_COMPANY_INFO } from '../data/siteContent';

export const Footer: React.FC = () => {
  const { siteSettings, openEnquiryDrawer } = useSite();

  const primaryPhone = siteSettings.phone || VERIFIED_COMPANY_INFO.phonePrimary;
  const secondaryPhone = VERIFIED_COMPANY_INFO.phoneSecondary;
  const displayEmail = siteSettings.email || VERIFIED_COMPANY_INFO.email;
  const displayAddress = siteSettings.address || VERIFIED_COMPANY_INFO.location;

  const whatsappDigits = (siteSettings.whatsappNumber || primaryPhone).replace(/[^\d]/g, '');
  const youtubeUrl = siteSettings.youtubeUrl || VERIFIED_COMPANY_INFO.youtubeUrl;
  const instagramUrl = siteSettings.instagramUrl || VERIFIED_COMPANY_INFO.instagramUrl;
  const facebookUrl = VERIFIED_COMPANY_INFO.facebookUrl;

  return (
    <footer className="bg-[#060A15] border-t border-white/10 text-slate-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Summary */}
          <div className="lg:col-span-4 space-y-5">
            <Link to="/" className="inline-block">
              <BrandMark fullLockup />
            </Link>
            <p className="text-xs font-medium text-[#22D3EE] tracking-wide">
              Innovate. Create. Transform.
            </p>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              Based in {displayAddress}, building custom software, mobile applications, MERN stack platforms,
              healthcare &amp; ERP software, AI creative studio media, 4K drone production, and digital growth engines.
            </p>
            <div className="pt-1 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => openEnquiryDrawer('Project Consultation')}
                className="px-4 py-2 text-xs font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                Start a Project
              </button>
              {whatsappDigits && (
                <a
                  href={`https://wa.me/${whatsappDigits}?text=${encodeURIComponent(
                    'Hello PranaZakti Technology, I would like to discuss a project.',
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-slate-200 border border-white/15 hover:border-white/30 rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  WhatsApp
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="font-display text-sm font-semibold text-white">Company</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/applications" className="hover:text-white transition-colors">
                  All Applications
                </Link>
              </li>
              <li>
                <Link to="/portfolio" className="hover:text-white transition-colors">
                  Our Portfolio
                </Link>
              </li>
              <li>
                <Link to="/insights" className="hover:text-white transition-colors">
                  Insights
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="/admin" className="text-slate-400 hover:text-white transition-colors">
                  Admin Console
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-display text-sm font-semibold text-white">Solutions &amp; Studio</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/services/software-development" className="hover:text-white transition-colors">
                  Software Development
                </Link>
              </li>
              <li>
                <Link to="/services/mobile-app-development" className="hover:text-white transition-colors">
                  Mobile Applications (Android &amp; iOS)
                </Link>
              </li>
              <li>
                <Link to="/services/website-development" className="hover:text-white transition-colors">
                  Website &amp; MERN Development
                </Link>
              </li>
              <li>
                <Link to="/services/ai-automation" className="hover:text-white transition-colors">
                  AI Solutions &amp; Automation
                </Link>
              </li>
              <li>
                <Link to="/services/healthcare-solutions" className="hover:text-white transition-colors">
                  Healthcare Software &amp; HMS
                </Link>
              </li>
              <li>
                <Link to="/services/erp-business-management" className="hover:text-white transition-colors">
                  ERP Solutions
                </Link>
              </li>
              <li>
                <Link to="/creative-studio" className="hover:text-white transition-colors">
                  AI Creative Studio &amp; 4K Drone
                </Link>
              </li>
              <li>
                <Link to="/services/digital-marketing" className="hover:text-white transition-colors">
                  Digital Marketing &amp; Branding
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Official Media Channels */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-display text-sm font-semibold text-white">Contact &amp; Channels</h3>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-[#22D3EE] mt-0.5 shrink-0" />
                <a
                  href={`mailto:${displayEmail}`}
                  className="hover:text-white transition-colors break-all"
                >
                  {displayEmail}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#22D3EE] mt-0.5 shrink-0" />
                <div className="flex flex-col gap-1">
                  <a
                    href={`tel:${primaryPhone.replace(/[^\d+]/g, '')}`}
                    className="hover:text-white transition-colors"
                  >
                    {primaryPhone}
                  </a>
                  {secondaryPhone && secondaryPhone !== primaryPhone && (
                    <a
                      href={`tel:${secondaryPhone.replace(/[^\d+]/g, '')}`}
                      className="hover:text-white transition-colors"
                    >
                      {secondaryPhone}
                    </a>
                  )}
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#22D3EE] mt-0.5 shrink-0" />
                <span>{displayAddress}</span>
              </li>
            </ul>

            <div className="pt-2 space-y-1.5">
              <p className="text-xs font-medium text-slate-300">Official Media &amp; Socials</p>
              <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs">
                <a
                  href={youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-slate-300 hover:text-white transition-colors"
                >
                  YouTube ({VERIFIED_COMPANY_INFO.youtubeHandle})
                  <ArrowUpRight className="w-3 h-3 text-[#22D3EE]" />
                </a>
                <a
                  href={instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-slate-300 hover:text-white transition-colors"
                >
                  Instagram ({VERIFIED_COMPANY_INFO.instagramHandle})
                  <ArrowUpRight className="w-3 h-3 text-[#22D3EE]" />
                </a>
                <a
                  href={facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-slate-300 hover:text-white transition-colors"
                >
                  Facebook ({VERIFIED_COMPANY_INFO.facebookName})
                  <ArrowUpRight className="w-3 h-3 text-[#22D3EE]" />
                </a>
                {siteSettings.linkedinUrl && (
                  <a
                    href={siteSettings.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-slate-300 hover:text-white transition-colors"
                  >
                    LinkedIn
                    <ArrowUpRight className="w-3 h-3 text-[#22D3EE]" />
                  </a>
                )}
                {siteSettings.xUrl && (
                  <a
                    href={siteSettings.xUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-slate-300 hover:text-white transition-colors"
                  >
                    X
                    <ArrowUpRight className="w-3 h-3 text-[#22D3EE]" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© PranaZakti Technology — Powering a Brighter Tomorrow. All Rights Reserved.</p>
          <div className="flex items-center gap-6">
            <Link to="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms-and-conditions" className="hover:text-white transition-colors">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
